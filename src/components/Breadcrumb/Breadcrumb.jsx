'use client'

import { NavArrowRight } from "iconoir-react";
import CanvasAnimationLink from "@/components/CanvasAnimation/CanvasAnimationLink";

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function Breadcrumb({ items }) {
    return (
        <div className="flex items-end gap-2 mb-6">
            {items.map((item, i) => (
                <>
                    {i > 0 && <NavArrowRight key={`arrow-${i}`} className="mb-2" width="3rem" height="1.5rem" />}
                    {item.icon ? <CanvasAnimationLink key={`item-${i}`} href={item.href} frames={FRAMES} canvasClassName="max-w-full w-[40px] h-auto cursor-pointer pb-1" fps={60}>
                        <h1 className="text-3xl font-medium mt-1 redaction35">{item.label}</h1>
                    </CanvasAnimationLink>
                        :
                        <a href={item.href}>
                            <h1 className="text-3xl font-medium mt-1 redaction35">{item.label}</h1>
                        </a>
                    }
                </>
            ))}
        </div>
    );
}
