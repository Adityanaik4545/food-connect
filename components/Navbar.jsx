import React from 'react'
import { Button } from './ui/button'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className='px-6 py-4 border-b'>
            <div className='flex justify-between max-w-6xl mx-auto'>
                <div className='font-semibold text-xl'>
                    <Link href="/">
                    foodConnect
                    </Link>
                </div>
                <div className='flex gap-x-3 items-center'>
                    <Button variant="ghost">Login</Button>
                    <Button>Sign up</Button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
