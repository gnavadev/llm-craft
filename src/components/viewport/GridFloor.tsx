import * as THREE from 'three';

export default function GridFloor() {
    return (
        <group>
            {/* Main grid */}
            <gridHelper
                args={[100, 100, new THREE.Color('#444'), new THREE.Color('#2a2a2a')]}
                position={[0, 0, 0]}
            />
            {/* Sub-grid for finer detail */}
            <gridHelper
                args={[100, 20, new THREE.Color('#555'), new THREE.Color('#333')]}
                position={[0, 0.001, 0]}
            />
            {/* Subtle ground plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
                <planeGeometry args={[100, 100]} />
                <meshLambertMaterial color="#1a1a1a" transparent opacity={0.6} />
            </mesh>
        </group>
    );
}
