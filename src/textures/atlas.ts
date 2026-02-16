import type { BlockDefinition } from '../engine/types';
import * as THREE from 'three';

// ─── Curated Block Registry ────────────────────────────────────
// Every block ID corresponds to a texture at /block/{id}.png
// Blocks are categorized for browsing and LLM context.

export const DEFAULT_BLOCKS: BlockDefinition[] = [
    // ── Natural / Terrain ───────────────────────────────────────
    { id: 'stone', name: 'Stone', color: '#8B8B8B', category: 'natural' },
    { id: 'cobblestone', name: 'Cobblestone', color: '#7A7A7A', category: 'natural' },
    { id: 'mossy_cobblestone', name: 'Mossy Cobblestone', color: '#6B8B5A', category: 'natural' },
    { id: 'dirt', name: 'Dirt', color: '#8B6B4A', category: 'natural' },
    { id: 'coarse_dirt', name: 'Coarse Dirt', color: '#7A5E3E', category: 'natural' },
    { id: 'rooted_dirt', name: 'Rooted Dirt', color: '#8B6B4A', category: 'natural' },
    { id: 'grass_block_top', name: 'Grass Block', color: '#7EC850', category: 'natural' },
    { id: 'podzol_top', name: 'Podzol', color: '#6E4B25', category: 'natural' },
    { id: 'mycelium_top', name: 'Mycelium', color: '#6D5D6D', category: 'natural' },
    { id: 'sand', name: 'Sand', color: '#DBD3A0', category: 'natural' },
    { id: 'red_sand', name: 'Red Sand', color: '#B65E2A', category: 'natural' },
    { id: 'gravel', name: 'Gravel', color: '#9E9494', category: 'natural' },
    { id: 'clay', name: 'Clay', color: '#9EA4B0', category: 'natural' },
    { id: 'mud', name: 'Mud', color: '#3C3832', category: 'natural' },
    { id: 'packed_mud', name: 'Packed Mud', color: '#8E7B62', category: 'natural' },
    { id: 'snow', name: 'Snow', color: '#F0F0F0', category: 'natural' },
    { id: 'powder_snow', name: 'Powder Snow', color: '#E8E8F0', category: 'natural' },
    { id: 'ice', name: 'Ice', color: '#91B9F6', category: 'natural' },
    { id: 'packed_ice', name: 'Packed Ice', color: '#8DB4E6', category: 'natural' },
    { id: 'blue_ice', name: 'Blue Ice', color: '#74A8E6', category: 'natural' },
    { id: 'moss_block', name: 'Moss Block', color: '#5A7A3A', category: 'natural' },
    { id: 'dripstone_block', name: 'Dripstone Block', color: '#866B5E', category: 'natural' },
    { id: 'calcite', name: 'Calcite', color: '#DDD9D3', category: 'natural' },
    { id: 'tuff', name: 'Tuff', color: '#6B6B60', category: 'natural' },
    { id: 'bedrock', name: 'Bedrock', color: '#555555', category: 'natural' },
    { id: 'obsidian', name: 'Obsidian', color: '#1B0F2B', category: 'natural' },
    { id: 'crying_obsidian', name: 'Crying Obsidian', color: '#200730', category: 'natural' },
    { id: 'magma', name: 'Magma', color: '#8B3A00', category: 'natural' },

    // ── Stone Variants ──────────────────────────────────────────
    { id: 'granite', name: 'Granite', color: '#9A6E56', category: 'stone' },
    { id: 'polished_granite', name: 'Polished Granite', color: '#9A6E56', category: 'stone' },
    { id: 'diorite', name: 'Diorite', color: '#BBBBB6', category: 'stone' },
    { id: 'polished_diorite', name: 'Polished Diorite', color: '#BBBBB6', category: 'stone' },
    { id: 'andesite', name: 'Andesite', color: '#8B8B86', category: 'stone' },
    { id: 'polished_andesite', name: 'Polished Andesite', color: '#8B8B86', category: 'stone' },
    { id: 'deepslate', name: 'Deepslate', color: '#505050', category: 'stone' },
    { id: 'polished_deepslate', name: 'Polished Deepslate', color: '#484848', category: 'stone' },
    { id: 'deepslate_bricks', name: 'Deepslate Bricks', color: '#464646', category: 'stone' },
    { id: 'deepslate_tiles', name: 'Deepslate Tiles', color: '#3A3A3A', category: 'stone' },
    { id: 'cobbled_deepslate', name: 'Cobbled Deepslate', color: '#4A4A4A', category: 'stone' },
    { id: 'smooth_stone', name: 'Smooth Stone', color: '#A0A0A0', category: 'stone' },
    { id: 'smooth_basalt', name: 'Smooth Basalt', color: '#48484A', category: 'stone' },
    { id: 'blackstone', name: 'Blackstone', color: '#2E2832', category: 'stone' },
    { id: 'polished_blackstone', name: 'Polished Blackstone', color: '#353035', category: 'stone' },
    { id: 'polished_blackstone_bricks', name: 'Polished Blackstone Bricks', color: '#302A30', category: 'stone' },

    // ── Building Blocks ─────────────────────────────────────────
    { id: 'stone_bricks', name: 'Stone Bricks', color: '#7D7D7D', category: 'build' },
    { id: 'mossy_stone_bricks', name: 'Mossy Stone Bricks', color: '#6B7D5A', category: 'build' },
    { id: 'cracked_stone_bricks', name: 'Cracked Stone Bricks', color: '#7D7D7D', category: 'build' },
    { id: 'chiseled_stone_bricks', name: 'Chiseled Stone Bricks', color: '#7D7D7D', category: 'build' },
    { id: 'bricks', name: 'Bricks', color: '#9B5038', category: 'build' },
    { id: 'mud_bricks', name: 'Mud Bricks', color: '#8A7560', category: 'build' },
    { id: 'end_stone_bricks', name: 'End Stone Bricks', color: '#DDDCA4', category: 'build' },
    { id: 'prismarine', name: 'Prismarine', color: '#5B9E8A', category: 'build' },
    { id: 'prismarine_bricks', name: 'Prismarine Bricks', color: '#5BA08A', category: 'build' },
    { id: 'dark_prismarine', name: 'Dark Prismarine', color: '#335E50', category: 'build' },
    { id: 'nether_bricks', name: 'Nether Bricks', color: '#301818', category: 'build' },
    { id: 'red_nether_bricks', name: 'Red Nether Bricks', color: '#450A0A', category: 'build' },
    { id: 'chiseled_nether_bricks', name: 'Chiseled Nether Bricks', color: '#2E1818', category: 'build' },
    { id: 'purpur_block', name: 'Purpur Block', color: '#A87DA8', category: 'build' },
    { id: 'purpur_pillar', name: 'Purpur Pillar', color: '#B190B1', category: 'build' },
    { id: 'quartz_bricks', name: 'Quartz Bricks', color: '#ECE4DA', category: 'build' },
    { id: 'tuff_bricks', name: 'Tuff Bricks', color: '#6B6B60', category: 'build' },
    { id: 'polished_tuff', name: 'Polished Tuff', color: '#6B6B60', category: 'build' },
    { id: 'resin_bricks', name: 'Resin Bricks', color: '#E07848', category: 'build' },

    // ── Wood Planks ─────────────────────────────────────────────
    { id: 'oak_planks', name: 'Oak Planks', color: '#B08B52', category: 'wood' },
    { id: 'spruce_planks', name: 'Spruce Planks', color: '#6B5030', category: 'wood' },
    { id: 'birch_planks', name: 'Birch Planks', color: '#D4C483', category: 'wood' },
    { id: 'jungle_planks', name: 'Jungle Planks', color: '#A07040', category: 'wood' },
    { id: 'acacia_planks', name: 'Acacia Planks', color: '#C06030', category: 'wood' },
    { id: 'dark_oak_planks', name: 'Dark Oak Planks', color: '#4A3218', category: 'wood' },
    { id: 'mangrove_planks', name: 'Mangrove Planks', color: '#7D3636', category: 'wood' },
    { id: 'cherry_planks', name: 'Cherry Planks', color: '#E0B0AA', category: 'wood' },
    { id: 'bamboo_planks', name: 'Bamboo Planks', color: '#C4B050', category: 'wood' },
    { id: 'bamboo_mosaic', name: 'Bamboo Mosaic', color: '#C0AC48', category: 'wood' },
    { id: 'crimson_planks', name: 'Crimson Planks', color: '#6A2050', category: 'wood' },
    { id: 'warped_planks', name: 'Warped Planks', color: '#2B6E60', category: 'wood' },
    { id: 'pale_oak_planks', name: 'Pale Oak Planks', color: '#D0C8B0', category: 'wood' },

    // ── Wood Logs ───────────────────────────────────────────────
    { id: 'oak_log', name: 'Oak Log', color: '#6B5030', category: 'wood' },
    { id: 'spruce_log', name: 'Spruce Log', color: '#3A2510', category: 'wood' },
    { id: 'birch_log', name: 'Birch Log', color: '#D4D4D0', category: 'wood' },
    { id: 'jungle_log', name: 'Jungle Log', color: '#5A4020', category: 'wood' },
    { id: 'acacia_log', name: 'Acacia Log', color: '#6A6A60', category: 'wood' },
    { id: 'dark_oak_log', name: 'Dark Oak Log', color: '#3A2A10', category: 'wood' },
    { id: 'mangrove_log', name: 'Mangrove Log', color: '#5A3030', category: 'wood' },
    { id: 'cherry_log', name: 'Cherry Log', color: '#3E2828', category: 'wood' },
    { id: 'pale_oak_log', name: 'Pale Oak Log', color: '#B0A890', category: 'wood' },
    { id: 'crimson_stem', name: 'Crimson Stem', color: '#6A2050', category: 'wood' },
    { id: 'warped_stem', name: 'Warped Stem', color: '#2B6060', category: 'wood' },

    // ── Leaves ──────────────────────────────────────────────────
    { id: 'oak_leaves', name: 'Oak Leaves', color: '#4A8B2A', category: 'leaves' },
    { id: 'spruce_leaves', name: 'Spruce Leaves', color: '#3A6A20', category: 'leaves' },
    { id: 'birch_leaves', name: 'Birch Leaves', color: '#5A9A3A', category: 'leaves' },
    { id: 'jungle_leaves', name: 'Jungle Leaves', color: '#3A8A1A', category: 'leaves' },
    { id: 'acacia_leaves', name: 'Acacia Leaves', color: '#4A8A2A', category: 'leaves' },
    { id: 'dark_oak_leaves', name: 'Dark Oak Leaves', color: '#3A6A1A', category: 'leaves' },
    { id: 'mangrove_leaves', name: 'Mangrove Leaves', color: '#4A8A30', category: 'leaves' },
    { id: 'cherry_leaves', name: 'Cherry Leaves', color: '#E8A0B8', category: 'leaves' },
    { id: 'azalea_leaves', name: 'Azalea Leaves', color: '#5A8A30', category: 'leaves' },
    { id: 'flowering_azalea_leaves', name: 'Flowering Azalea', color: '#5A8A30', category: 'leaves' },
    { id: 'pale_oak_leaves', name: 'Pale Oak Leaves', color: '#B0C0A0', category: 'leaves' },

    // ── Mineral / Ore Blocks ────────────────────────────────────
    { id: 'coal_block', name: 'Coal Block', color: '#252525', category: 'mineral' },
    { id: 'iron_block', name: 'Iron Block', color: '#D4D4D4', category: 'mineral' },
    { id: 'gold_block', name: 'Gold Block', color: '#F5D63D', category: 'mineral' },
    { id: 'diamond_block', name: 'Diamond Block', color: '#5CE8D6', category: 'mineral' },
    { id: 'emerald_block', name: 'Emerald Block', color: '#30B848', category: 'mineral' },
    { id: 'lapis_block', name: 'Lapis Block', color: '#1E5090', category: 'mineral' },
    { id: 'redstone_block', name: 'Redstone Block', color: '#A01010', category: 'mineral' },
    { id: 'netherite_block', name: 'Netherite Block', color: '#3A3030', category: 'mineral' },
    { id: 'copper_block', name: 'Copper Block', color: '#C06A40', category: 'mineral' },
    { id: 'raw_copper_block', name: 'Raw Copper', color: '#A06848', category: 'mineral' },
    { id: 'raw_iron_block', name: 'Raw Iron', color: '#A09688', category: 'mineral' },
    { id: 'raw_gold_block', name: 'Raw Gold', color: '#DDA030', category: 'mineral' },
    { id: 'amethyst_block', name: 'Amethyst Block', color: '#7B4AB0', category: 'mineral' },
    { id: 'resin_block', name: 'Resin Block', color: '#E07848', category: 'mineral' },

    // ── Ores ────────────────────────────────────────────────────
    { id: 'coal_ore', name: 'Coal Ore', color: '#6B6B6B', category: 'ore' },
    { id: 'iron_ore', name: 'Iron Ore', color: '#8B8B80', category: 'ore' },
    { id: 'gold_ore', name: 'Gold Ore', color: '#8B8B60', category: 'ore' },
    { id: 'diamond_ore', name: 'Diamond Ore', color: '#8B8B8B', category: 'ore' },
    { id: 'emerald_ore', name: 'Emerald Ore', color: '#8B8B7A', category: 'ore' },
    { id: 'lapis_ore', name: 'Lapis Ore', color: '#8B8B8B', category: 'ore' },
    { id: 'redstone_ore', name: 'Redstone Ore', color: '#8B7070', category: 'ore' },
    { id: 'copper_ore', name: 'Copper Ore', color: '#8B8070', category: 'ore' },
    { id: 'nether_gold_ore', name: 'Nether Gold Ore', color: '#6B2020', category: 'ore' },
    { id: 'nether_quartz_ore', name: 'Nether Quartz Ore', color: '#6B3030', category: 'ore' },
    { id: 'deepslate_coal_ore', name: 'Deepslate Coal Ore', color: '#505050', category: 'ore' },
    { id: 'deepslate_iron_ore', name: 'Deepslate Iron Ore', color: '#504848', category: 'ore' },
    { id: 'deepslate_gold_ore', name: 'Deepslate Gold Ore', color: '#504840', category: 'ore' },
    { id: 'deepslate_diamond_ore', name: 'Deepslate Diamond Ore', color: '#505050', category: 'ore' },
    { id: 'deepslate_emerald_ore', name: 'Deepslate Emerald Ore', color: '#504848', category: 'ore' },
    { id: 'deepslate_lapis_ore', name: 'Deepslate Lapis Ore', color: '#505050', category: 'ore' },
    { id: 'deepslate_redstone_ore', name: 'Deepslate Redstone Ore', color: '#504040', category: 'ore' },
    { id: 'deepslate_copper_ore', name: 'Deepslate Copper Ore', color: '#504840', category: 'ore' },

    // ── Glass ───────────────────────────────────────────────────
    { id: 'glass', name: 'Glass', color: '#C8DFF0', category: 'glass' },
    { id: 'tinted_glass', name: 'Tinted Glass', color: '#202020', category: 'glass' },
    { id: 'white_stained_glass', name: 'White Glass', color: '#FFFFFF', category: 'glass' },
    { id: 'light_gray_stained_glass', name: 'Light Gray Glass', color: '#9D9D97', category: 'glass' },
    { id: 'gray_stained_glass', name: 'Gray Glass', color: '#474F52', category: 'glass' },
    { id: 'black_stained_glass', name: 'Black Glass', color: '#1D1D21', category: 'glass' },
    { id: 'brown_stained_glass', name: 'Brown Glass', color: '#835432', category: 'glass' },
    { id: 'red_stained_glass', name: 'Red Glass', color: '#B02E26', category: 'glass' },
    { id: 'orange_stained_glass', name: 'Orange Glass', color: '#F9801D', category: 'glass' },
    { id: 'yellow_stained_glass', name: 'Yellow Glass', color: '#FED83D', category: 'glass' },
    { id: 'lime_stained_glass', name: 'Lime Glass', color: '#80C71F', category: 'glass' },
    { id: 'green_stained_glass', name: 'Green Glass', color: '#5E7C16', category: 'glass' },
    { id: 'cyan_stained_glass', name: 'Cyan Glass', color: '#169C9C', category: 'glass' },
    { id: 'light_blue_stained_glass', name: 'Light Blue Glass', color: '#3AB3DA', category: 'glass' },
    { id: 'blue_stained_glass', name: 'Blue Glass', color: '#3C44AA', category: 'glass' },
    { id: 'purple_stained_glass', name: 'Purple Glass', color: '#8932B8', category: 'glass' },
    { id: 'magenta_stained_glass', name: 'Magenta Glass', color: '#C74EBD', category: 'glass' },
    { id: 'pink_stained_glass', name: 'Pink Glass', color: '#F38BAA', category: 'glass' },

    // ── Wool ────────────────────────────────────────────────────
    { id: 'white_wool', name: 'White Wool', color: '#E8E8E8', category: 'wool' },
    { id: 'light_gray_wool', name: 'Light Gray Wool', color: '#9D9D97', category: 'wool' },
    { id: 'gray_wool', name: 'Gray Wool', color: '#474F52', category: 'wool' },
    { id: 'black_wool', name: 'Black Wool', color: '#1D1D21', category: 'wool' },
    { id: 'brown_wool', name: 'Brown Wool', color: '#835432', category: 'wool' },
    { id: 'red_wool', name: 'Red Wool', color: '#B02E26', category: 'wool' },
    { id: 'orange_wool', name: 'Orange Wool', color: '#F9801D', category: 'wool' },
    { id: 'yellow_wool', name: 'Yellow Wool', color: '#FED83D', category: 'wool' },
    { id: 'lime_wool', name: 'Lime Wool', color: '#80C71F', category: 'wool' },
    { id: 'green_wool', name: 'Green Wool', color: '#5E7C16', category: 'wool' },
    { id: 'cyan_wool', name: 'Cyan Wool', color: '#169C9C', category: 'wool' },
    { id: 'light_blue_wool', name: 'Light Blue Wool', color: '#3AB3DA', category: 'wool' },
    { id: 'blue_wool', name: 'Blue Wool', color: '#3C44AA', category: 'wool' },
    { id: 'purple_wool', name: 'Purple Wool', color: '#8932B8', category: 'wool' },
    { id: 'magenta_wool', name: 'Magenta Wool', color: '#C74EBD', category: 'wool' },
    { id: 'pink_wool', name: 'Pink Wool', color: '#F38BAA', category: 'wool' },

    // ── Concrete ────────────────────────────────────────────────
    { id: 'white_concrete', name: 'White Concrete', color: '#CFD5D6', category: 'concrete' },
    { id: 'light_gray_concrete', name: 'Light Gray Concrete', color: '#7D7D73', category: 'concrete' },
    { id: 'gray_concrete', name: 'Gray Concrete', color: '#36393D', category: 'concrete' },
    { id: 'black_concrete', name: 'Black Concrete', color: '#080A0F', category: 'concrete' },
    { id: 'brown_concrete', name: 'Brown Concrete', color: '#60331B', category: 'concrete' },
    { id: 'red_concrete', name: 'Red Concrete', color: '#8E2121', category: 'concrete' },
    { id: 'orange_concrete', name: 'Orange Concrete', color: '#E06101', category: 'concrete' },
    { id: 'yellow_concrete', name: 'Yellow Concrete', color: '#F0AF15', category: 'concrete' },
    { id: 'lime_concrete', name: 'Lime Concrete', color: '#5EA818', category: 'concrete' },
    { id: 'green_concrete', name: 'Green Concrete', color: '#495B24', category: 'concrete' },
    { id: 'cyan_concrete', name: 'Cyan Concrete', color: '#157788', category: 'concrete' },
    { id: 'light_blue_concrete', name: 'Light Blue Concrete', color: '#2389C7', category: 'concrete' },
    { id: 'blue_concrete', name: 'Blue Concrete', color: '#2D2F8F', category: 'concrete' },
    { id: 'purple_concrete', name: 'Purple Concrete', color: '#64209C', category: 'concrete' },
    { id: 'magenta_concrete', name: 'Magenta Concrete', color: '#A9309F', category: 'concrete' },
    { id: 'pink_concrete', name: 'Pink Concrete', color: '#D5658F', category: 'concrete' },

    // ── Terracotta ──────────────────────────────────────────────
    { id: 'terracotta', name: 'Terracotta', color: '#985F45', category: 'terracotta' },
    { id: 'white_terracotta', name: 'White Terracotta', color: '#D1B2A1', category: 'terracotta' },
    { id: 'light_gray_terracotta', name: 'Light Gray Terracotta', color: '#876B62', category: 'terracotta' },
    { id: 'gray_terracotta', name: 'Gray Terracotta', color: '#3A2923', category: 'terracotta' },
    { id: 'black_terracotta', name: 'Black Terracotta', color: '#251610', category: 'terracotta' },
    { id: 'brown_terracotta', name: 'Brown Terracotta', color: '#4D3224', category: 'terracotta' },
    { id: 'red_terracotta', name: 'Red Terracotta', color: '#8E3B2E', category: 'terracotta' },
    { id: 'orange_terracotta', name: 'Orange Terracotta', color: '#A15325', category: 'terracotta' },
    { id: 'yellow_terracotta', name: 'Yellow Terracotta', color: '#BA8524', category: 'terracotta' },
    { id: 'lime_terracotta', name: 'Lime Terracotta', color: '#677535', category: 'terracotta' },
    { id: 'green_terracotta', name: 'Green Terracotta', color: '#4C5320', category: 'terracotta' },
    { id: 'cyan_terracotta', name: 'Cyan Terracotta', color: '#565B5B', category: 'terracotta' },
    { id: 'light_blue_terracotta', name: 'Light Blue Terracotta', color: '#716C89', category: 'terracotta' },
    { id: 'blue_terracotta', name: 'Blue Terracotta', color: '#4A3B5B', category: 'terracotta' },
    { id: 'purple_terracotta', name: 'Purple Terracotta', color: '#764656', category: 'terracotta' },
    { id: 'magenta_terracotta', name: 'Magenta Terracotta', color: '#95586C', category: 'terracotta' },
    { id: 'pink_terracotta', name: 'Pink Terracotta', color: '#A14E4E', category: 'terracotta' },

    // ── Glazed Terracotta ───────────────────────────────────────
    { id: 'white_glazed_terracotta', name: 'White Glazed Terracotta', color: '#D4DDD8', category: 'glazed' },
    { id: 'light_gray_glazed_terracotta', name: 'Light Gray Glazed Terracotta', color: '#90A0A0', category: 'glazed' },
    { id: 'gray_glazed_terracotta', name: 'Gray Glazed Terracotta', color: '#555A5A', category: 'glazed' },
    { id: 'black_glazed_terracotta', name: 'Black Glazed Terracotta', color: '#2A1F30', category: 'glazed' },
    { id: 'brown_glazed_terracotta', name: 'Brown Glazed Terracotta', color: '#7A6050', category: 'glazed' },
    { id: 'red_glazed_terracotta', name: 'Red Glazed Terracotta', color: '#B53030', category: 'glazed' },
    { id: 'orange_glazed_terracotta', name: 'Orange Glazed Terracotta', color: '#B87020', category: 'glazed' },
    { id: 'yellow_glazed_terracotta', name: 'Yellow Glazed Terracotta', color: '#E8C830', category: 'glazed' },
    { id: 'lime_glazed_terracotta', name: 'Lime Glazed Terracotta', color: '#70A020', category: 'glazed' },
    { id: 'green_glazed_terracotta', name: 'Green Glazed Terracotta', color: '#507020', category: 'glazed' },
    { id: 'cyan_glazed_terracotta', name: 'Cyan Glazed Terracotta', color: '#208888', category: 'glazed' },
    { id: 'light_blue_glazed_terracotta', name: 'Light Blue Glazed Terracotta', color: '#3098C8', category: 'glazed' },
    { id: 'blue_glazed_terracotta', name: 'Blue Glazed Terracotta', color: '#303898', category: 'glazed' },
    { id: 'purple_glazed_terracotta', name: 'Purple Glazed Terracotta', color: '#6828A0', category: 'glazed' },
    { id: 'magenta_glazed_terracotta', name: 'Magenta Glazed Terracotta', color: '#B048A8', category: 'glazed' },
    { id: 'pink_glazed_terracotta', name: 'Pink Glazed Terracotta', color: '#E880A0', category: 'glazed' },

    // ── Copper (weathering stages) ──────────────────────────────
    { id: 'copper_block', name: 'Copper Block', color: '#C06A40', category: 'copper' },
    { id: 'exposed_copper', name: 'Exposed Copper', color: '#A07858', category: 'copper' },
    { id: 'weathered_copper', name: 'Weathered Copper', color: '#6D966A', category: 'copper' },
    { id: 'oxidized_copper', name: 'Oxidized Copper', color: '#52A882', category: 'copper' },
    { id: 'cut_copper', name: 'Cut Copper', color: '#BF6840', category: 'copper' },
    { id: 'exposed_cut_copper', name: 'Exposed Cut Copper', color: '#9A7858', category: 'copper' },
    { id: 'weathered_cut_copper', name: 'Weathered Cut Copper', color: '#6A9068', category: 'copper' },
    { id: 'oxidized_cut_copper', name: 'Oxidized Cut Copper', color: '#50A880', category: 'copper' },
    { id: 'chiseled_copper', name: 'Chiseled Copper', color: '#C06A40', category: 'copper' },
    { id: 'exposed_chiseled_copper', name: 'Exposed Chiseled Copper', color: '#A07858', category: 'copper' },
    { id: 'weathered_chiseled_copper', name: 'Weathered Chiseled Copper', color: '#6D966A', category: 'copper' },
    { id: 'oxidized_chiseled_copper', name: 'Oxidized Chiseled Copper', color: '#52A882', category: 'copper' },
    { id: 'copper_grate', name: 'Copper Grate', color: '#C06A40', category: 'copper' },
    { id: 'exposed_copper_grate', name: 'Exposed Copper Grate', color: '#A07858', category: 'copper' },
    { id: 'weathered_copper_grate', name: 'Weathered Copper Grate', color: '#6D966A', category: 'copper' },
    { id: 'oxidized_copper_grate', name: 'Oxidized Copper Grate', color: '#52A882', category: 'copper' },

    // ── Nether ──────────────────────────────────────────────────
    { id: 'netherrack', name: 'Netherrack', color: '#6B2020', category: 'nether' },
    { id: 'soul_sand', name: 'Soul Sand', color: '#524032', category: 'nether' },
    { id: 'soul_soil', name: 'Soul Soil', color: '#4B3A2B', category: 'nether' },
    { id: 'nether_wart_block', name: 'Nether Wart Block', color: '#730000', category: 'nether' },
    { id: 'warped_wart_block', name: 'Warped Wart Block', color: '#167167', category: 'nether' },
    { id: 'crimson_nylium', name: 'Crimson Nylium', color: '#831616', category: 'nether' },
    { id: 'warped_nylium', name: 'Warped Nylium', color: '#2B7D65', category: 'nether' },
    { id: 'shroomlight', name: 'Shroomlight', color: '#F0A838', category: 'nether' },
    { id: 'gilded_blackstone', name: 'Gilded Blackstone', color: '#3A3030', category: 'nether' },
    { id: 'ancient_debris_side', name: 'Ancient Debris', color: '#5A4838', category: 'nether' },

    // ── End ─────────────────────────────────────────────────────
    { id: 'end_stone', name: 'End Stone', color: '#DDDCA4', category: 'end' },
    { id: 'end_stone_bricks', name: 'End Stone Bricks', color: '#DDDCA4', category: 'end' },
    { id: 'chorus_plant', name: 'Chorus Plant', color: '#7B4D8A', category: 'end' },
    { id: 'chorus_flower', name: 'Chorus Flower', color: '#8B6DA0', category: 'end' },

    // ── Lighting ────────────────────────────────────────────────
    { id: 'glowstone', name: 'Glowstone', color: '#FFD98E', category: 'light' },
    { id: 'sea_lantern', name: 'Sea Lantern', color: '#B8D8E8', category: 'light' },
    { id: 'redstone_lamp', name: 'Redstone Lamp', color: '#6A3A1A', category: 'light' },
    { id: 'ochre_froglight_top', name: 'Ochre Froglight', color: '#F8DCA0', category: 'light' },
    { id: 'verdant_froglight_top', name: 'Verdant Froglight', color: '#A8E8A0', category: 'light' },
    { id: 'pearlescent_froglight_top', name: 'Pearlescent Froglight', color: '#E8A8E0', category: 'light' },
    { id: 'copper_bulb', name: 'Copper Bulb', color: '#C06A40', category: 'light' },
    { id: 'jack_o_lantern', name: "Jack o'Lantern", color: '#E0A020', category: 'light' },

    // ── Quartz ──────────────────────────────────────────────────
    { id: 'quartz_block_side', name: 'Quartz Block', color: '#ECE4DA', category: 'quartz' },
    { id: 'quartz_bricks', name: 'Quartz Bricks', color: '#ECE4DA', category: 'quartz' },
    { id: 'quartz_pillar', name: 'Quartz Pillar', color: '#ECE4DA', category: 'quartz' },
    { id: 'chiseled_quartz_block', name: 'Chiseled Quartz', color: '#ECE4DA', category: 'quartz' },
    { id: 'smooth_stone_slab_side', name: 'Smooth Stone Slab', color: '#A0A0A0', category: 'quartz' },

    // ── Sandstone ───────────────────────────────────────────────
    { id: 'sandstone', name: 'Sandstone', color: '#D8C898', category: 'sandstone' },
    { id: 'chiseled_sandstone', name: 'Chiseled Sandstone', color: '#D8C898', category: 'sandstone' },
    { id: 'cut_sandstone', name: 'Cut Sandstone', color: '#D8C898', category: 'sandstone' },
    { id: 'red_sandstone', name: 'Red Sandstone', color: '#B86030', category: 'sandstone' },
    { id: 'chiseled_red_sandstone', name: 'Chiseled Red Sandstone', color: '#B86030', category: 'sandstone' },
    { id: 'cut_red_sandstone', name: 'Cut Red Sandstone', color: '#B86030', category: 'sandstone' },

    // ── Concrete Powder ─────────────────────────────────────────
    { id: 'white_concrete_powder', name: 'White Concrete Powder', color: '#E1E3E3', category: 'powder' },
    { id: 'black_concrete_powder', name: 'Black Concrete Powder', color: '#191B1E', category: 'powder' },
    { id: 'red_concrete_powder', name: 'Red Concrete Powder', color: '#A83632', category: 'powder' },
    { id: 'blue_concrete_powder', name: 'Blue Concrete Powder', color: '#4648A3', category: 'powder' },
    { id: 'green_concrete_powder', name: 'Green Concrete Powder', color: '#61792B', category: 'powder' },
    { id: 'yellow_concrete_powder', name: 'Yellow Concrete Powder', color: '#E9C739', category: 'powder' },

    // ── Miscellaneous Building ──────────────────────────────────
    { id: 'bookshelf', name: 'Bookshelf', color: '#6B5030', category: 'misc' },
    { id: 'note_block', name: 'Note Block', color: '#6A3A1A', category: 'misc' },
    { id: 'sponge', name: 'Sponge', color: '#C2B038', category: 'misc' },
    { id: 'wet_sponge', name: 'Wet Sponge', color: '#A0A038', category: 'misc' },
    { id: 'slime_block', name: 'Slime Block', color: '#70B030', category: 'misc' },
    { id: 'honeycomb_block', name: 'Honeycomb Block', color: '#E8A020', category: 'misc' },
    { id: 'sculk', name: 'Sculk', color: '#0D1D2A', category: 'misc' },
    { id: 'beacon', name: 'Beacon', color: '#80E8C0', category: 'misc' },
    { id: 'dragon_egg', name: 'Dragon Egg', color: '#0D0015', category: 'misc' },
    { id: 'spawner', name: 'Spawner', color: '#1A2A3A', category: 'misc' },

    // ── Stripped Logs (smooth wood texture, great for pillars & trim) ──
    { id: 'stripped_oak_log', name: 'Stripped Oak Log', color: '#B8945A', category: 'wood' },
    { id: 'stripped_spruce_log', name: 'Stripped Spruce Log', color: '#6B5030', category: 'wood' },
    { id: 'stripped_birch_log', name: 'Stripped Birch Log', color: '#C8B882', category: 'wood' },
    { id: 'stripped_jungle_log', name: 'Stripped Jungle Log', color: '#A07848', category: 'wood' },
    { id: 'stripped_acacia_log', name: 'Stripped Acacia Log', color: '#C06030', category: 'wood' },
    { id: 'stripped_dark_oak_log', name: 'Stripped Dark Oak Log', color: '#4A3820', category: 'wood' },
    { id: 'stripped_mangrove_log', name: 'Stripped Mangrove Log', color: '#7D3636', category: 'wood' },
    { id: 'stripped_cherry_log', name: 'Stripped Cherry Log', color: '#E0A8A0', category: 'wood' },
    { id: 'stripped_crimson_stem', name: 'Stripped Crimson Stem', color: '#89375A', category: 'wood' },
    { id: 'stripped_warped_stem', name: 'Stripped Warped Stem', color: '#399090', category: 'wood' },

    // ── Trapdoors (thin decorative panels — use for shutters, detail, depth) ──
    { id: 'oak_trapdoor', name: 'Oak Trapdoor', color: '#9B7A40', category: 'detail' },
    { id: 'spruce_trapdoor', name: 'Spruce Trapdoor', color: '#5B3A1A', category: 'detail' },
    { id: 'birch_trapdoor', name: 'Birch Trapdoor', color: '#D4C483', category: 'detail' },
    { id: 'jungle_trapdoor', name: 'Jungle Trapdoor', color: '#A07040', category: 'detail' },
    { id: 'acacia_trapdoor', name: 'Acacia Trapdoor', color: '#C06030', category: 'detail' },
    { id: 'dark_oak_trapdoor', name: 'Dark Oak Trapdoor', color: '#4A3218', category: 'detail' },
    { id: 'mangrove_trapdoor', name: 'Mangrove Trapdoor', color: '#7D3636', category: 'detail' },
    { id: 'cherry_trapdoor', name: 'Cherry Trapdoor', color: '#E0B0AA', category: 'detail' },
    { id: 'bamboo_trapdoor', name: 'Bamboo Trapdoor', color: '#C4B050', category: 'detail' },
    { id: 'crimson_trapdoor', name: 'Crimson Trapdoor', color: '#6A2050', category: 'detail' },
    { id: 'warped_trapdoor', name: 'Warped Trapdoor', color: '#2B6E60', category: 'detail' },
    { id: 'iron_trapdoor', name: 'Iron Trapdoor', color: '#C8C8C8', category: 'detail' },
    { id: 'copper_trapdoor', name: 'Copper Trapdoor', color: '#C06A40', category: 'detail' },

    // ── Detail Blocks (lighting, bars, chains — depth & decoration) ──
    { id: 'lantern', name: 'Lantern', color: '#E8A838', category: 'detail' },
    { id: 'soul_lantern', name: 'Soul Lantern', color: '#56C8C8', category: 'detail' },
    { id: 'iron_bars', name: 'Iron Bars', color: '#A0A0A0', category: 'detail' },
    { id: 'iron_chain', name: 'Iron Chain', color: '#5A5A6A', category: 'detail' },

    // ── Fluids ──────────────────────────────────────────────────
    { id: 'water_still', name: 'Water', color: '#3070D0', category: 'fluid' },
    { id: 'lava_still', name: 'Lava', color: '#D04010', category: 'fluid' },
];

/**
 * Build a palette lookup Map from block ID → BlockDefinition.
 */
export function buildPaletteMap(blocks: BlockDefinition[] = ALL_BLOCKS): Map<string, BlockDefinition> {
    const map = new Map<string, BlockDefinition>();
    for (const block of blocks) {
        map.set(block.id, block);
    }
    return map;
}

/**
 * Get the Color for a block type. Falls back to magenta for unknown blocks.
 */
export function getBlockColor(blockId: string, palette: Map<string, BlockDefinition>): string {
    return palette.get(blockId)?.color ?? '#FF00FF';
}

/**
 * Get all available block IDs as a sorted list.
 */
export function getAllBlockIds(): string[] {
    return ALL_BLOCKS.map((b) => b.id);
}

/**
 * Get blocks grouped by category.
 */
export function getBlocksByCategory(): Map<string, BlockDefinition[]> {
    const map = new Map<string, BlockDefinition[]>();
    for (const block of ALL_BLOCKS) {
        const list = map.get(block.category) || [];
        list.push(block);
        map.set(block.category, list);
    }
    return map;
}

// ─── Auto-discovery: register ALL textures from /block/ ────────
// Vite's import.meta.glob discovers every .png at build time.
// Any texture not already in DEFAULT_BLOCKS gets auto-registered.

const discoveredPaths = import.meta.glob('/block/*.png', { eager: false });

function inferCategory(id: string): string {
    if (id.includes('ore')) return 'ore';
    if (id.includes('plank')) return 'wood';
    if (id.includes('log') || id.includes('stem') || id.includes('wood')) return 'wood';
    if (id.includes('leaves') || id.includes('sapling') || id.includes('flower') || id.includes('bush') || id.includes('fern') || id.includes('azalea')) return 'leaves';
    if (id.includes('glass') || id.includes('pane')) return 'glass';
    if (id.includes('wool') || id.includes('carpet')) return 'wool';
    if (id.includes('concrete')) return 'concrete';
    if (id.includes('terracotta')) return 'terracotta';
    if (id.includes('copper')) return 'copper';
    if (id.includes('stair')) return 'stairs';
    if (id.includes('slab')) return 'slabs';
    if (id.includes('fence') || id.includes('gate')) return 'fences';
    if (id.includes('wall') && !id.includes('wall_')) return 'walls_deco';
    if (id.includes('trapdoor') || id.includes('door')) return 'detail';
    if (id.includes('lantern') || id.includes('torch') || id.includes('candle') || id.includes('lamp') || id.includes('light')) return 'light';
    if (id.includes('bar') || id.includes('chain')) return 'detail';
    if (id.includes('brick')) return 'build';
    if (id.includes('stone') || id.includes('deepslate') || id.includes('basalt') || id.includes('blackstone')) return 'stone';
    if (id.includes('sand')) return 'sandstone';
    if (id.includes('nether') || id.includes('soul') || id.includes('wart') || id.includes('crimson') || id.includes('warped')) return 'nether';
    if (id.includes('prismarine') || id.includes('coral') || id.includes('sea') || id.includes('kelp') || id.includes('seagrass')) return 'ocean';
    if (id.includes('command') || id.includes('structure') || id.includes('barrier') || id.includes('jigsaw')) return 'technical';
    return 'misc';
}

function idToName(id: string): string {
    return id.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

// Build the curated lookup set
const curatedIds = new Set(DEFAULT_BLOCKS.map(b => b.id));

// Discover all extra textures not in the curated list
const discoveredBlocks: BlockDefinition[] = [];
for (const path of Object.keys(discoveredPaths)) {
    // path looks like "/block/acacia_door_bottom.png"
    const match = path.match(/\/block\/(.+)\.png$/);
    if (!match) continue;
    const id = match[1];
    if (curatedIds.has(id)) continue;
    discoveredBlocks.push({
        id,
        name: idToName(id),
        color: '#888888', // neutral fallback, texture will load from file
        category: inferCategory(id),
    });
}

// Sort discovered blocks alphabetically
discoveredBlocks.sort((a, b) => a.id.localeCompare(b.id));

/**
 * ALL_BLOCKS = curated (with nice names/colors/categories) + auto-discovered rest.
 * This ensures every texture in public/block/ is available.
 */
export const ALL_BLOCKS: BlockDefinition[] = [...DEFAULT_BLOCKS, ...discoveredBlocks];

// ─── Texture Loading (real Minecraft textures) ────────────────

const textureLoader = new THREE.TextureLoader();
const textureCache = new Map<string, THREE.Texture>();

/**
 * Load a texture from /block/{id}.png.
 * Uses nearest-neighbor filtering for pixel art.
 * Falls back to a colored placeholder if the texture file is missing.
 */
export function loadBlockTexture(blockId: string): THREE.Texture {
    if (textureCache.has(blockId)) {
        return textureCache.get(blockId)!;
    }

    const texture = textureLoader.load(
        `/block/${blockId}.png`,
        (tex) => {
            tex.magFilter = THREE.NearestFilter;
            tex.minFilter = THREE.NearestFilter;
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.needsUpdate = true;
        },
        undefined,
        () => {
            // On error, create a fallback solid-color texture
            const palette = buildPaletteMap();
            const color = palette.get(blockId)?.color ?? '#FF00FF';
            const canvas = document.createElement('canvas');
            canvas.width = 16;
            canvas.height = 16;
            const ctx = canvas.getContext('2d')!;
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 16, 16);
            const fallback = new THREE.CanvasTexture(canvas);
            fallback.magFilter = THREE.NearestFilter;
            fallback.minFilter = THREE.NearestFilter;
            textureCache.set(blockId, fallback);
        }
    );

    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    textureCache.set(blockId, texture);
    return texture;
}
