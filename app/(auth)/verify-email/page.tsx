import React from 'react'
import StyledIcon from '../_components/StyledIcon'
import { MailDot } from 'lucide-react'
import { Typography } from '@/components/ui/typography'
import OtpVerifyForm from './_components/Form'
import { LabeledDivider } from '@/components/shared/labeled-divider'
import { Button } from '@/components/ui/button'
import { Link } from '@/components/ui/link'

const Page = () => {
  return (
    <>
      <header className='flex flex-col gap-1 items-center text-center'>
        <StyledIcon Icon={MailDot} />
        <Typography className="text-center" variant="headline-md">
          Verify your email
        </Typography>
        <Typography variant="body-md" className='text-muted-foreground'>
          We sent a 6-digit verification code to
        </Typography>
        <Typography variant="body-md">
          xyz@emal.com
        </Typography>
      </header>
      <OtpVerifyForm />
      <section className='flex flex-col gap-2.5 w-full'>
      <div className="w-full h-px bg-outline-variant" />
        <div className='flex w-full justify-between'>
          <Button variant="link" className="p-0">Resend Code</Button>
          <Link href="/login" variant="ghost" className='p-0 text-muted-foreground'>Back to Login</Link>
        </div>
        <Typography variant="body-md" className='text-muted-foreground text-xs text-center'>
          Didn't receive it? Check your spam or promotions folder.
        </Typography>
      </section>
    </>
  )
}

export default Page
