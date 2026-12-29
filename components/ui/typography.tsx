import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const typographyVariants = cva("", {
  variants: {
    variant: {
      "display-lg":
        "font-heading text-[40px] leading-[46px] font-bold tracking-[-0.75px]",
      "display-lg-mobile":
        "font-heading text-[30px] leading-[36px] font-bold tracking-[-0.5px]",
      "headline-lg":
        "font-heading text-[28px] leading-[34px] font-bold tracking-[-0.4px]",
      "headline-md":
        "font-heading text-[22px] leading-[28px] font-semibold tracking-[-0.25px]",
      "title-lg":
        "font-sans text-lg leading-6 font-semibold tracking-[-0.15px]",
      "title-md":
        "font-sans text-[15px] leading-[22px] font-semibold tracking-normal",
      "body-lg":
        "font-sans text-[16px] leading-6 font-normal tracking-normal",
      "body-md":
        "font-sans text-sm leading-5 font-normal tracking-normal",
      "label-lg":
        "font-sans text-sm leading-5 font-medium tracking-normal",
      "label-md":
        "font-sans text-xs leading-4 font-medium tracking-[0.2px]",
      "label-sm":
        "font-sans text-xs leading-[14px] font-medium tracking-[0.3px]",
      "mono-sm":
        "font-mono text-xs leading-[18px] font-medium tracking-normal",
    },
    numeric: {
      true: "tabular-nums",
    },
  },
  defaultVariants: {
    variant: "body-md",
  },
})

type TypographyProps = React.ComponentPropsWithoutRef<"p"> &
  VariantProps<typeof typographyVariants> & {
    as?: React.ElementType
  }

function Typography({
  as,
  variant,
  numeric,
  className,
  ...props
}: TypographyProps) {
  const Component = as ?? "p"

  return (
    <Component
      data-slot="typography"
      className={cn(typographyVariants({ variant, numeric, className }))}
      {...props}
    />
  )
}

export { Typography, typographyVariants }
