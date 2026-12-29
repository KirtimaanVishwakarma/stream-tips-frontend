"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { Eye, EyeOff } from "lucide-react"
import { cn } from "cn"
import { Label } from "./label"

type InputProps = React.ComponentProps<typeof InputPrimitive> & {
  label?: React.ReactNode
  labelClassName?: string
}

function Input({
  className,
  type,
  id,
  label,
  labelClassName,
  ...props
}: InputProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const [passwordVisible, setPasswordVisible] = React.useState(false)
  const isPassword = type === "password"

  return (
    <div data-slot="input-field" className="w-full">
      {label ? (
        <Label
          htmlFor={inputId}
          className={cn(
            labelClassName
          )}
        >
          {label}
        </Label>
      ) : null}
      <div className="relative">
        <InputPrimitive
          id={inputId}
          type={isPassword && passwordVisible ? "text" : type}
          data-slot="input"
          className={cn(
            "h-10 w-full min-w-0 rounded-lg border border-input bg-surface-container-low px-3.5 py-2.5 text-sm transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive",
            isPassword && "pr-10",
            className
          )}
          {...props}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setPasswordVisible((visible) => !visible)}
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            aria-pressed={passwordVisible}
            className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {passwordVisible ? (
              <EyeOff aria-hidden="true" className="size-4" />
            ) : (
              <Eye aria-hidden="true" className="size-4" />
            )}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export { Input }
