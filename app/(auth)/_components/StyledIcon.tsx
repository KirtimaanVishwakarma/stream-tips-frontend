import type { LucideIcon } from 'lucide-react'

const StyledIcon = ({ Icon }: { Icon: LucideIcon }) => {
    return (
        <div className='rounded-full bg-accent mb-2 flex justify-center items-center w-12 aspect-square'>
            <Icon />
        </div>
    )
}

export default StyledIcon
