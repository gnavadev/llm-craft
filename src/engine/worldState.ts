import type { Vec3 } from './types';

/**
 * key helper: "x,y,z" string for Map lookup
 */
export function posKey(x: number, y: number, z: number): string {
    return `${x},${y},${z}`;
}

export function posKeyFromVec(v: Vec3): string {
    return `${v[0]},${v[1]},${v[2]}`;
}

export function keyToPos(key: string): Vec3 {
    const parts = key.split(',');
    return [parseInt(parts[0]), parseInt(parts[1]), parseInt(parts[2])];
}

/**
 * The voxel world: a simple Map from "x,y,z" → block type.
 * This is the computed/derived state from the instruction list.
 */
export class VoxelWorld {
    private blocks: Map<string, string> = new Map();

    setBlock(x: number, y: number, z: number, block: string): void {
        this.blocks.set(posKey(x, y, z), block);
    }

    setBlockVec(pos: Vec3, block: string): void {
        this.blocks.set(posKeyFromVec(pos), block);
    }

    getBlock(x: number, y: number, z: number): string | undefined {
        return this.blocks.get(posKey(x, y, z));
    }

    removeBlock(x: number, y: number, z: number): void {
        this.blocks.delete(posKey(x, y, z));
    }

    clear(): void {
        this.blocks.clear();
    }

    get size(): number {
        return this.blocks.size;
    }

    /**
     * Replace all blocks of one type with another.
     */
    replaceAll(target: string, replacement: string): void {
        for (const [key, block] of this.blocks) {
            if (block === target) {
                this.blocks.set(key, replacement);
            }
        }
    }

    /**
     * Iterate over all blocks. Returns [Vec3, blockType] pairs.
     */
    *entries(): Generator<[Vec3, string]> {
        for (const [key, block] of this.blocks) {
            yield [keyToPos(key), block];
        }
    }

    /**
     * Get all blocks grouped by block type for efficient InstancedMesh rendering.
     */
    getBlocksByType(): Map<string, Vec3[]> {
        const grouped = new Map<string, Vec3[]>();
        for (const [key, block] of this.blocks) {
            if (!grouped.has(block)) {
                grouped.set(block, []);
            }
            grouped.get(block)!.push(keyToPos(key));
        }
        return grouped;
    }

    /**
     * Serialize to a plain object for saving.
     */
    toJSON(): Record<string, string> {
        return Object.fromEntries(this.blocks);
    }
}
