import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Therapeutic color palette
const CALMING_COLORS = {
    teal: '#14B8A6',
    lavender: '#A78BFA',
    sage: '#86EFAC',
    softBlue: '#6B9AC4',
    mint: '#6EE7B7',
    peach: '#FDBA74',
    blush: '#FDA4AF',
};

// Floating Orb Component with breathing animation
function FloatingOrb({
    position,
    color,
    scale = 1,
    breathingSpeed = 5,
    distortSpeed = 0.3
}: {
    position: [number, number, number];
    color: string;
    scale?: number;
    breathingSpeed?: number;
    distortSpeed?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    // Breathing animation (4-6 second cycles)
    useFrame((state) => {
        if (meshRef.current) {
            const breathing = Math.sin(state.clock.elapsedTime / breathingSpeed * Math.PI * 2) * 0.15 + 1;
            meshRef.current.scale.setScalar(scale * breathing);
        }
    });

    return (
        <Float
            speed={1.5}
            rotationIntensity={0.2}
            floatIntensity={0.5}
        >
            <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
                <MeshDistortMaterial
                    color={color}
                    transparent
                    opacity={0.6}
                    distort={0.4}
                    speed={distortSpeed}
                    roughness={0.1}
                    metalness={0.2}
                />
            </Sphere>
        </Float>
    );
}

// Drifting Particles Component
function DriftingParticles({ count = 100 }: { count?: number }) {
    const particlesRef = useRef<THREE.Points>(null);

    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const colorPalette = [
            new THREE.Color(CALMING_COLORS.teal),
            new THREE.Color(CALMING_COLORS.lavender),
            new THREE.Color(CALMING_COLORS.sage),
            new THREE.Color(CALMING_COLORS.mint),
        ];

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;

            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        return { positions, colors };
    }, [count]);

    // Gentle floating animation
    useFrame((state) => {
        if (particlesRef.current) {
            const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
            for (let i = 0; i < count; i++) {
                // Slow drifting motion
                positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime * 0.2 + i * 0.1) * 0.002;
                positions[i * 3] += Math.cos(state.clock.elapsedTime * 0.15 + i * 0.05) * 0.001;
            }
            particlesRef.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[particles.positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[particles.colors, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                vertexColors
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

// Organic Wave Plane
function WavePlane() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            const time = state.clock.elapsedTime * 0.3;
            const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
            const originalPositions = meshRef.current.geometry.attributes.position.clone().array as Float32Array;

            for (let i = 0; i < positions.length; i += 3) {
                const x = originalPositions[i];
                const y = originalPositions[i + 1];
                // Gentle water-like wave
                positions[i + 2] = Math.sin(x * 0.5 + time) * 0.2 + Math.cos(y * 0.5 + time * 0.8) * 0.15;
            }
            meshRef.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
            <planeGeometry args={[30, 30, 32, 32]} />
            <meshStandardMaterial
                color={CALMING_COLORS.softBlue}
                transparent
                opacity={0.15}
                wireframe
            />
        </mesh>
    );
}

// Main Scene Component
function TherapeuticScene() {
    return (
        <>
            {/* Ambient lighting - soft and calming */}
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={0.6} color="#fff" />
            <pointLight position={[-10, -10, -10]} intensity={0.3} color={CALMING_COLORS.lavender} />

            {/* Floating Orbs with calming colors */}
            <FloatingOrb position={[-3, 1.5, -2]} color={CALMING_COLORS.teal} scale={0.8} breathingSpeed={5} />
            <FloatingOrb position={[3.5, -0.5, -3]} color={CALMING_COLORS.lavender} scale={1} breathingSpeed={6} />
            <FloatingOrb position={[-1, -1.5, -4]} color={CALMING_COLORS.sage} scale={0.6} breathingSpeed={4.5} />
            <FloatingOrb position={[2, 2, -5]} color={CALMING_COLORS.mint} scale={0.5} breathingSpeed={5.5} />
            <FloatingOrb position={[-4, 0, -6]} color={CALMING_COLORS.peach} scale={0.7} breathingSpeed={4} />
            <FloatingOrb position={[4.5, 1, -4]} color={CALMING_COLORS.blush} scale={0.55} breathingSpeed={5.2} />

            {/* Drifting Particles */}
            <DriftingParticles count={150} />

            {/* Subtle wave plane */}
            <WavePlane />
        </>
    );
}

// Main Export Component
export default function TherapeuticHero3D() {
    return (
        <div className="absolute inset-0 -z-10">
            <Canvas
                camera={{ position: [0, 0, 6], fov: 60 }}
                dpr={[1, 2]}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
                style={{ background: 'transparent' }}
            >
                <TherapeuticScene />
            </Canvas>
        </div>
    );
}
