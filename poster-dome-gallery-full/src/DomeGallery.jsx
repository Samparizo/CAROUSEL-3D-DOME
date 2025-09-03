import React, { useRef, useMemo } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

const postersList = Array.from({ length: 60 }).map((_, i) => ({
  id: i,
  url: `/posters/poster${(i % 12) + 1}.jpg`,
  title: `Movie ${(i % 12) + 1}`,
  description: `Description for Movie ${(i % 12) + 1}`
}));

function PosterMesh({ pos, rotY, item, onClick }) {
  const ref = useRef();
  const texture = useLoader(THREE.TextureLoader, item.url);

  useFrame(() => {
    if (ref.current) {
      ref.current.lookAt(0, 0, 0);
    }
  });

  return (
    <mesh
      ref={ref}
      position={pos}
      rotation={[0, rotY, 0]}
      onPointerOver={(e) => (document.body.style.cursor = "pointer")}
      onPointerOut={(e) => (document.body.style.cursor = "default")}
      onClick={() => onClick(item)}
    >
      <planeGeometry args={[1, 1.5]} />
      <meshStandardMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

export default function DomeGallery({ onPosterClick }) {
  const group = useRef();
  const radius = 12;
  const rows = 8;
  const cols = 12;

  const data = useMemo(() => {
    const out = [];
    for (let i = 0; i < rows; i++) {
      const phi = (i / rows) * Math.PI * 0.5;
      for (let j = 0; j < cols; j++) {
        const theta = (j / cols) * Math.PI * 2;
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi) - 2.5;
        const z = radius * Math.sin(phi) * Math.sin(theta);
        const rotY = -theta + Math.PI;
        const item = postersList[(i * cols + j) % postersList.length];
        out.push({ pos: [x, y, z], rotY, item });
      }
    }
    return out;
  }, []);

  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={group}>
      {data.map((d, idx) => (
        <PosterMesh key={idx} pos={d.pos} rotY={d.rotY} item={d.item} onClick={onPosterClick} />
      ))}
    </group>
  );
}
