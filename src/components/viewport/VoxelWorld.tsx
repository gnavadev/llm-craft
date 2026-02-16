import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useProjectStore } from '../../stores/projectStore';
import { loadBlockTexture } from '../../textures/atlas';

const blockGeometry = new THREE.BoxGeometry(1, 1, 1);

// Cache materials so we don't recreate them per render
const materialCache = new Map<string, THREE.MeshLambertMaterial>();

function getMaterial(blockId: string): THREE.MeshLambertMaterial {
    if (!materialCache.has(blockId)) {
        const texture = loadBlockTexture(blockId);
        const isTransparent = blockId.includes('glass') || blockId.includes('water') || blockId === 'ice';
        const mat = new THREE.MeshLambertMaterial({
            map: texture,
            transparent: isTransparent,
            opacity: isTransparent ? (blockId.includes('water') ? 0.6 : 0.5) : 1.0,
            alphaTest: isTransparent ? 0 : 0.1,
        });
        materialCache.set(blockId, mat);
    }
    return materialCache.get(blockId)!;
}

const dummy = new THREE.Object3D();

interface BlockGroup {
    blockType: string;
    positions: [number, number, number][];
}

export default function VoxelWorld() {
    const world = useProjectStore((s) => s.world);
    const blockCount = useProjectStore((s) => s.blockCount);

    // Group blocks by type for instanced rendering
    const blockGroups = useMemo<BlockGroup[]>(() => {
        const grouped = world.getBlocksByType();
        const groups: BlockGroup[] = [];
        for (const [blockType, positions] of grouped) {
            groups.push({ blockType, positions });
        }
        return groups;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [blockCount, world]);

    return (
        <group>
            {blockGroups.map((group) => (
                <InstancedBlocks
                    key={group.blockType}
                    blockType={group.blockType}
                    positions={group.positions}
                />
            ))}
        </group>
    );
}

function InstancedBlocks({
    blockType,
    positions,
}: {
    blockType: string;
    positions: [number, number, number][];
}) {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const material = useMemo(() => getMaterial(blockType), [blockType]);

    useEffect(() => {
        if (!meshRef.current) return;
        const mesh = meshRef.current;

        for (let i = 0; i < positions.length; i++) {
            const [x, y, z] = positions[i];
            dummy.position.set(x + 0.5, y + 0.5, z + 0.5);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
        }

        mesh.instanceMatrix.needsUpdate = true;
        mesh.computeBoundingSphere();
    }, [positions]);

    if (positions.length === 0) return null;

    return (
        <instancedMesh
            ref={meshRef}
            args={[blockGeometry, material, positions.length]}
            castShadow
            receiveShadow
            frustumCulled
        />
    );
}
