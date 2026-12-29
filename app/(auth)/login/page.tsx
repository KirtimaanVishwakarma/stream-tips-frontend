import { LabeledDivider } from '@/components/shared/labeled-divider'
import { Button } from '@/components/ui/button'
import { Typography } from '@/components/ui/typography'
import LoginForm from './_components/form'
import Link from 'next/link'

const Login = () => {
  return (
    <>
      <header className='flex flex-col gap-1 text-center'>
        <Typography className="text-center" variant="headline-md">
          Welcome back
        </Typography>
        <Typography variant="body-md" className='text-muted-foreground'>
          Sign in to manage your tips and OBS overlays
        </Typography>
      </header>
      <section className='w-full grid grid-cols-3 gap-2.5'>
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
      <LoginForm />
      <Typography variant="body-md" className='text-muted-foreground text-xs'>
        New to StreamTips? <Link href="/sign-up" className='text-primary text-xs underline-offset-4 transition-all hover:underline'>Create an account</Link>
      </Typography>
    </>
  )
}

export default Login
