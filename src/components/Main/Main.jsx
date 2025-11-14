'use client';

import React, { useEffect, useRef, createContext } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import styles from "@/app/page.module.css";
import gsap from 'gsap';
import Header from "@/components/Header/Header";
import Link from "next/link";
import classNames from "classnames";
import {useGSAP} from "@gsap/react";

export const MainContext = createContext();

export function Main({ children }) {
  const pathname = usePathname();
  const router = useRouter();

    useGSAP(() => {
        const timeline = gsap.timeline();
        const homeLinkEl = document.querySelector('.home-link');
        if (homeLinkEl) {
            const tl = gsap.timeline({});
            tl.to(homeLinkEl, {
                opacity: 1,
                duration: 0.35,
            });
            // tl.to(homeLinkEl, {
            //     y: -5,
            //     duration: 1,
            //     ease: "power4.out",
            //     repeat: -1,
            //     yoyo: true,
            // });
        }

        timeline.fromTo('.cloud1', {
            x: 10,
            opacity:0,
        }, {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: 'power1.inOut',
        });
        timeline.fromTo('.cloud2', {
            x: -10,
            opacity:0,
        }, {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: 'power1.inOut',
        }, '<');

        timeline.to('.cloud1', {
            x: 100,
            duration: 20,
            ease: 'linear',
            repeat: -1,
            yoyo: true,
        });
        timeline.to('.cloud2', {
            x: -100,
            duration: 20,
            ease: 'linear',
            repeat: -1,
            yoyo: true,
        }, '<');
    }, []);

  return (
      <main className={classNames('main', styles.main)}>
          <Header/>
          <div className="cloud1"></div>
          <div className="cloud2"></div>
          {children}
          <Link href={"/"} className={classNames('home-link', { hidden: pathname === '/'})}>
              <img src={"/doradocodes_logo_v2.png"} alt="Dora Do Logo"/>
          </Link>
      </main>
  );
}
