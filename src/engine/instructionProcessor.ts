import type { BuildInstruction } from './types';
import { VoxelWorld } from './worldState';
import {
    generateBox,
    generateCylinder,
    generateSphere,
    generateLine,
    generateDome,
    generateWalls,
    generateFloor,
} from './shapes';

/**
 * Processes a single BuildInstruction and mutates the VoxelWorld.
 */
export function processInstruction(world: VoxelWorld, instr: BuildInstruction): void {
    switch (instr.op) {
        case 'box': {
            const positions = generateBox(instr.min, instr.max);
            for (const pos of positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
        case 'cylinder': {
            const positions = generateCylinder(
                instr.center,
                instr.radius,
                instr.height,
                instr.axis || 'y'
            );
            for (const pos of positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
        case 'sphere': {
            const positions = generateSphere(instr.center, instr.radius);
            for (const pos of positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
        case 'fill': {
            for (const pos of instr.positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
        case 'place': {
            world.setBlockVec(instr.position, instr.block);
            break;
        }
        case 'replace': {
            world.replaceAll(instr.target, instr.replacement);
            break;
        }
        case 'line': {
            const positions = generateLine(instr.from, instr.to);
            for (const pos of positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
        case 'dome': {
            const positions = generateDome(instr.center, instr.radius);
            for (const pos of positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
        case 'walls': {
            const positions = generateWalls(instr.min, instr.max, instr.thickness || 1);
            for (const pos of positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
        case 'floor': {
            const positions = generateFloor(instr.min, instr.max);
            for (const pos of positions) {
                world.setBlockVec(pos, instr.block);
            }
            break;
        }
    }
}

/**
 * Replays all instructions from scratch to rebuild world state.
 * This is the core of the parametric history model.
 */
export function recomputeWorld(instructions: BuildInstruction[]): VoxelWorld {
    const world = new VoxelWorld();
    for (const instr of instructions) {
        processInstruction(world, instr);
    }
    return world;
}
