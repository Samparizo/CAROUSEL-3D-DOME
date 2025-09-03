import React, { Suspense, useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import DomeGallery from "./DomeGallery";
import PrismBackground from "./PrismBackground";

export default function App() {
  const [selected, setSelected] = useState(null);
  const controlsRef = useRef();

  return (
    <div className="app">
      <PrismBackground />
      <Canvas camera={{ position: [0, 0, 26], fov: 60 }}>
        <ambientLight intensity={1.0} />
        <pointLight position={[20, 20, 20]} intensity={0.8} />
        <Stars radius={100} depth={50} count={2000} factor={4} fade />
        <Suspense fallback={null}>
          <DomeGallery onPosterClick={(p) => setSelected(p)} />
        </Suspense>
        <OrbitControls ref={controlsRef} enablePan={false} enableZoom={false} />
      </Canvas>

      {selected && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-content">
            <img src={selected.url} alt={selected.title} />
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
              <a className="button" href="#" onClick={(e) => e.preventDefault()}>Watch Now</a>
              <button className="button alt" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
      <div className="overlay top-left">
        <h1>Cineacs</h1>
        <p>Explore Stories in Every Dimension</p>
      </div>
    </div>
  );
}
