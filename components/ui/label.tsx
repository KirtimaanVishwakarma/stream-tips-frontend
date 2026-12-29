"use client"

import * as React from "react"
import { cn } from "cn"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "mb-1 block font-sans text-sm leading-5 font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Label }
