import type { Vec3 } from './types';

/**
 * Generate all block positions inside a filled box (cuboid).
 */
export function generateBox(min: Vec3, max: Vec3): Vec3[] {
    const positions: Vec3[] = [];
    const [x0, y0, z0] = min;
    const [x1, y1, z1] = max;
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) {
        for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) {
            for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z++) {
                positions.push([x, y, z]);
            }
        }
    }
    return positions;
}

/**
 * Generate block positions for a cylinder along a given axis.
 */
export function generateCylinder(
    center: Vec3,
    radius: number,
    height: number,
    axis: 'x' | 'y' | 'z' = 'y'
): Vec3[] {
    const positions: Vec3[] = [];
    const [cx, cy, cz] = center;
    const r2 = radius * radius;

    for (let h = 0; h < height; h++) {
        for (let a = -radius; a <= radius; a++) {
            for (let b = -radius; b <= radius; b++) {
                if (a * a + b * b <= r2) {
                    switch (axis) {
                        case 'y':
                            positions.push([cx + a, cy + h, cz + b]);
                            break;
                        case 'x':
                            positions.push([cx + h, cy + a, cz + b]);
                            break;
                        case 'z':
                            positions.push([cx + a, cy + b, cz + h]);
                            break;
                    }
                }
            }
        }
    }
    return positions;
}

/**
 * Generate block positions for a full sphere.
 */
export function generateSphere(center: Vec3, radius: number): Vec3[] {
    const positions: Vec3[] = [];
    const [cx, cy, cz] = center;
    const r2 = radius * radius;

    for (let x = -radius; x <= radius; x++) {
        for (let y = -radius; y <= radius; y++) {
            for (let z = -radius; z <= radius; z++) {
                if (x * x + y * y + z * z <= r2) {
                    positions.push([cx + x, cy + y, cz + z]);
                }
            }
        }
    }
    return positions;
}

/**
 * Generate block positions along a 3D line using Bresenham-like stepping.
 */
export function generateLine(from: Vec3, to: Vec3): Vec3[] {
    const positions: Vec3[] = [];
    const [x0, y0, z0] = from;
    const [x1, y1, z1] = to;

    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const dz = Math.abs(z1 - z0);
    const steps = Math.max(dx, dy, dz);

    if (steps === 0) {
        positions.push([x0, y0, z0]);
        return positions;
    }

    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        positions.push([
            Math.round(x0 + (x1 - x0) * t),
            Math.round(y0 + (y1 - y0) * t),
            Math.round(z0 + (z1 - z0) * t),
        ]);
    }
    return positions;
}

/**
 * Generate block positions for a dome (upper hemisphere).
 */
export function generateDome(center: Vec3, radius: number): Vec3[] {
    const positions: Vec3[] = [];
    const [cx, cy, cz] = center;
    const r2 = radius * radius;

    for (let x = -radius; x <= radius; x++) {
        for (let y = 0; y <= radius; y++) {
            for (let z = -radius; z <= radius; z++) {
                const d2 = x * x + y * y + z * z;
                if (d2 <= r2 && d2 >= (radius - 1) * (radius - 1)) {
                    positions.push([cx + x, cy + y, cz + z]);
                }
            }
        }
    }
    return positions;
}

/**
 * Generate block positions for hollow walls (the outline of a box).
 */
export function generateWalls(min: Vec3, max: Vec3, thickness = 1): Vec3[] {
    const positions: Vec3[] = [];
    const [x0, y0, z0] = [Math.min(min[0], max[0]), Math.min(min[1], max[1]), Math.min(min[2], max[2])];
    const [x1, y1, z1] = [Math.max(min[0], max[0]), Math.max(min[1], max[1]), Math.max(min[2], max[2])];

    for (let x = x0; x <= x1; x++) {
        for (let y = y0; y <= y1; y++) {
            for (let z = z0; z <= z1; z++) {
                // Check if the block is within 'thickness' of any wall face (x or z edges)
                const nearXMin = x - x0 < thickness;
                const nearXMax = x1 - x < thickness;
                const nearZMin = z - z0 < thickness;
                const nearZMax = z1 - z < thickness;

                if (nearXMin || nearXMax || nearZMin || nearZMax) {
                    positions.push([x, y, z]);
                }
            }
        }
    }
    return positions;
}

/**
 * Generate block positions for a floor (single Y layer rectangle).
 */
export function generateFloor(min: Vec3, max: Vec3): Vec3[] {
    const positions: Vec3[] = [];
    const y = min[1];
    const [x0, z0] = [Math.min(min[0], max[0]), Math.min(min[2], max[2])];
    const [x1, z1] = [Math.max(min[0], max[0]), Math.max(min[2], max[2])];

    for (let x = x0; x <= x1; x++) {
        for (let z = z0; z <= z1; z++) {
            positions.push([x, y, z]);
        }
    }
    return positions;
}
