"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {
    const router = useRouter();
    const handleBtn = () => {
        const password = prompt("Enter the key: ")
        if(password=="1234"){
            router.push("/dashboard")
        }
    };

    return (
        <div className='text-center space-y-5 bg-linear-120 to-sky-100 from-sky-300 text-black p-10 rounded'>
            <h2 className='text-4xl font-bold'>Welcome to Dev-story</h2>
            <button className='px-4 py-2 bg-sky-500 text-white rounded-xl cursor-pointer hover:bg-black duration-200'
            onClick={handleBtn}
            >Share-Story</button>
        </div>
    );
};

export default Banner;