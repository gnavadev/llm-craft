import type { Vec3 } from '../engine/types';
import { VoxelWorld } from '../engine/worldState';

const STORAGE_KEY = 'llm-craft-blueprints';

/**
 * A single Y-layer slice showing block placement in a 2D grid.
 */
export interface LayerSlice {
    y: number;
    /** Compact grid: each row is a string of block abbreviations separated by '|' */
    rows: string[];
    /** Legend mapping abbreviations to full block names */
    legend: Record<string, string>;
}

/**
 * Full blueprint data for a structure, consisting of sampled Y-layer slices.
 */
export interface BlueprintData {
    name: string;
    dimensions: { x: number; y: number; z: number };
    totalBlocks: number;
    blockTypes: number;
    slices: LayerSlice[];
}

/**
 * Generate blueprint slices from a VoxelWorld.
 * Samples every Nth Y layer to keep token count manageable.
 */
export function generateBlueprintSlices(
    world: VoxelWorld,
    name: string
): BlueprintData {
    // Collect all blocks grouped by Y layer
    const layerBlocks = new Map<number, Map<string, Vec3[]>>();
    let minX = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    let minY = Infinity;
    let totalBlocks = 0;
    const allBlockTypes = new Set<string>();

    for (const [pos, block] of world.entries()) {
        const [x, y, z] = pos;
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        minZ = Math.min(minZ, z);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
        maxZ = Math.max(maxZ, z);
        totalBlocks++;
        allBlockTypes.add(block);

        if (!layerBlocks.has(y)) {
            layerBlocks.set(y, new Map());
        }
        const layer = layerBlocks.get(y)!;
        if (!layer.has(block)) {
            layer.set(block, []);
        }
        layer.get(block)!.push(pos);
    }

    if (totalBlocks === 0) {
        return { name, dimensions: { x: 0, y: 0, z: 0 }, totalBlocks: 0, blockTypes: 0, slices: [] };
    }

    const dimX = maxX - minX + 1;
    const dimY = maxY - minY + 1;
    const dimZ = maxZ - minZ + 1;

    // Determine sampling rate based on height
    const sampleRate = dimY <= 10 ? 1 : dimY <= 30 ? 2 : dimY <= 60 ? 3 : 5;

    // Build abbreviation map for block types
    const blockAbbreviations = buildAbbreviations([...allBlockTypes]);

    // Sort Y layers and sample
    const sortedYLayers = [...layerBlocks.keys()].sort((a, b) => a - b);
    const sampledLayers = sortedYLayers.filter((y, idx) => {
        // Always include first, last, and sampled layers
        if (idx === 0 || idx === sortedYLayers.length - 1) return true;
        return (y - minY) % sampleRate === 0;
    });

    // Cap at ~15 slices max to avoid token bloat
    const maxSlices = 15;
    let finalLayers = sampledLayers;
    if (sampledLayers.length > maxSlices) {
        const step = Math.ceil(sampledLayers.length / maxSlices);
        finalLayers = sampledLayers.filter((_, idx) =>
            idx === 0 || idx === sampledLayers.length - 1 || idx % step === 0
        );
    }

    const slices: LayerSlice[] = [];
    for (const y of finalLayers) {
        const layer = layerBlocks.get(y)!;

        // Build 2D grid for this layer
        const grid: string[][] = [];
        for (let z = minZ; z <= maxZ; z++) {
            const row: string[] = [];
            for (let x = minX; x <= maxX; x++) {
                row.push('.');
            }
            grid.push(row);
        }

        // Fill grid with block abbreviations
        const usedAbbreviations = new Set<string>();
        for (const [block, positions] of layer) {
            const abbr = blockAbbreviations.get(block) || block.substring(0, 2);
            for (const [x, , z] of positions) {
                grid[z - minZ][x - minX] = abbr;
                usedAbbreviations.add(abbr);
            }
        }

        // Build legend for only used abbreviations
        const legend: Record<string, string> = {};
        for (const [block, abbr] of blockAbbreviations) {
            if (usedAbbreviations.has(abbr)) {
                legend[abbr] = block;
            }
        }

        // Compact rows: trim trailing empty cells and compress
        const rows = grid.map(row => {
            // Trim trailing dots
            let lastNonDot = row.length - 1;
            while (lastNonDot >= 0 && row[lastNonDot] === '.') lastNonDot--;
            return row.slice(0, lastNonDot + 1).join('|');
        }).filter(row => row.length > 0); // Remove entirely empty rows

        if (rows.length > 0) {
            slices.push({ y, rows, legend });
        }
    }

    return {
        name,
        dimensions: { x: dimX, y: dimY, z: dimZ },
        totalBlocks,
        blockTypes: allBlockTypes.size,
        slices,
    };
}

/**
 * Build short abbreviations for block type names.
 * Uses first 2 chars of significant words to create unique 2-4 char abbreviations.
 */
function buildAbbreviations(blocks: string[]): Map<string, string> {
    const map = new Map<string, string>();
    const usedAbbrs = new Set<string>();

    for (const block of blocks) {
        // Try progressively longer abbreviations until unique
        const parts = block.split('_');
        let abbr = '';

        // Strategy 1: first letter of each word
        abbr = parts.map(p => p[0]).join('').toUpperCase().substring(0, 4);
        if (!usedAbbrs.has(abbr) && abbr.length >= 2) {
            usedAbbrs.add(abbr);
            map.set(block, abbr);
            continue;
        }

        // Strategy 2: first 2 chars of first word + first char of second
        abbr = (parts[0].substring(0, 2) + (parts[1]?.[0] || '')).toUpperCase();
        if (!usedAbbrs.has(abbr) && abbr.length >= 2) {
            usedAbbrs.add(abbr);
            map.set(block, abbr);
            continue;
        }

        // Strategy 3: first 2 chars of each of first 2 words
        abbr = parts.slice(0, 2).map(p => p.substring(0, 2)).join('').toUpperCase();
        if (!usedAbbrs.has(abbr)) {
            usedAbbrs.add(abbr);
            map.set(block, abbr);
            continue;
        }

        // Strategy 4: append number
        let counter = 1;
        const baseAbbr = parts[0].substring(0, 2).toUpperCase();
        abbr = baseAbbr + counter;
        while (usedAbbrs.has(abbr)) {
            counter++;
            abbr = baseAbbr + counter;
        }
        usedAbbrs.add(abbr);
        map.set(block, abbr);
    }

    return map;
}

/**
 * Save blueprint data to localStorage.
 */
export function saveBlueprintToStorage(data: BlueprintData): void {
    try {
        const existing = loadBlueprintsFromStorage();
        // Replace if same name exists, otherwise append (keep max 5)
        const idx = existing.findIndex(b => b.name === data.name);
        if (idx >= 0) {
            existing[idx] = data;
        } else {
            existing.push(data);
        }
        // Keep only the most recent 5 blueprints to limit storage
        const trimmed = existing.slice(-5);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch (e) {
        console.warn('Failed to save blueprint to localStorage:', e);
    }
}

/**
 * Load all stored blueprints from localStorage.
 */
export function loadBlueprintsFromStorage(): BlueprintData[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        return JSON.parse(raw) as BlueprintData[];
    } catch {
        return [];
    }
}

/**
 * Format blueprints as compact text for injection into the LLM system prompt.
 * Shows the LLM what real structures look like, layer by layer.
 */
export function formatBlueprintsForLLM(): string {
    const blueprints = loadBlueprintsFromStorage();
    if (blueprints.length === 0) return '';

    const sections: string[] = [
        '',
        '## Reference Structure Blueprints (STUDY THESE CAREFULLY)',
        'These are cross-section slices of REAL imported Minecraft structures.',
        'Each slice shows one Y layer (horizontal cross-section) of the build.',
        '"." = air/empty. Letters = block types (see legend).',
        'Notice how good structures use MANY different block types per layer,',
        'mix materials at edges/corners, and have irregular/organic shapes — NOT just rectangles.',
        'Your builds should replicate this level of detail and variety.',
        '',
    ];

    for (const bp of blueprints) {
        sections.push(`### Blueprint: "${bp.name}" (${bp.dimensions.x}×${bp.dimensions.y}×${bp.dimensions.z}, ${bp.totalBlocks} blocks, ${bp.blockTypes} block types)`);
        sections.push('');

        // Show a subset of slices (up to 8 most representative)
        const slicesToShow = bp.slices.length <= 8 ? bp.slices : selectRepresentativeSlices(bp.slices, 8);

        for (const slice of slicesToShow) {
            sections.push(`Y=${slice.y}:`);

            // Show the grid rows
            for (const row of slice.rows) {
                sections.push(`  ${row}`);
            }

            // Show legend inline
            const legendParts = Object.entries(slice.legend).map(([abbr, block]) => `${abbr}=${block}`);
            if (legendParts.length > 0) {
                sections.push(`  Legend: ${legendParts.join(', ')}`);
            }
            sections.push('');
        }
    }

    sections.push(
        'YOUR BUILDS MUST show this same level of structural complexity:',
        '- Use many block types per layer, not uniform walls',
        '- Add corner details, trim lines, and material transitions',
        '- Create depth with recessed sections and overhangs',
        '- Use different blocks for structural vs decorative elements',
        ''
    );

    return sections.join('\n');
}

/**
 * Select representative slices: first, last, and evenly spaced middle ones.
 */
function selectRepresentativeSlices(slices: LayerSlice[], count: number): LayerSlice[] {
    if (slices.length <= count) return slices;
    const result: LayerSlice[] = [slices[0]];
    const step = (slices.length - 1) / (count - 1);
    for (let i = 1; i < count - 1; i++) {
        result.push(slices[Math.round(i * step)]);
    }
    result.push(slices[slices.length - 1]);
    return result;
}

/**
 * Export the current world state as fill instruction JSON that the LLM can
 * directly copy/paste to reproduce the structure.
 * Groups blocks by type and outputs a JSON array string.
 */
export function exportWorldAsFillJson(world: VoxelWorld): string {
    const blocksByType = world.getBlocksByType();
    if (blocksByType.size === 0) return '';

    // Sort by count descending
    const sorted = [...blocksByType.entries()]
        .filter(([, positions]) => positions.length > 0)
        .sort((a, b) => b[1].length - a[1].length);

    if (sorted.length === 0) return '';

    const instructions: object[] = [];
    let totalPositions = 0;
    const MAX_POSITIONS = 8000; // Cap to avoid token overflow

    for (const [blockType, positions] of sorted) {
        // Check if adding this block type would exceed the cap
        if (totalPositions + positions.length > MAX_POSITIONS && instructions.length > 0) {
            // Still include it but truncate positions
            const remaining = MAX_POSITIONS - totalPositions;
            if (remaining > 0) {
                instructions.push({
                    id: blockType.replace(/[^a-z0-9_]/g, '_'),
                    op: 'fill',
                    block: blockType,
                    positions: positions.slice(0, remaining),
                    label: `${blockType} (truncated: ${remaining}/${positions.length})`,
                });
            }
            break;
        }

        instructions.push({
            id: blockType.replace(/[^a-z0-9_]/g, '_'),
            op: 'fill',
            block: blockType,
            positions: positions,
            label: `${blockType} (${positions.length})`,
        });
        totalPositions += positions.length;
    }

    return JSON.stringify(instructions, null, 0);
}
