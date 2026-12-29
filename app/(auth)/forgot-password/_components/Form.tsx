import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'

const ForgetPasswordForm = () => {
  return (
        <form className="flex flex-col gap-4 w-full">
            <Input label="Email Address" type='email' id="login-email" value="" placeholder="you@example.com" />
            <Button type="submit" size="lg">
                Send Reset Link
            </Button>
        </form>
  )
}

export default ForgetPasswordForm
