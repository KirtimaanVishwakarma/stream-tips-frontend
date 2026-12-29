"use client"

import * as React from "react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { cn } from "cn"

type PrefixInputProps = React.ComponentProps<typeof InputGroupInput> & {
  label?: React.ReactNode
  labelClassName?: string
  inputGroupClassName?: string
}

export default function PrefixInput({
  label,
  labelClassName,
  inputGroupClassName,
  id,
  className,
  placeholder,
  ...props
}: PrefixInputProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId

  return (
    <div data-slot="prefix-input-field" className="w-full">
      {label ? (
        <Label htmlFor={inputId} className={cn(labelClassName)}>
          {label}
        </Label>
      ) : null}
      <InputGroup
        className={cn(
          "h-10! bg-surface-container-low! dark:bg-surface-container-low! focus-within:border-input! focus-within:ring-0!",
          inputGroupClassName
        )}
      >
        <InputGroupAddon className="p-0 px-3.5 h-full bg-surface-container-high">
          <InputGroupText>streamtips.in/</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id={inputId}
          aria-label={label ? undefined : "Website domain"}
          placeholder={placeholder||"example"}
          className={cn("pl-3!", className)}
          {...props}
        />
      </InputGroup>
    </div>
  )
}
