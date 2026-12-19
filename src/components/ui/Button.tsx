import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "outline" | "dark";
  className?: string;
  showArrow?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className,
  showArrow = true,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-gold text-dark hover:bg-[#d9ba89]",

    outline:
      "border border-white/60 text-white hover:bg-white hover:text-dark",

    dark:
      "bg-forest text-ivory hover:bg-dark",
  };

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center",
        "gap-4 px-7 py-4",
        "text-[11px] font-semibold uppercase tracking-[0.15em]",
        "transition-all duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-4",
        variants[variant],
        className
      )}
    >
      {children}

      {showArrow && (
        <ArrowUpRight
          size={16}
          strokeWidth={1.5}
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}