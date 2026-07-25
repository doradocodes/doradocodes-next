'use client'

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";

const FPS = 24;

const CanvasAnimation = forwardRef(function CanvasAnimation({ frames, className, fps = FPS, repeat = false, onLoad, onReady, soundEffect, startDelay }, ref) {
    const canvasRef = useRef(null);
    const audioRef = useRef(null);

    useEffect(() => {
        if (!soundEffect) return;
        audioRef.current = new Audio(soundEffect);
        audioRef.current.preload = 'auto';
    }, [soundEffect]);
    const imagesRef = useRef([]);
    const rafRef = useRef(null);
    const frameRef = useRef(0);
    const playingRef = useRef(false);

    useEffect(() => {
        imagesRef.current = frames.map(src => {
            const img = new Image();
            img.src = src;
            return img;
        });

        imagesRef.current[0].onload = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            canvas.width = imagesRef.current[0].naturalWidth;
            canvas.height = imagesRef.current[0].naturalHeight;
            canvas.getContext('2d').drawImage(imagesRef.current[0], 0, 0);
            onLoad?.();
        };
    }, [frames]);

    const startAnimation = () => {
        if (playingRef.current) return;
        playingRef.current = true;
        const interval = 1000 / fps;
        let last = 0;

        const tick = (now) => {
            if (!playingRef.current) return;
            if (now - last >= interval) {
                last = now;
                const canvas = canvasRef.current;
                const imgs = imagesRef.current;
                if (canvas && imgs[frameRef.current]?.complete) {
                    const ctx = canvas.getContext('2d');
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(imgs[frameRef.current], 0, 0);
                }
                const next = frameRef.current + 1;
                if (next >= imgs.length && !repeat) {
                    playingRef.current = false;
                    return;
                }
                frameRef.current = next % imgs.length;
            }
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
    };

    const stopAnimation = () => {
        cancelAnimationFrame(rafRef.current);
        playingRef.current = true;
        const interval = 1000 / fps;
        let last = 0;

        const tick = (now) => {
            if (!playingRef.current) return;
            if (now - last >= interval) {
                last = now;
                const canvas = canvasRef.current;
                const imgs = imagesRef.current;
                if (frameRef.current <= 0) {
                    playingRef.current = false;
                    frameRef.current = 0;
                    if (canvas && imgs[0]?.complete) {
                        const ctx = canvas.getContext('2d');
                        ctx.clearRect(0, 0, canvas.width, canvas.height);
                        ctx.drawImage(imgs[0], 0, 0);
                    }
                    return;
                }
                frameRef.current -= 1;
                if (canvas && imgs[frameRef.current]?.complete) {
                    const ctx = canvas.getContext('2d');
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(imgs[frameRef.current], 0, 0);
                }
            }
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
    };

    const startAnimationReverse = () => {
        cancelAnimationFrame(rafRef.current);
        const imgs = imagesRef.current;
        frameRef.current = imgs.length - 1;
        const canvas = canvasRef.current;
        if (canvas && imgs[frameRef.current]?.complete) {
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(imgs[frameRef.current], 0, 0);
        }
        onReady?.();
        stopAnimation();
    };

    useEffect(() => {
        if (startDelay == null) return;
        const id = setTimeout(startAnimationReverse, startDelay);
        return () => clearTimeout(id);
    }, [startDelay]);

    useImperativeHandle(ref, () => ({ start: startAnimation, stop: stopAnimation }));

    return (
        <canvas
            ref={canvasRef}
            className={className}
            onMouseEnter={startAnimation}
            onMouseLeave={stopAnimation}
            onClick={() => {
                if (!audioRef.current) return;
                audioRef.current.currentTime = 0;
                audioRef.current.play();
            }}
        />
    );
});

export default CanvasAnimation;
