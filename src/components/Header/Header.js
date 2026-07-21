
import Nav from "@/components/Nav/Nav";
import React, {useState} from "react";

export default function Header() {
    const [navOpen, setNavOpen] = useState(false);

    const onMenuClick = () => {
        setNavOpen(!navOpen);
    }

    const onClick = () => {
        window.location.href = '/';
    }

    return <header className="grid grid-cols-1 md:grid-cols-2 items-center gap-3 px-4 md:px-12 py-4 mx-4 md:mx-8 my-4 md:my-8 bg-app-bg text-font-dark rounded-[5rem] w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] md:max-w-content shadow-app print:mb-0">
        <div className="flex items-center gap-3">
            <img className="icon block md:hidden cursor-pointer" src={"/menu.svg"} alt="Menu Icon" onClick={onMenuClick}/>
            <h1 className="whitespace-nowrap text-[90%] md:text-base font-normal select-none cursor-pointer" onClick={onClick}><b>Dora Do</b> <span> [engineering / design]</span></h1>
            <p className="display-print">doradocodes@gmail.com</p>
        </div>
        <Nav
            isOpen={navOpen}
            closeNav={() => setNavOpen(false)}
        />
    </header>
}
