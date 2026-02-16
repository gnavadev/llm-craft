import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { BuildInstruction } from '../engine/types';
import { recomputeWorld } from '../engine/instructionProcessor';
import { VoxelWorld } from '../engine/worldState';

export interface ImportedSchematic {
    name: string;
    author: string;
    description: string;
    totalBlocks: number;
    regionCount: number;
    dimensions: { x: number; y: number; z: number };
    blockComposition: Array<{ block: string; count: number; percentage: number }>;
}

interface ProjectState {
    // ─── State ─────────────────────────────────────────────
    projectName: string;
    instructions: BuildInstruction[];
    world: VoxelWorld;
    selectedInstructionId: string | null;
    blockCount: number;
    importedSchematic: ImportedSchematic | null;

    // ─── Actions ───────────────────────────────────────────
    addInstruction: (instr: Omit<BuildInstruction, 'id'> & { id?: string }) => void;
    addInstructions: (instrs: (Omit<BuildInstruction, 'id'> & { id?: string })[]) => void;
    removeInstruction: (id: string) => void;
    updateInstruction: (id: string, partial: Partial<BuildInstruction>) => void;
    reorderInstruction: (fromIdx: number, toIdx: number) => void;
    selectInstruction: (id: string | null) => void;
    clearAll: () => void;
    setProjectName: (name: string) => void;
    loadInstructions: (instrs: BuildInstruction[]) => void;
    setImportedSchematic: (schematic: ImportedSchematic | null) => void;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
    projectName: 'Untitled Build',
    instructions: [],
    world: new VoxelWorld(),
    selectedInstructionId: null,
    blockCount: 0,
    importedSchematic: null,

    addInstruction: (instr) => {
        const withId = { ...instr, id: instr.id || uuidv4() } as BuildInstruction;
        const instructions = [...get().instructions, withId];
        const world = recomputeWorld(instructions);
        set({ instructions, world, blockCount: world.size });
    },

    addInstructions: (instrs) => {
        const withIds = instrs.map(
            (i) => ({ ...i, id: i.id || uuidv4() }) as BuildInstruction
        );
        const instructions = [...get().instructions, ...withIds];
        const world = recomputeWorld(instructions);
        set({ instructions, world, blockCount: world.size });
    },

    removeInstruction: (id) => {
        const instructions = get().instructions.filter((i) => i.id !== id);
        const world = recomputeWorld(instructions);
        const selectedInstructionId =
            get().selectedInstructionId === id ? null : get().selectedInstructionId;
        set({ instructions, world, blockCount: world.size, selectedInstructionId });
    },

    updateInstruction: (id, partial) => {
        const instructions = get().instructions.map((i) =>
            i.id === id ? ({ ...i, ...partial } as BuildInstruction) : i
        );
        const world = recomputeWorld(instructions);
        set({ instructions, world, blockCount: world.size });
    },

    reorderInstruction: (fromIdx, toIdx) => {
        const instructions = [...get().instructions];
        const [moved] = instructions.splice(fromIdx, 1);
        instructions.splice(toIdx, 0, moved);
        const world = recomputeWorld(instructions);
        set({ instructions, world, blockCount: world.size });
    },

    selectInstruction: (id) => {
        set({ selectedInstructionId: id });
    },

    clearAll: () => {
        set({
            instructions: [],
            world: new VoxelWorld(),
            selectedInstructionId: null,
            blockCount: 0,
            importedSchematic: null,
        });
    },

    setProjectName: (name) => {
        set({ projectName: name });
    },

    setImportedSchematic: (schematic) => {
        set({ importedSchematic: schematic });
    },

    loadInstructions: (instrs) => {
        const world = recomputeWorld(instrs);
        set({
            instructions: instrs,
            world,
            blockCount: world.size,
            selectedInstructionId: null,
        });
    },
}));
