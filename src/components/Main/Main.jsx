'use client';

import React, { useEffect, useRef, createContext } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import Header from "@/components/Header/Header";
import Link from "next/link";
import classNames from "classnames";
import {useGSAP} from "@gsap/react";

export const MainContext = createContext();

export function Main({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
      <main className="main w-full mx-auto flex flex-col items-center">
          {children}
      </main>
  );
}
