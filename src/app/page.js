'use client'

import { useRef, useState } from "react";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";
import clsx from "clsx";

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

const TOTAL = 3;

export default function Home() {
    const h1Ref = useRef(null);
    const timerRef = useRef(null);
    const loadedRef = useRef(0);
    const [ready, setReady] = useState(false);
    const [hover, setHover] = useState(false);

    const onLoad = () => {
        loadedRef.current += 1;
        if (loadedRef.current >= TOTAL) {
            setReady(true);
        }
    };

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
            {!ready && (
                <div className="absolute inset-0 flex items-center justify-center">
                    {/*<div className="w-10 h-10 border-4 border-app-border border-t-font-dark rounded-full animate-spin" />*/}
                </div>
            )}
            <div className={`flex flex-col items-center p-4`}>
                <h1
                    ref={h1Ref}
                    className={clsx([
                        'text-7xl transition-all delay-300 duration-1000 cursor-default select-none',
                        {
                            'opacity-0 blur-xl translate-y-4': !ready
                        },
                        {
                            'opacity-100 blur-0 translate-y-0': ready
                        },
                        {
                            'redaction35': !hover,
                        },
                        {
                            'redaction50': hover,
                        }
                    ])}
                    onMouseEnter={() => setHover(true)}
                    onMouseLeave={() => setHover(false)}
                >Dora Do</h1>
                <div className={`flex gap-4 md:gap-10 justify-center items-center delay-1000 transition-all duration-1000 ${ready ? 'opacity-100 blur-0 translate-y-0' : 'opacity-0 blur-xl translate-y-4'}`}>
                    <a href="/work">
                        <CanvasAnimation frames={FRAMES} className="transition-all duration-500 hover:rotate-3 max-w-full w-[150px] h-auto cursor-pointer" fps={60} onLoad={onLoad} />
                        <label className="text-center w-full block text-lg font-thin">Work</label>
                    </a>
                    <a href="/art">
                        <CanvasAnimation frames={FRAMES} className="transition-all duration-500 hover:-rotate-3 max-w-full w-[150px] h-auto cursor-pointer" fps={60} onLoad={onLoad} />
                        <label className="text-center w-full block text-lg font-thin">Art</label>
                    </a>
                    <a href="/cv">
                        <CanvasAnimation frames={FRAMES} className="transition-all duration-500 hover:rotate-3 max-w-full w-[150px] h-auto cursor-pointer" fps={60} onLoad={onLoad} />
                        <label className="text-center w-full block text-lg font-thin">CV</label>
                    </a>
                </div>
            </div>
        </div>
    );
}
