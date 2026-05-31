'use client'

import classNames from "classnames";

export default function Subnav({ items = [] }) {
    return <ul className="subnav">
        {
            items.map((item, i) => {
                return <li key={i}>
                    <a href={`#${item.id}`} className={classNames('text-base transition-colors duration-300', { 'font-semibold': window.location.hash === `#${item.id}`})}>{item.name}</a>
                </li>
            })
        }
    </ul>
}
