'use client'

import { NavArrowRight } from "iconoir-react";
import CanvasAnimationLink from "@/components/CanvasAnimation/CanvasAnimationLink";

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function Breadcrumb({ items }) {
    return (
        <div className="flex flex-col md:flex-row mb-10">
            {items.map((item, i) => (
                <div key={i} className="flex">
                    {i > 0 && <NavArrowRight key={`arrow-${i}`} className="mb-1 md:mt-1" width="3rem" height="1.5rem" />}
                    {item.icon ?
                        <CanvasAnimationLink
                            key={`item-${i}`}
                            href={item.href}
                            frames={FRAMES}
                            canvasClassName="max-w-full w-[20px] md:w-[30px] h-auto cursor-pointer"
                            fps={60}
                            soundEffect="audio/switch_005.ogg"
                        >
                            <h1
                                className="w-full block text-xl md:text-2xl font-serif font-medium redaction35 max-w-[200px] md:max-w-[unset] md:mt-0.5"
                                onMouseEnter={e => e.currentTarget.classList.add('redaction50')}
                                onMouseLeave={e => e.currentTarget.classList.remove('redaction50')}
                            >
                                {item.label}
                            </h1>
                        </CanvasAnimationLink>
                        :
                        <a href={item.href}>
                            <h1 className="text-xl md:text-2xl font-medium mt-1 redaction35">{item.label}</h1>
                        </a>
                    }
                </div>
            ))}
        </div>
    );
}
