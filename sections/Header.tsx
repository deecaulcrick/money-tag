import React from 'react'
import { Button } from "@/components/ui/button"

function Header() {
    return (
        <div className='flex items-center justify-between bg-white border-[0.5px] border-gray-700/20 rounded-full py-2 px-4'>
            <div>
                MoneyTag
            </div>
            <div className='flex gap-2'>
                <Button variant="outline" size="lg">Login</Button>
                <Button variant="default" size='lg'>Signup</Button>
            </div>
        </div>
    )
}

export default Header