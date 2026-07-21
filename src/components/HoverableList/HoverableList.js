'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HoverableList({ items = [] }) {
    const router = useRouter();
    const [hoverImage, setHoverImage] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const posRef = useRef({ x: 0, y: 0 });
    const rafRef = useRef(null);
    const audioRef = useRef(null);

    useEffect(() => {
        audioRef.current = new Audio('/audio/switch_005.ogg');
    }, []);

    function handleNav(e, href) {
        e.preventDefault();
        const audio = audioRef.current;
        if (!audio) { router.push(href); return; }
        audio.currentTime = 0;
        audio.onended = () => router.push(href);
        audio.play().catch(() => router.push(href));
    }

    useEffect(() => {
        const onMouseMove = (e) => {
            posRef.current = { x: e.clientX, y: e.clientY };
            if (!rafRef.current) {
                rafRef.current = requestAnimationFrame(() => {
                    setMousePos({ ...posRef.current });
                    rafRef.current = null;
                });
            }
        };
        window.addEventListener('mousemove', onMouseMove);
        return () => window.removeEventListener('mousemove', onMouseMove);
    }, []);

    return (
        <>
            <ul>
                {items.map((item, i) => (
                    <li key={item.id ?? i}>
                        <Link
                            href={item.href}
                            onMouseEnter={() => item.imageUrl && setHoverImage(item.imageUrl)}
                            onMouseLeave={() => setHoverImage(null)}
                            onClick={(e) => handleNav(e, item.href)}
                        >
                            <span
                                className="w-full block text-3xl md:text-5xl font-serif font-medium redaction10"
                                onMouseEnter={e => e.currentTarget.classList.add('redaction50')}
                                onMouseLeave={e => e.currentTarget.classList.remove('redaction50')}
                            >{item.label}</span>
                        </Link>
                    </li>
                ))}
            </ul>

            {hoverImage && (
                <img
                    src={hoverImage}
                    alt=""
                    className="fixed pointer-events-none w-[30vw] rounded h-auto object-cover z-50"
                    style={{ left: mousePos.x, top: mousePos.y }}
                    decoding="async"
                    loading="eager"
                />
            )}
        </>
    );
}
