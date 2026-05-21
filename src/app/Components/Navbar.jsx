import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div className='flex justify-center gap-3'>
            <Link href='/'>Home</Link>
            <Link href='/users'>Users</Link>
        </div>
    );
};

export default Navbar;