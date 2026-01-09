import { RoundedBox } from '@react-three/drei'
import { useRef } from 'react'
import { useFrame } from "@react-three/fiber"
import { Mesh } from 'three'

const App = () => {
    const test = useRef<Mesh>(null);
   useFrame((state, delta) => {
  if (test.current) {
    test.current.rotation.x += delta
    test.current.rotation.y += delta
  }
})

    return (
        <>
            <color attach="background" args={["#333333"]} />
            <ambientLight intensity={1} />
            <RoundedBox args={[2, 2, 2]} radius={0.2} smoothness={4} ref={test}>
                <meshStandardMaterial color="orange" />
            </RoundedBox>
        </>
    )

}

export default App