'use client'

import { useRef } from "react";
import CanvasAnimation from "./CanvasAnimation";

export default function CanvasAnimationLink({ href, frames, canvasClassName, fps, children }) {
    const animRef = useRef(null);

    return (
        <a
            href={href}
            className="flex items-center gap-2"
            onMouseEnter={() => animRef.current?.start()}
            onMouseLeave={() => animRef.current?.stop()}
        >
            <CanvasAnimation ref={animRef} frames={frames} className={canvasClassName} fps={fps} />
            {children}
        </a>
    );
}
