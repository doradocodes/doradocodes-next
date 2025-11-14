'use client'

import React, {useEffect, useRef, useState} from "react";
import gsap from "gsap";
import {useGSAP} from '@gsap/react';
import {TextPlugin} from "gsap/TextPlugin";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(TextPlugin);

const DESCRIPTION_TEXT = [
    "Welcome! ",
    "I'm Dora, an engineer, designer, and educator based in NYC. ",
    "I create a wide variety of immersive, intentional [things] with technology. ",
    'Click "Work" in the menu to see my projects, or press [Enter].',
];

export default function Home() {
    const [hasPlayed, setHasPlayed] = useState(false);
    const decorationEl = useRef(null);
    const audioEl = useRef(null);
    const tooltipEl = useRef(null);
    let tl;

    useGSAP(() => {
        tl = gsap.timeline({
            onComplete: () => {
                if (audioEl.current) {
                    audioEl.current.pause();
                }
            }
        });
        tl.to('.decoration', {
            delay: 1,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
        });
        tl.to('.description', {
            opacity: 1,
            duration: 1,
            ease: "power4.out",
        });
    }, []);

    const onDecoClick = () => {
        if (hasPlayed) return;
        if (!audioEl.current.isPlaying) {
            audioEl.current.play();
        }
        tooltipEl.current.style.display = 'none';

        DESCRIPTION_TEXT.forEach((text, index) => {
            tl.to(`.description-text:nth-child(${index + 1})`, {
                text: text,
                duration: text.length * 0.05,
                ease: "none",
                delay: 0.25,
            });
        });
        decorationEl.current.classList.add('animate');
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                window.location.href = '/work';
            }
        }, {once: true});
        setHasPlayed(true);
    }

    return [
        <div className="decoration" ref={decorationEl} onClick={onDecoClick}></div>,
        <p className="description" onClick={onDecoClick}>
            <audio style={{ display: 'none' }} ref={audioEl} src="/audio/Keyboard.m4a" className="keyboard-sound" preload="auto"></audio>
            <span className="text">
                <span className="caret">{'> '}</span>
                <span>
                    {
                        DESCRIPTION_TEXT.map((text, index) => (
                            <span key={index} className="description-text"></span>
                        ))
                    }
                </span>
                <span className="cursor">|</span>
            </span>

            <span className="placeholder">
                {DESCRIPTION_TEXT.map((text, index) => (<span>{text}</span>))}
            </span>
            <div className="tooltip" ref={tooltipEl}>
                <span className="tooltip-text">Click here</span>
            </div>
        </p>
    ]
}
