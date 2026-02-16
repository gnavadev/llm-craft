import { useState, useRef } from 'react';
import { useProjectStore } from '../../stores/projectStore';
import type { BuildInstruction } from '../../engine/types';
import ParamEditor from './ParamEditor';
import BlockPalette from './BlockPalette';

const OP_ICONS: Record<string, string> = {
    box: '📦', cylinder: '🛢️', sphere: '🔮', fill: '🎨',
    replace: '🔄', line: '📏', dome: '⛪', walls: '🧱', floor: '🏗️',
};

export default function InstructionList() {
    const instructions = useProjectStore((s) => s.instructions);
    const selectedId = useProjectStore((s) => s.selectedInstructionId);
    const selectInstruction = useProjectStore((s) => s.selectInstruction);
    const removeInstruction = useProjectStore((s) => s.removeInstruction);
    const addInstruction = useProjectStore((s) => s.addInstruction);
    const reorderInstruction = useProjectStore((s) => s.reorderInstruction);
    const blockCount = useProjectStore((s) => s.blockCount);

    const [showAddMenu, setShowAddMenu] = useState(false);
    const [showPalette, setShowPalette] = useState(false);
    const dragIdx = useRef<number | null>(null);

    const selected = instructions.find((i) => i.id === selectedId) || null;

    function handleAdd(op: string) {
        const defaults: Record<string, Omit<BuildInstruction, 'id'>> = {
            box: { op: 'box', min: [0, 0, 0], max: [4, 4, 4], block: 'stone', label: 'Box' } as any,
            cylinder: { op: 'cylinder', center: [0, 0, 0], radius: 3, height: 6, block: 'stone', label: 'Cylinder' } as any,
            sphere: { op: 'sphere', center: [0, 5, 0], radius: 4, block: 'stone', label: 'Sphere' } as any,
            dome: { op: 'dome', center: [0, 0, 0], radius: 5, block: 'stone', label: 'Dome' } as any,
            walls: { op: 'walls', min: [0, 0, 0], max: [8, 5, 8], block: 'oak_planks', thickness: 1, label: 'Walls' } as any,
            floor: { op: 'floor', min: [0, 0, 0], max: [8, 0, 8], block: 'stone_bricks', label: 'Floor' } as any,
            line: { op: 'line', from: [0, 0, 0], to: [10, 10, 0], block: 'stone', label: 'Line' } as any,
            replace: { op: 'replace', target: 'stone', replacement: 'cobblestone', label: 'Replace' } as any,
        };

        addInstruction(defaults[op] || defaults.box);
        setShowAddMenu(false);
    }

    function handleDragStart(idx: number) {
        dragIdx.current = idx;
    }

    function handleDragOver(e: React.DragEvent, idx: number) {
        e.preventDefault();
        if (dragIdx.current !== null && dragIdx.current !== idx) {
            reorderInstruction(dragIdx.current, idx);
            dragIdx.current = idx;
        }
    }

    return (
        <div className="sidebar left-sidebar">
            <div className="sidebar-header">
                <h2>Instructions</h2>
                <span className="block-count">{blockCount.toLocaleString()} blocks</span>
            </div>

            <div className="instruction-list">
                {instructions.length === 0 && (
                    <div className="empty-state">
                        <p>No instructions yet.</p>
                        <p className="hint">Add a shape or ask the AI to build something!</p>
                    </div>
                )}

                {instructions.map((instr, idx) => (
                    <div
                        key={instr.id}
                        className={`instruction-card ${selectedId === instr.id ? 'selected' : ''}`}
                        onClick={() => selectInstruction(instr.id)}
                        draggable
                        onDragStart={() => handleDragStart(idx)}
                        onDragOver={(e) => handleDragOver(e, idx)}
                        onDragEnd={() => { dragIdx.current = null; }}
                    >
                        <span className="instr-icon">{OP_ICONS[instr.op] || '❓'}</span>
                        <div className="instr-info">
                            <span className="instr-label">{instr.label || instr.op}</span>
                            <span className="instr-op">{instr.op}</span>
                        </div>
                        <button
                            className="instr-delete"
                            onClick={(e) => { e.stopPropagation(); removeInstruction(instr.id); }}
                            title="Delete"
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>

            {/* Add instruction menu */}
            <div className="add-section">
                <button className="btn btn-add" onClick={() => setShowAddMenu(!showAddMenu)}>
                    + Add Shape
                </button>
                {showAddMenu && (
                    <div className="add-menu">
                        {Object.entries(OP_ICONS).map(([op, icon]) => (
                            <button key={op} className="add-menu-item" onClick={() => handleAdd(op)}>
                                {icon} {op}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Parameter editor for selected instruction */}
            {selected && <ParamEditor instruction={selected} />}

            {/* Block palette toggle */}
            <button className="btn btn-palette" onClick={() => setShowPalette(!showPalette)}>
                🎨 Block Palette
            </button>
            {showPalette && <BlockPalette />}
        </div>
    );
}
