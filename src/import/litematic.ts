import { parseNbt } from './nbt';
import type { Vec3 } from '../engine/types';

/**
 * Metadata extracted from a .litematic file.
 */
export interface LitematicMeta {
    name: string;
    author: string;
    description: string;
    totalBlocks: number;
    totalVolume: number;
    regionCount: number;
}

/**
 * Result of parsing a .litematic file.
 */
export interface LitematicData {
    meta: LitematicMeta;
    /** block type (without "minecraft:" prefix) → array of positions */
    blocks: Map<string, Vec3[]>;
}

/**
 * Parse a .litematic file from an ArrayBuffer.
 * Returns metadata and a map of block type → positions.
 */
export function parseLitematic(data: ArrayBuffer): LitematicData {
    const nbt = parseNbt(data);
    const root = nbt.value;

    // Extract metadata
    const metadata = root['Metadata'] || {};
    const meta: LitematicMeta = {
        name: metadata['Name'] || nbt.name || 'Unknown',
        author: metadata['Author'] || '',
        description: metadata['Description'] || '',
        totalBlocks: Number(metadata['TotalBlocks'] ?? 0),
        totalVolume: Number(metadata['TotalVolume'] ?? 0),
        regionCount: Number(metadata['RegionCount'] ?? 0),
    };

    const blocks = new Map<string, Vec3[]>();
    const regions = root['Regions'] || {};

    for (const regionName of Object.keys(regions)) {
        const region = regions[regionName];
        parseRegion(region, blocks);
    }

    meta.regionCount = Object.keys(regions).length;

    return { meta, blocks };
}

/**
 * Parse a single region and add its blocks to the map.
 */
function parseRegion(region: Record<string, unknown>, blocks: Map<string, Vec3[]>): void {
    const palette = region['BlockStatePalette'] as Array<{ Name: string; Properties?: Record<string, string> }>;
    const blockStates = region['BlockStates'] as BigInt64Array;
    const sizeTag = region['Size'] as Record<string, number>;
    const posTag = region['Position'] as Record<string, number>;

    if (!palette || !blockStates || !sizeTag) {
        console.warn('Skipping malformed region (missing palette, blockStates, or size)');
        return;
    }

    // Region size (can be negative in litematic — take abs)
    const sx = Math.abs(Number(sizeTag['x'] ?? sizeTag['X'] ?? 0));
    const sy = Math.abs(Number(sizeTag['y'] ?? sizeTag['Y'] ?? 0));
    const sz = Math.abs(Number(sizeTag['z'] ?? sizeTag['Z'] ?? 0));

    // Region offset position
    const ox = Number(posTag?.['x'] ?? posTag?.['X'] ?? 0);
    const oy = Number(posTag?.['y'] ?? posTag?.['Y'] ?? 0);
    const oz = Number(posTag?.['z'] ?? posTag?.['Z'] ?? 0);

    const volume = sx * sy * sz;
    if (volume === 0) return;

    // Calculate bits per entry from palette size
    const bitsPerEntry = Math.max(2, Math.ceil(Math.log2(palette.length)));
    const mask = BigInt((1 << bitsPerEntry) - 1);

    // Unpack block states from packed longs
    for (let i = 0; i < volume; i++) {
        const paletteIndex = unpackIndex(blockStates, i, bitsPerEntry, mask);

        if (paletteIndex >= palette.length) continue;

        const entry = palette[paletteIndex];
        const blockName = normalizeBlockName(entry.Name);

        // Skip air blocks
        if (blockName === 'air' || blockName === 'cave_air' || blockName === 'void_air') {
            continue;
        }

        // Convert flat index to 3D coordinates (XZY order in litematic)
        const y = Math.floor(i / (sx * sz));
        const remainder = i % (sx * sz);
        const z = Math.floor(remainder / sx);
        const x = remainder % sx;

        const pos: Vec3 = [x + ox, y + oy, z + oz];

        if (!blocks.has(blockName)) {
            blocks.set(blockName, []);
        }
        blocks.get(blockName)!.push(pos);
    }
}

/**
 * Unpack a palette index from the packed long array.
 * Litematic uses a non-padded packing scheme (indices can span two longs).
 */
function unpackIndex(
    blockStates: BigInt64Array,
    index: number,
    bitsPerEntry: number,
    mask: bigint,
): number {
    const bitOffset = index * bitsPerEntry;
    const longIndex = Math.floor(bitOffset / 64);
    const bitInLong = bitOffset % 64;

    if (longIndex >= blockStates.length) return 0;

    // Read as unsigned by masking with 64-bit all-ones
    let value = (blockStates[longIndex] >> BigInt(bitInLong)) & mask;

    // Handle values that span two longs
    if (bitInLong + bitsPerEntry > 64 && longIndex + 1 < blockStates.length) {
        const bitsFromFirst = 64 - bitInLong;
        const bitsFromSecond = bitsPerEntry - bitsFromFirst;
        const secondMask = BigInt((1 << bitsFromSecond) - 1);
        const secondValue = blockStates[longIndex + 1] & secondMask;
        value = value | (secondValue << BigInt(bitsFromFirst));
    }

    return Number(value & mask);
}

/**
 * Normalize a Minecraft block name for our atlas.
 * Strips "minecraft:" prefix and maps common variants.
 */
function normalizeBlockName(name: string): string {
    // Strip namespace
    let id = name.replace(/^minecraft:/, '');

    // Map common block variants to our atlas IDs
    const mappings: Record<string, string> = {
        'grass_block': 'grass_block_top',
        'podzol': 'podzol_top',
        'mycelium': 'mycelium_top',
        'basalt': 'smooth_basalt',
        'quartz_block': 'quartz_block_side',
        'smooth_stone_slab': 'smooth_stone_slab_side',
        'ancient_debris': 'ancient_debris_side',
        'ochre_froglight': 'ochre_froglight_top',
        'verdant_froglight': 'verdant_froglight_top',
        'pearlescent_froglight': 'pearlescent_froglight_top',
        'water': 'water_still',
        'lava': 'lava_still',
    };

    if (mappings[id]) {
        id = mappings[id];
    }

    return id;
}
