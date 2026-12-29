import Otp from '@/components/shared/otp'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'

const OtpVerifyForm = () => {
  return (
    <form className="flex flex-col gap-4 w-full">
      <Otp />
      <Button type="submit" size="lg">
        Verfy & Continue
      </Button>
    </form>
  )
}

export default OtpVerifyForm
