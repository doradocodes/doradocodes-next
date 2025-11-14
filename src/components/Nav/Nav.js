'use client'

import {useRef} from "react";
import styles from './Nav.module.css';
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
        <nav className={classNames(styles.nav, 'no-print', {[styles.navOpen]: isOpen} )}>
            <h1 className={styles.title}>Dora Do</h1>
            <p className={styles.subtitle}>[engineering / design]</p>
            <img className={classNames("icon", styles.closeButton)} src={"/Close.svg"} alt="Close Menu Icon" onClick={closeMenu} />
            <ul className={styles.navItemList} ref={navRef}>
                {NAV_ITEMS.map((item, index) => (
                    <li key={index} className={styles.navItem}>
                        <a
                            href={item.href}
                            className={classNames(styles.navItemLink, {
                                [styles.activeNavItem]: pathname === item.href,
                            })}
                        >
                            {item.name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
