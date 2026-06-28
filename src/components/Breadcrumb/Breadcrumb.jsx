'use client'

import { NavArrowRight } from "iconoir-react";
import CanvasAnimationLink from "@/components/CanvasAnimation/CanvasAnimationLink";

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function Breadcrumb({ items }) {
    return (
        <div className="flex flex-col md:flex-row gap-2 mb-10">
            {items.map((item, i) => (
                <div className="flex items-center gap-2">
                    {i > 0 && <NavArrowRight key={`arrow-${i}`} className="mb-2" width="3rem" height="1.5rem" />}
                    {item.icon ? <CanvasAnimationLink key={`item-${i}`} href={item.href} frames={FRAMES} canvasClassName="max-w-full w-[40px] h-auto cursor-pointer pb-2" fps={60}>
                        <h1
                            className="w-full block text-2xl md:text-4xl font-serif font-medium redaction35"
                            onMouseEnter={e => e.currentTarget.classList.add('redaction50')}
                            onMouseLeave={e => e.currentTarget.classList.remove('redaction50')}
                        >
                            {item.label}
                        </h1>
                    </CanvasAnimationLink>
                        :
                        <a href={item.href}>
                            <h1 className="text-2xl md:text-4xl font-medium mt-1 redaction35">{item.label}</h1>
                        </a>
                    }
                </div>
            ))}
        </div>
    );
}
