import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import React from 'react'

const LoginForm = () => {
    return (
        <form className="flex flex-col gap-4 w-full">
            <Input label="Email" type='email' id="login-email" value="" placeholder="you@example.com" />
            <Input label="Password" type="password" id="login-password" value="StreamTips#2026" placeholder="Enter your password" />
            <Link href="/forgot-password" className="text-xs w-fit font-medium self-end text-foreground hover:underline">
                Forgot your password?
            </Link>
            <Button type="submit" size="lg">
                Sign In to Dashboard
            </Button>
        </form>
    )
}

export default LoginForm
