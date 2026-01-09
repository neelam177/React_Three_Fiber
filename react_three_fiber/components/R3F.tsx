"use client"
import { useRef } from 'react'
import { Canvas, useFrame } from "@react-three/fiber"
import { Mesh } from 'three'

function RotatingCube() {
    const meshref = useRef<Mesh>(null);

    // useFrame(() => {
    //     if (!meshref.current) {
    //         return;
    //     }
    //     meshref.current.rotation.x += 0.01;
    //     meshref.current.rotation.y += 0.01;
    // });

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10,10,10]}/>
            <mesh ref={meshref} position={[-2, 1, -1]}>
                <boxGeometry args={[2, 2, 2]}/>
                <meshStandardMaterial color="orange" />
            </mesh>
        </>
    );
}

const R3F = () => {
    return (
        <Canvas gl={{ antialias: true ,alpha:true}}>
            <RotatingCube />
        </Canvas>
    )
}

export default R3F

