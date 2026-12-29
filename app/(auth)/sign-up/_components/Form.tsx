import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import PrefixInput from '@/components/ui/prefixInput'
import Link from 'next/link'

const SignUpForm = () => {
    return (
        <form className="flex flex-col gap-4 w-full">
            <Input label="Full Name" type='text' id="sign-up-full-name" value="" placeholder="John Doe" />
            <PrefixInput label="Creator Handle" placeholder="john-doe" />
            <Input label="Email" type='email' id="sign-up-email" value="" placeholder="you@example.com" />
            <Input label="Password" type="password" id="sign-up-password" value="StreamTips#2026" placeholder="Enter your password" />
            <Button type="submit" size="lg">
                Create StreamTips Account
            </Button>
        </form>
    )
}

export default SignUpForm
