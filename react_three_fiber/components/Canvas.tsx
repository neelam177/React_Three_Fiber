"use client"
import { Canvas } from '@react-three/fiber'
import App from "../components/App";

const CanvasComponent = () => {
    return (
        <Canvas shadows>
            <App />
        </Canvas>
    )
}

export default CanvasComponent