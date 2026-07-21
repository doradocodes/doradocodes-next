'use client'

import { useEffect, useRef, useState } from "react";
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
    const loadedRef = useRef(0);
    const [ready, setReady] = useState(false);
    const [hoverTitle, setHoverTitle] = useState(false);
    const [showFolders, setShowFolders] = useState(false);
    const [foldersReady, setFoldersReady] = useState(false);
    const [hoverFolder, setHoverFolder] = useState(false);

    useEffect(() => {
        if (!showFolders) { setFoldersReady(false); return; }
        const id = requestAnimationFrame(() => setFoldersReady(true));
        return () => cancelAnimationFrame(id);
    }, [showFolders]);

    const onLoad = () => {
        loadedRef.current += 1;
        if (loadedRef.current >= TOTAL) {
            setReady(true);
        }
    };

    return (
        <div className="w-full h-full flex flex-col justify-center items-center">
            <h1
                ref={h1Ref}
                className={clsx([
                    'text-7xl transition-all duration-1000 cursor-default select-none',
                    { 'opacity-0 blur-xl translate-y-4': !ready },
                    { 'opacity-100 blur-0 translate-y-0': ready },
                    { 'redaction35': !hoverTitle },
                    { 'redaction50': hoverTitle },
                ])}
                onMouseEnter={() => setHoverTitle(true)}
                onMouseLeave={() => setHoverTitle(false)}
            >Dora Do</h1>
            <div
                className={clsx(
                    'relative w-full transition-all duration-1000 delay-500 cursor-default select-none',
                    ready ? 'opacity-100 blur-0 translate-y-0' : 'opacity-0 blur-xl translate-y-4',
                )}
            >
                <div
                    className={clsx(
                        !showFolders ? 'opacity-100 blur-0 translate-y-0 z-10' : 'opacity-0 blur-xl translate-y-4',
                        'absolute top-0 w-full flex flex-col items-center transition-all duration-1000 cursor-default select-none',
                    )}
                    onMouseOver={() => setHoverFolder(true)}
                    onMouseLeave={() => setHoverFolder(false)}
                >
                    <div onClick={() => setShowFolders(true)}>
                        <CanvasAnimation
                            frames={FRAMES}
                            className="transition-all duration-500 hover:rotate-3 max-w-full w-[150px] h-auto cursor-pointer"
                            fps={60}
                            onLoad={onLoad}
                        />
                    </div>
                    <span className={`${hoverFolder ? 'md:opacity-1' : 'md:opacity-0'} transition-all ease-out duration-300 `}>Enter</span>
                </div>
                <div
                    className={clsx(
                        // showFolders ? 'opacity-100 blur-0 translate-y-0 z-10' : 'opacity-0 blur-xl translate-y-4',
                        // 'transition-all duration-300 cursor-default select-none',
                    )}
                >
                    <div className="gap-4 md:gap-10 flex justify-center items-center">
                        <a href="/work" className={`transition-all duration-700 ${foldersReady ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}>
                            <CanvasAnimation
                                frames={FRAMES}
                                className="transition-all duration-500 hover:rotate-3 max-w-full w-[150px] h-auto cursor-pointer"
                                fps={60}
                                onLoad={onLoad}
                                soundEffect="audio/switch_005.ogg"
                            />
                            <label className="text-center w-full block ">Work</label>
                        </a>
                        <a href="/art" className={`transition-all duration-700  ${foldersReady ? 'opacity-100' : 'opacity-0'}`}>
                            <CanvasAnimation
                                frames={FRAMES}
                                className="transition-all duration-500 hover:-rotate-3 max-w-full w-[150px] h-auto cursor-pointer"
                                fps={60}
                                onLoad={onLoad}
                                soundEffect="audio/switch_005.ogg"
                            />
                            <label className="text-center w-full block ">Art</label>
                        </a>
                        <a href="/cv" className={`transition-all duration-700  ${foldersReady ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
                            <CanvasAnimation
                                frames={FRAMES}
                                className="transition-all duration-500 hover:rotate-3 max-w-full w-[150px] h-auto cursor-pointer"
                                fps={60}
                                onLoad={onLoad}
                                soundEffect="audio/switch_005.ogg"
                            />
                            <label className="text-center w-full block ">CV</label>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
