import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({href,children}) => {
    const pathname = usePathname();


    return (
        <div>
            <Link className={`${pathname.startsWith(href) && "bg-sky-950 py-2 px-3" }`} href={href}>{children}</Link>
        </div>
    );
};

export default NavLink;