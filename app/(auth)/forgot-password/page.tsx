import { Typography } from '@/components/ui/typography'
import { ArrowLeft, RotateCcwKey } from 'lucide-react'
import ForgetPasswordForm from './_components/Form'
import { Link } from '@/components/ui/link'
import StyledIcon from '../_components/StyledIcon'

const Page = () => {
    return (
        <>
            <header className='flex flex-col gap-1 items-center text-center'>
                <StyledIcon Icon={RotateCcwKey} />
                <Typography className="text-center" variant="headline-md">
                    Reset your password
                </Typography>
                <Typography variant="body-md" className='text-muted-foreground'>
                    Enter your email address and we will send you a link to reset your password.
                </Typography>
            </header>
            <ForgetPasswordForm />
            <Link href="/login" icon={<ArrowLeft />} size="lg" variant="ghost" className="w-full">
                Back to Login
            </Link>
        </>
    )
}

export default Page
