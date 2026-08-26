import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-[13.5px] tracking-wide transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-bone text-ink hover:bg-gold hover:text-ink-deep",
        dark: "bg-ink text-bone hover:bg-forest-2",
        quiet:
          "bg-transparent text-ink-soft border-b border-ink/20 hover:text-ink hover:border-ink pb-[2px] px-0",
      },
      size: {
        default: "px-7 py-4 rounded-[1px]",
        sm: "px-5 py-3 rounded-[1px] text-[12.5px]",
        quiet: "px-0 py-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

// Lightweight asChild support (avoids adding @radix-ui/react-slot as a
// dependency): when asChild is true, clone the single child element and
// merge in the button's classes instead of rendering a native <button>.
// This lets <Button asChild><a href="...">...</a></Button> render as a
// real anchor tag with the button's visual styling.
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(
        children as React.ReactElement<{ className?: string }>,
        {
          className: cn(classes, (children as React.ReactElement<{ className?: string }>).props.className),
        }
      );
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
