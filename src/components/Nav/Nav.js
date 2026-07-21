'use client'

import {useRef} from "react";
import { usePathname } from 'next/navigation';
import classNames from "classnames";

const NAV_ITEMS = [
    { name: 'Work', href: '/work' },
    { name: 'CV', href: '/cv' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
];

export default function Nav({ isOpen, closeNav }) {
    const pathname = usePathname();
    const navRef = useRef(null);

    const closeMenu = () => {
        if (closeNav) closeNav();
    }

    return (
        <nav className={classNames(
            'no-print fixed top-0 z-[100] h-full bg-app-bg shadow-app px-8 pt-12 transition-[left] duration-300',
            'md:static md:top-auto md:h-auto md:bg-transparent md:shadow-none md:p-0 md:z-auto',
            isOpen ? 'left-0' : 'left-[-100%]'
        )}>
            <h1 className="text-base mb-2 block md:hidden">Dora Do</h1>
            <p className="text-[0.9rem] mb-1 block md:hidden">[engineering / design]</p>
            <img className="icon absolute top-4 right-4 block md:hidden cursor-pointer" src={"/Close.svg"} alt="Close Menu Icon" onClick={closeMenu} />
            <ul className="list-none flex flex-col mt-8 gap-4 md:flex-row md:justify-end md:gap-8 md:mt-0" ref={navRef}>
                {NAV_ITEMS.map((item, index) => (
                    <li key={index} className="transition-colors duration-300">
                        <a
                            href={item.href}
                            className={classNames({ 'font-semibold': pathname === item.href })}
                        >
                            {item.name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
