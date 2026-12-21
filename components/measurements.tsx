"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Vector3 } from "three";
import type { OrbitControls as Controls } from "three-stdlib";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "./ui/dialog";
import { type Product } from "@/lib/demo";
import { items } from "@/lib/catalog";
import { Box, MoveHorizontal, RotateCcw } from "lucide-react";
import { model, dispose } from "./studio/models";
import { Photo } from "./common";

type Point = [number, number, number];
function DimensionProjection({ w, d, h, overlay }: { w: number; d: number; h: number; overlay: RefObject<SVGSVGElement | null> }) {
  const vector = useMemo(() => new Vector3(), []);
  useFrame(({ camera, size }) => {
    const svg = overlay.current;
    if (!svg) return;
    const { width, height } = size;
    const project = (p: Point) => {
      vector.set(...p).project(camera);
      return [(vector.x + 1) * width / 2, (1 - vector.y) * height / 2];
    };
    const sx = camera.position.x >= 0 ? 1 : -1;
    const sz = camera.position.z >= 0 ? 1 : -1;
    const x = w / 2, z = d / 2, low = -h / 2, high = h / 2;
    const o = 0.11;
    const guides: [Point, Point, Point, Point][] = [
      [[-x, low, sz*z], [x, low, sz*z], [-x, low, sz*(z+o)], [x, low, sz*(z+o)]],
      [[sx*x, low, -z], [sx*x, low, z], [sx*(x+o), low, -z], [sx*(x+o), low, z]],
      [[-sx*x, low, sz*z], [-sx*x, high, sz*z], [-sx*(x+o), low, sz*z], [-sx*(x+o), high, sz*z]],
    ];
    const center = project([0,0,0]);
    const used: { x:number; y:number }[] = [];
    guides.forEach((guide, i) => {
      const group = svg.children[i] as SVGGElement;
      if (!group) return;
      const [a, b, start, end] = guide.map(project);
      const mid = [(start[0]+end[0])/2, (start[1]+end[1])/2];
      const dx = mid[0]-center[0], dy = mid[1]-center[1];
      const len = Math.hypot(dx,dy) || 1;
      const clamp = (v:number, min:number, max:number) => Math.max(min, Math.min(max, v));
      const labelX = clamp(mid[0] + dx/len*12, 34, Math.max(34,width-34));
      let labelY = clamp(mid[1] + dy/len*12, 13, Math.max(13,height-13));
      for (const shift of [0,26,-26,52,-52]) {
        const candidate = clamp(labelY+shift,13,Math.max(13,height-13));
        if (used.every(p => Math.abs(p.x-labelX)>68 || Math.abs(p.y-candidate)>24)) { labelY=candidate; break; }
      }
      used.push({x:labelX,y:labelY});
      group.querySelector("path")?.setAttribute("d", `M${a.join(' ')} L${start.join(' ')} L${end.join(' ')} L${b.join(' ')}`);
      group.querySelector(".measurePointer")?.setAttribute("d", `M${mid.join(' ')} L${labelX} ${labelY}`);
      group.querySelector(".measureTag")?.setAttribute("transform", `translate(${labelX} ${labelY})`);
      group.setAttribute("visibility","visible");
    });
  });
  return null;
}

function FurnitureMeasure({ x, color }: { x: Product; color: string }) {
  const unit = Math.max(x.w, x.d, x.h, 1);
  const [w, d, h] = [x.w / unit, x.d / unit, x.h / unit];
  const furniture = useMemo(() => model({ id: x.id, key: "measure", w: x.w, d: x.d, h: x.h, color, x: 0, z: 0, angle: 0 }), [x.id, x.w, x.d, x.h, color]);
  useEffect(() => () => dispose(furniture), [furniture]);
  const controls = useRef<Controls>(null);
  const overlay = useRef<SVGSVGElement>(null);
  return <div className="measureViewport">
    <Canvas camera={{ position: [2.0, 1.55, 2.2], fov: 34, near: 0.01, far: 30 }} dpr={[1, 1.5]} frameloop="demand" fallback={<div className="measureFallback"><Photo x={x} /><small>3D görüntü bu cihazda açılmadı.</small></div>}>
      <ambientLight intensity={1.45} />
      <directionalLight position={[3, 5, 4]} intensity={2.3} />
      <directionalLight position={[-3, 2, -2]} intensity={0.8} />
      <group position={[0, -h / 2, 0]}>
        <group scale={1 / unit}><primitive object={furniture} /></group>
      </group>
      <OrbitControls ref={controls} enablePan={false} minDistance={1.8} maxDistance={5} minPolarAngle={0.25} maxPolarAngle={Math.PI / 2} />
      <DimensionProjection w={w} d={d} h={h} overlay={overlay} />
    </Canvas>
    <svg ref={overlay} className="measureOverlay" aria-hidden="true">
      {[x.w,x.d,x.h].map((value,i) => <g key={i} visibility="hidden"><path className="measureGuide" /><path className="measurePointer" /><g className="measureTag"><rect x="-31" y="-12" width="62" height="24" rx="5"/><text textAnchor="middle" dominantBaseline="central">{value} sm</text></g></g>)}
    </svg>
    <button type="button" className="measureReset" onClick={() => controls.current?.reset()} aria-label="Görünüşü sıfırla" title="Görünüşü sıfırla"><RotateCcw size={17} /></button>
  </div>;
}

export function Measurements({ x, color = x.color }: { x: Product; color?: string }) {
  const hasModel = items.some(item => item.id === x.id);
  return (
    <Dialog>
      <DialogTrigger><Box />3D ölçü</DialogTrigger>
      <DialogContent className="panel measureDialog" aria-describedby={undefined}>
        <DialogTitle>{x.name} · Ölçülər</DialogTitle>
        {hasModel ? <>
          <FurnitureMeasure x={x} color={color} />
          <p className="measureHint"><MoveHorizontal size={16} /> Modeli sürüşdürüb müxtəlif bucaqlardan görün.</p>
        </> : <div className="measureFallback"><Photo x={x} /><small>Bu məhsulun 3D modeli hələ əlavə edilməyib.</small></div>}
        <div className="measureSpecs">
          {[["En", x.w], ["Dərinlik", x.d], ["Hündürlük", x.h]].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value} <small>sm</small></strong></div>)}
        </div>
        {hasModel && <small className="measureNote">3D model təxminidir. Ölçülər məhsulun kataloq məlumatlarına əsaslanır.</small>}
      </DialogContent>
    </Dialog>
  );
}
