import { v4 as uuidv4 } from 'uuid';
import type { FillInstruction, Vec3 } from '../engine/types';
import type { LitematicMeta } from './litematic';
import type { ImportedSchematic } from '../stores/projectStore';

/**
 * Convert a block map (block type → positions) into FillInstruction[].
 * Each block type becomes one fill instruction with all its positions.
 */
export function toFillInstructions(blocks: Map<string, Vec3[]>): FillInstruction[] {
    const instructions: FillInstruction[] = [];

    for (const [blockType, positions] of blocks) {
        if (positions.length === 0) continue;

        instructions.push({
            id: uuidv4(),
            op: 'fill',
            block: blockType,
            positions: positions,
            label: `${blockType} (${positions.length})`,
        });
    }

    // Sort by block count descending for readability
    instructions.sort((a, b) => b.positions.length - a.positions.length);

    return instructions;
}

/**
 * Convert a block map to JSON lines format for LLM context.
 * Each line is a JSON object: {"block":"stone","positions":[[x,y,z],...]}
 *
 * This format is token-efficient and maps directly to our fill instruction schema.
 */
export function toJsonLines(blocks: Map<string, Vec3[]>): string {
    const lines: string[] = [];

    for (const [blockType, positions] of blocks) {
        if (positions.length === 0) continue;

        lines.push(JSON.stringify({
            block: blockType,
            positions: positions,
        }));
    }

    return lines.join('\n');
}

/**
 * Get a summary of the block composition for LLM context.
 * Much more compact than the full JSON lines.
 */
export function toBlockSummary(blocks: Map<string, Vec3[]>): string {
    const entries = [...blocks.entries()]
        .filter(([, positions]) => positions.length > 0)
        .sort((a, b) => b[1].length - a[1].length);

    const total = entries.reduce((sum, [, pos]) => sum + pos.length, 0);

    const lines = [
        `Total blocks: ${total}`,
        `Block types: ${entries.length}`,
        '',
        'Composition:',
        ...entries.map(([block, pos]) =>
            `  ${block}: ${pos.length} (${((pos.length / total) * 100).toFixed(1)}%)`
        ),
    ];

    return lines.join('\n');
}

/**
 * Convert litematic metadata and block map into a structured JSON object
 * suitable for injection into the LLM system prompt.
 * Deduplicates overlapping positions (last writer wins, matching VoxelWorld behavior).
 */
export function toLlmSchematicJson(
    meta: LitematicMeta,
    blocks: Map<string, Vec3[]>
): ImportedSchematic {
    // Simulate last-writer-wins deduplication (same as VoxelWorld Map)
    const positionMap = new Map<string, string>(); // "x,y,z" → block type
    for (const [blockType, positions] of blocks) {
        for (const [x, y, z] of positions) {
            positionMap.set(`${x},${y},${z}`, blockType);
        }
    }

    // Compute bounding box and per-type counts from deduplicated data
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    const typeCounts = new Map<string, number>();

    for (const [key, blockType] of positionMap) {
        const [x, y, z] = key.split(',').map(Number);
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        minZ = Math.min(minZ, z);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
        maxZ = Math.max(maxZ, z);
        typeCounts.set(blockType, (typeCounts.get(blockType) || 0) + 1);
    }

    const totalBlocks = positionMap.size;
    const dimensions = totalBlocks > 0
        ? { x: maxX - minX + 1, y: maxY - minY + 1, z: maxZ - minZ + 1 }
        : { x: 0, y: 0, z: 0 };

    // Build sorted block composition from deduplicated counts
    const composition = [...typeCounts.entries()]
        .map(([block, count]) => ({
            block,
            count,
            percentage: totalBlocks > 0
                ? Math.round((count / totalBlocks) * 1000) / 10
                : 0,
        }))
        .sort((a, b) => b.count - a.count);

    return {
        name: meta.name,
        author: meta.author,
        description: meta.description,
        totalBlocks,
        regionCount: meta.regionCount,
        dimensions,
        blockComposition: composition,
    };
}
