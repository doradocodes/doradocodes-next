'use client'

import { useRef } from "react";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";

const FONTS = [
    { maxDist: 100,  font: 'Redaction100' },
    { maxDist: 200,  font: 'Redaction70' },
    { maxDist: 350,  font: 'Redaction50' },
    { maxDist: 500,  font: 'Redaction35' },
    { maxDist: Infinity, font: 'Redaction10' },
];

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function Home() {
    const h1Ref = useRef(null);

    const timerRef = useRef(null);

    const onMouseMove = (e) => {
        if (timerRef.current) return;
        timerRef.current = setTimeout(() => {
            timerRef.current = null;
            const el = h1Ref.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
            const { font } = FONTS.find(f => dist <= f.maxDist);
            el.style.fontFamily = `'${font}', serif`;
        }, 300);
    };

    const onMouseLeave = () => {
        clearTimeout(timerRef.current);
        timerRef.current = null;
        const el = h1Ref.current;
        if (!el) return;
        el.style.fontFamily = "'Redaction35', serif";
    };

    return (
        <div className="w-full h-full flex flex-col justify-center items-center">
            <h1 ref={h1Ref} className="text-7xl" onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>Dora Do</h1>
            <div className="flex gap-5 justify-center items-center">
                <a href="/work">
                    <CanvasAnimation frames={FRAMES} className="max-w-full w-[200px] h-auto cursor-pointer" fps={30} />
                    <label className="text-center w-full block text-lg">Work</label>
                </a>
                <a href="/art">
                    <CanvasAnimation frames={FRAMES} className="max-w-full w-[200px] h-auto cursor-pointer" fps={30} />
                    <label className="text-center w-full block text-lg">Art</label>
                </a>
                <a href="/cv">
                    <CanvasAnimation frames={FRAMES} className="max-w-full w-[200px] h-auto cursor-pointer" fps={30} />
                    <label className="text-center w-full block text-lg">CV</label>
                </a>
            </div>
        </div>
    );
}
