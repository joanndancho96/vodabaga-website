import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  "group/cta inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-[oklch(0.42_0.085_35)] hover:shadow-[0_18px_40px_-18px_color-mix(in_oklab,var(--heading)_55%,transparent)] hover:ring-1 hover:ring-accent/60",
        outline:
          "border border-primary/30 text-primary hover:border-accent hover:bg-primary hover:text-primary-foreground",
        ghost:
          "border border-background/40 text-background backdrop-blur-sm hover:border-accent hover:bg-background/10 hover:text-background",
      },
      size: {
        md: "px-7 py-3 text-sm",
        lg: "px-9 py-4 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonBaseProps = VariantProps<typeof buttonStyles> & { className?: string };

export function CtaButton({
  href,
  children,
  variant,
  size,
  className,
  ...props
}: ButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={cn(buttonStyles({ variant, size }), className)} {...props}>
      {children}
    </a>
  );
}
