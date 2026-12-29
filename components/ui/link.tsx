import * as React from "react"
import NextLink from "next/link"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { buttonVariants } from "@/components/ui/button"

type LinkProps = React.ComponentPropsWithoutRef<typeof NextLink> &
  VariantProps<typeof buttonVariants> & {
    icon?: React.ReactNode
  }

function Link({
  className,
  variant = "default",
  size = "default",
  icon,
  children,
  ...props
}: LinkProps) {
  return (
    <NextLink
      data-slot="link"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {icon ? (
        <span data-icon="inline-start" className="inline-flex shrink-0">
          {icon}
        </span>
      ) : null}
      {children}
    </NextLink>
  )
}

export { Link }
