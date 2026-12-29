"use client"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/app/(dashboard)/_components/sidebar"
import { Link } from "../../../components/ui/link"
import { usePathname } from "next/navigation"
import { NavbarItem } from "../_lib/constants";

export function NavMain({
  items,
}: { items: NavbarItem[] }) {
  const location = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton tooltip={item.title} render={<Link variant={"ghost"} href={item.url} className={`justify-start ${location === item.url ? 'bg-surface-container-highest' : 'text-input hover:text-foreground!'} hover:bg-surface-container-highest!`} />}>
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
