'use client'

import {NextReactP5Wrapper} from "@p5-wrapper/next";
import { sketch1 } from "@/components/Sketch/sketch";


export default function SketchWrapper() {
    return <div className="shadow-[0_0_15px_rgba(0,0,0,0.3)] p-[max(1.5rem,20px)] bg-white">
        {/*<div className="absolute top-0 left-0 w-[calc(100%-4rem)] h-[calc(100%-4rem)] m-8 leading-none text-white overflow-y-auto p-2 opacity-0 transition-opacity duration-300 hover:opacity-100">*/}
        {/*    <pre>*/}
        {/*        <code className="font-[inherit] text-[0.8em]" suppressHydrationWarning>*/}
        {/*            {`${sketch1.toString()}`}*/}
        {/*        </code>*/}
        {/*    </pre>*/}
        {/*</div>*/}
        <NextReactP5Wrapper sketch={sketch1} />
    </div>;
}
