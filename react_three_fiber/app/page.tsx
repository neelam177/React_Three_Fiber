import Image from "next/image";
import R3F from "@/components/R3F";
// import Robot from "@/components/Robot";
// import { Canvas } from '@react-three/fiber'
import Canvas from "@/components/Canvas";

export default function Home() {
  return (
    // <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>

    //   <R3F />
    // </div>
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      {/* <Robot/> */}
      <Canvas/>
    </div>
  );
}
