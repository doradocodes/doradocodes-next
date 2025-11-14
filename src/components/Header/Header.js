
import styles from './Header.module.css';
import classNames from "classnames";
import Nav from "@/components/Nav/Nav";
import React, {useState} from "react";
import Link from "next/link";

export default function Header() {
    const [navOpen, setNavOpen] = useState(false);

    const onMenuClick = () => {
        setNavOpen(!navOpen);
    }

    const onClick = () => {
        window.location.href = '/';
    }

    return <header className={styles.header}>
        <div className={styles.info}>
            <img className={classNames("icon", styles.menuButton)} src={"/menu.svg"} alt="Menu Icon" onClick={onMenuClick}/>
            <h1 className={styles.title} onClick={onClick}><b>Dora Do</b> <span className={styles.subtitle}> [engineering / design]</span></h1>
            <p className={classNames('display-print')}>doradocodes@gmail.com</p>
        </div>
        <Nav
            isOpen={navOpen}
            closeNav={() => setNavOpen(false)}
        />
    </header>
}
