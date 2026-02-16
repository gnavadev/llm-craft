import { useProjectStore } from '../../stores/projectStore';
import type { BuildInstruction, Vec3 } from '../../engine/types';
import { ALL_BLOCKS } from '../../textures/atlas';

interface Props {
    instruction: BuildInstruction;
}

export default function ParamEditor({ instruction }: Props) {
    const updateInstruction = useProjectStore((s) => s.updateInstruction);

    function update(partial: Partial<BuildInstruction>) {
        updateInstruction(instruction.id, partial);
    }

    function updateVec3(field: string, idx: number, value: number) {
        const current = (instruction as any)[field] as Vec3;
        const next: Vec3 = [...current];
        next[idx] = value;
        update({ [field]: next } as any);
    }

    return (
        <div className="param-editor">
            <h3>Edit: {instruction.label || instruction.op}</h3>

            {/* Label */}
            <div className="param-row">
                <label>Label</label>
                <input
                    type="text"
                    value={instruction.label || ''}
                    onChange={(e) => update({ label: e.target.value } as any)}
                />
            </div>

            {/* Block selector (for non-replace ops) */}
            {instruction.op !== 'replace' && 'block' in instruction && (
                <div className="param-row">
                    <label>Block</label>
                    <select
                        value={(instruction as any).block}
                        onChange={(e) => update({ block: e.target.value } as any)}
                    >
                        {ALL_BLOCKS.map((b) => (
                            <option key={b.id} value={b.id}>
                                {b.name}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* Vec3 editors */}
            {['min', 'max', 'center', 'from', 'to'].map(
                (field) =>
                    field in instruction && (
                        <div className="param-row" key={field}>
                            <label>{field}</label>
                            <div className="vec3-inputs">
                                {['X', 'Y', 'Z'].map((axis, i) => (
                                    <input
                                        key={axis}
                                        type="number"
                                        value={(instruction as any)[field][i]}
                                        onChange={(e) => updateVec3(field, i, parseInt(e.target.value) || 0)}
                                        title={axis}
                                    />
                                ))}
                            </div>
                        </div>
                    )
            )}

            {/* Numeric params */}
            {['radius', 'height', 'thickness'].map(
                (field) =>
                    field in instruction && (
                        <div className="param-row" key={field}>
                            <label>{field}</label>
                            <input
                                type="range"
                                min={1}
                                max={30}
                                value={(instruction as any)[field]}
                                onChange={(e) => update({ [field]: parseInt(e.target.value) } as any)}
                            />
                            <span className="param-value">{(instruction as any)[field]}</span>
                        </div>
                    )
            )}

            {/* Replace-specific */}
            {instruction.op === 'replace' && (
                <>
                    <div className="param-row">
                        <label>Target</label>
                        <select
                            value={instruction.target}
                            onChange={(e) => update({ target: e.target.value } as any)}
                        >
                            {ALL_BLOCKS.map((b) => (
                                <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="param-row">
                        <label>Replacement</label>
                        <select
                            value={instruction.replacement}
                            onChange={(e) => update({ replacement: e.target.value } as any)}
                        >
                            {ALL_BLOCKS.map((b) => (
                                <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                        </select>
                    </div>
                </>
            )}

            {instruction.op === 'cylinder' && (
                <div className="param-row">
                    <label>Axis</label>
                    <select
                        value={instruction.axis || 'y'}
                        onChange={(e) => update({ axis: e.target.value as 'x' | 'y' | 'z' } as any)}
                    >
                        <option value="x">X</option>
                        <option value="y">Y (Up)</option>
                        <option value="z">Z</option>
                    </select>
                </div>
            )}
        </div>
    );
}
