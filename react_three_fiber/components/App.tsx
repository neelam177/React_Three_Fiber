"use client"
import { ScrollControls, Scroll, Environment, Sparkles, Backdrop, Float, Ring } from '@react-three/drei'
import { useEffect } from 'react'
// @ts-ignore
import baffle from 'baffle'
import { Model as Robot } from '../components/Robot'


const App = () => {

    useEffect(() => {
        const target = baffle('.title')
        target.set({
            characters: '░P░h░a░n░t░o░m░',
            speed: 100
        })
        target.start()
        target.reveal(1000, 1000)
    })

    // const test = useRef<Mesh>(null);
    // useFrame((state, delta) => {
    //     if (test.current) {
    //         test.current.rotation.x += delta
    //         test.current.rotation.y += delta
    //     }
    // })
    return (
        <>
            <color attach="background" args={["#333333"]} />
            <ambientLight intensity={0.2} />
            <spotLight position={[0, 25, 0]} angle={1.3} penumbra={1} castShadow intensity={2} shadow-bias={-0.0001} />
            <Environment
                // background // can be true, false or "only" (which only sets the background) (default: false)
                preset='warehouse'
            />
            <ScrollControls pages={6} damping={0.1}>
                <Robot scale={0.8} />
                <Sparkles size={2} color={"#fff"} scale={[10, 10, 10]}></Sparkles>
                <Backdrop
                    receiveShadow
                    floor={20.5} // Stretches the floor segment, 0.25 by default
                    segments={100} // Mesh-resolution, 20 by default
                    scale={[50, 30, 10]}
                    position={[0, -5, 0]}  // Closer to robot
                >
                    <meshStandardMaterial color="#0a1a1f" />
                </Backdrop>
                {/* <Float
                    speed={4} // Animation speed, defaults to 1
                    rotationIntensity={0.5} // XYZ rotation intensity, defaults to 1
                    floatIntensity={1} // Up/down float intensity, works like a multiplier with floatingRange,defaults to 1
                    floatingRange={[1, 1]} // Range of y-axis values the object will float within, defaults to [-0.1,0.1]
                >
                    <Ring scale={3.5} position-z={-2.5} position-y={-1} args={[0, 0.95,60 ]} receiveShadow>
                        <meshStandardMaterial color="#2a3a3f" />
                    </Ring>
                </Float> */}
                <Scroll>
                </Scroll>
                <Scroll html style={{ width: '100%' }}>
                    {/* DOM contents in here will scroll along */}
                    <h1 className='title uppercase tracking-[1.03px] leading-[1.2em] bg-linear-to-r from-[#cdcbca] via-[aliceblue] via-[#cdcbca] to-[#2a3a3f] bg-clip-text text-transparent' style={{ position: 'absolute', top: `65vh`, left: '50%', fontSize: '13em', transform: `translate(-50%,-50%)` }}>PHANTOM</h1>

                    <div className='row' style={{ position: 'absolute', top: `132vh`, width: '100%', padding: '0 40px' }}>
                        <h2 className="uppercase tracking-[1.03px] leading-[1.2em] bg-linear-to-r from-[#cdcbca] via-[aliceblue] via-[#cdcbca] to-[#2a3a3f] bg-clip-text text-transparent text-[40px]">Be a Man of the Future.</h2>
                        <p className="text-[20px] leading-[1.4em]" style={{ maxWidth: '400px' }}>Featuring a sleek, metallic design inspired by advanced technology, this aftershave bottle is as stylish as it is functional. But it's not just a pretty face - inside, you'll find a nourishing and protective aftershave formula that will leave your skin feeling refreshed and hydrated.</p>
                        <button className='bg-transparent inline-block shadow-none uppercase text-base tracking-widest leading-relaxed border border-white text-white py-3.5 px-10 rounded-sm' style={{ position: 'absolute', top: `590vh`, left: '50%', transform: `translate(-50%,-50%)` }}>Buy now</button>
                        <button className='bg-transparent inline-block shadow-none uppercase text-base tracking-widest leading-relaxed border border-white text-white py-3.5 px-10 rounded-sm'>Read more</button>
                    </div>
                    <div className='row' style={{ position: 'absolute', top: `230vh`, width: '100%', padding: '0 40px' }}>
                        <div className='col' style={{ position: 'absolute', right: `40px`, width: "540px" }}>
                            <h2 className="uppercase tracking-[1.03px] leading-[1.2em] bg-linear-to-r from-[#cdcbca] via-[aliceblue] via-[#cdcbca] to-[#2a3a3f] bg-clip-text text-transparent text-[40px]" style={{ maxWidth: "440px" }}>Tech-Savvy Side</h2>
                            <p className="text-[20px] leading-[1.4em]" style={{ maxWidth: '440px' }}>Featuring a sleek, metallic design inspired by advanced technology, this aftershave bottle is as stylish as it is functional. But it's not just a pretty face - inside, you'll find a nourishing and protective aftershave formula that will leave your skin feeling refreshed and hydrated.</p>
                            {/* <button>Read more</button> */}
                            <button className="bg-transparent inline-block shadow-none uppercase text-base tracking-widest leading-relaxed border border-white text-white py-3.5 px-10 rounded-sm">
                                Read more
                            </button>


                        </div>
                    </div>

                    <h2 className="uppercase tracking-[1.03px] leading-[1.2em] bg-linear-to-r from-[#cdcbca] via-[aliceblue] via-[#cdcbca] to-[#2a3a3f] bg-clip-text text-transparent text-[40px]" style={{ position: 'absolute', top: '350vh', left: '50%', transform: `translate(-50%,-50%)` }}>Cutting-Edge of Grooming</h2>
                    <button className='bg-transparent inline-block shadow-none uppercase text-base tracking-widest leading-relaxed border border-white text-white py-3.5 px-10 rounded-sm' style={{ position: 'absolute', top: `590vh`, left: '50%', transform: `translate(-50%,-50%)` }}>Buy now</button>

                </Scroll>
            </ScrollControls>
        </>
    )

}

export default App