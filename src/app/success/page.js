"use client";
import React from 'react'
import { useSearchParams } from 'next/navigation';

const Success = () => {
    const searchParams = useSearchParams();
    const name = searchParams.get('name');
    const email = searchParams.get('email');

    return (
        <main className="h-screen flex items-center justify-center">
            <div className="h-2/5 bg-white rounded-lg w-2/3 p-16 text-gray-700">
                <h1 className='text-3xl pb-4 lato-italic'>
                    Thanks for the Email{ name ? `, ${name}` : '' }!
                </h1>
                <p className='text-lg text-gray-500'>
                    { email 
                        ? `We have sent you an Email over at ${email}. We will get back to you as soon as we can!`
                        : "We have received your submission. We'll get back to you as soon as we can!"
                    }
                </p>
            </div>
        </main>
    )
}

export default Success;