// "use client"
import React from "react"
// import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/app/(dashboard)/_components/nav-main"
import { NavSecondary } from "@/app/(dashboard)/_components/nav-secondary"
import { NavUser } from "@/app/(dashboard)/_components/nav-user"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
} from "../../_components/sidebar"
import Image from "next/image"
import Logo from "@/public/bolt_streamtips.svg"
import { Link } from "@/components/ui/link"
import { primaryNavbar, secondaryNavbar, user } from "../../_lib/constants"

export default function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="offcanvas" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <Link href={"/"} className="p-0" variant={"link"}>
                            <Image src={Logo} alt="Logo" className="h-12 w-fit" />
                        </Link>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={primaryNavbar} />
                {/* <NavDocuments items={data.documents} /> */}
                <NavSecondary items={secondaryNavbar} className="mt-auto" />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={user} />
            </SidebarFooter>
        </Sidebar>
    )
}
