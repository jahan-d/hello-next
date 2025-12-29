import Link from 'next/link';
import React from 'react';

const NotFound404 = () => {
    return (
        <div className=' flex flex-col justify-between items-center'>
            <h2>404 Requested Page Not Found</h2>
            <Link href={"/"} className='underline hover:bg-sky-900 '>Go to Home</Link>
        </div>
    );
};

export default NotFound404;