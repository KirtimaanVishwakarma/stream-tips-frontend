import { LabeledDivider } from '@/components/shared/labeled-divider'
import { Button } from '@/components/ui/button'
import { Typography } from '@/components/ui/typography'
import { rupeeSymbol } from '@/lib/constants'
import React from 'react'
import SignUpForm from './_components/Form'
import { Link } from '@/components/ui/link'

const Page = () => {
  return (
    <>
     <header className='flex flex-col gap-1 text-center'>
        <Typography className="text-center" variant="headline-md">
          Create your creator account
        </Typography>
        <Typography variant="body-md" className='text-muted-foreground'>
          Start receiving live {rupeeSymbol} tips under 3 minutes
        </Typography>
      </header>
      <section className='grid w-full grid-cols-3 gap-2.5'>
        <Button variant={"outline"}>
          Google
        </Button>
        <Button variant={"outline"}>
          GitHub
        </Button>
        <Button variant={"outline"}>
          Twitter
        </Button>
      </section>
      <LabeledDivider label='or with email' />
      <SignUpForm />
      <Typography variant="body-md" className='text-muted-foreground text-xs'>
        Already have an account? <Link href="/login" variant="ghost" className='p-0 text-primary text-xs underline-offset-4 transition-all hover:underline'>Sign in</Link>
      </Typography>
    </>
  )
}

export default Page
