import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

/**
 * Varian tombol Sekar (v1).
 *
 * Tombol berwarna solid (primary ungu, secondary kuning) dengan border ink
 * 2px dan shadow pop keras. Saat hover, tombol bergeser ke kiri-atas
 * sehingga shadow hitamnya terlihat membesar; saat ditekan kembali rata.
 */
export const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 rounded-md border-[3px] border-border-strong font-display text-sm font-semibold leading-none shadow-pop-md transition-[transform,box-shadow,background-color,border-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-lg active:translate-x-0 active:translate-y-0 active:shadow-pop-sm focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-accent text-[color:var(--k-color-accent-text)]",
        secondary: "bg-gold text-[color:var(--k-color-text)]",
        outline: "bg-surface text-content",
        ghost:
          "border-transparent bg-transparent text-content shadow-none hover:translate-x-0 hover:translate-y-0 hover:bg-surface-alt hover:shadow-none active:shadow-none",
        danger: "bg-danger text-white",
      },
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-10 px-3",
        lg: "h-12 px-4 text-lg",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

/** Tombol Sekar — warna solid, border ink, shadow membesar saat hover. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
