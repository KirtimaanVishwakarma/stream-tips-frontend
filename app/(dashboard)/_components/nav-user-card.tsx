import React from 'react'

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { findNameInitials } from '@/lib/utils';

const NavUserCard = ({ user }: { user: { name: string; email: string; avatar: string } }) => {
    return (
        <>
            <Avatar className="size-8 rounded-lg grayscale">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">{findNameInitials(user.name)}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs text-foreground/70">
                    {user.email}
                </span>
            </div>
        </>
    )
}

export default NavUserCard
