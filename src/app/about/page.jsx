import React from 'react';
import Title from '../../components/Title';
import Link from 'next/link';

const About = () => {
    return (
        <div>
            <Title>Welcome to About</Title>
            <nav className=''>
                <Link href={"/about/contact"}>Contact</Link>
                <Link href={"/about/teams"}>Teams</Link>
            </nav>
        </div>
    );
};

export default About;