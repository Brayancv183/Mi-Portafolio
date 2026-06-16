"use client";

import * as React from "react";
import { Mail } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { AnimatePresence, motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

const LINKEDIN_URL =
  "https://linkedin.com/in/brayan-chaux-villarreal-16166a416";
const GMAIL_EMAIL = "brayanchaux183@gmail.com";

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const buttonVariants = cva(
  "relative overflow-hidden cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-[#3fb950]/50 focus-visible:ring-[#3fb950]/50 focus-visible:ring-[3px]",
  {
    variants: {
      size: {
        default: "min-w-28 h-10 px-4 py-2",
        sm: "min-w-24 h-9 rounded-md gap-1.5 px-3",
        md: "min-w-28 h-10 px-4 py-2",
        lg: "min-w-32 h-11 px-8",
      },
      icon: {
        suffix: "pl-4",
        prefix: "pr-4",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const iconSizeMap = {
  sm: 16,
  md: 20,
  lg: 28,
  default: 16,
};

type ContactButtonProps = HTMLMotionProps<"button"> & {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "sm" | "md" | "lg";
  icon?: "suffix" | "prefix";
} & VariantProps<typeof buttonVariants>;

function ContactButton({
  children,
  className,
  size,
  icon,
  ...props
}: ContactButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <motion.button
      className={cn(
        "bg-white text-[#0a0a0a] hover:bg-white/90",
        buttonVariants({ size, className, icon })
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => {
        setTimeout(() => setHovered(false), 1500);
      }}
      {...props}
    >
      <AnimatePresence initial={false} mode="wait">
        {!hovered ? (
          <motion.div
            key="content"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-center gap-2"
          >
            {icon === "prefix" && (
              <svg
                width={iconSizeMap[size as keyof typeof iconSizeMap] || 16}
                height={iconSizeMap[size as keyof typeof iconSizeMap] || 16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            )}
            {children}
            {icon === "suffix" && (
              <svg
                width={iconSizeMap[size as keyof typeof iconSizeMap] || 16}
                height={iconSizeMap[size as keyof typeof iconSizeMap] || 16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
                aria-hidden="true"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="icons"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-center gap-2"
          >
            <ContactIconGroup size={size} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

const iconGroupVariants = cva("flex items-center justify-center gap-3", {
  variants: {
    size: {
      default: "text-[16px]",
      sm: "text-[16px]",
      md: "text-[20px]",
      lg: "text-[28px]",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

type ContactIconGroupProps = {
  className?: string;
  size?: "default" | "sm" | "md" | "lg";
} & VariantProps<typeof iconGroupVariants>;

function ContactIconGroup({ size = "default", className }: ContactIconGroupProps) {
  const iconSize = iconSizeMap[size as keyof typeof iconSizeMap] || 16;

  return (
    <motion.div
      className={cn(iconGroupVariants({ size }), "group", className)}
    >
      {/* LinkedIn */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0, duration: 0.5, type: "spring", bounce: 0.4 }}
        whileHover={{
          y: -8,
          transition: { duration: 0.2, ease: "easeOut" },
        }}
        className="group-hover:opacity-100 cursor-pointer py-3 rounded-lg box-border"
        onClick={(e) => {
          e.stopPropagation();
          window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
        }}
      >
        <LinkedinIcon size={iconSize} />
      </motion.div>

      {/* Gmail */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5, type: "spring", bounce: 0.4 }}
        whileHover={{
          y: -8,
          transition: { duration: 0.2, ease: "easeOut" },
        }}
        className="group-hover:opacity-100 cursor-pointer py-3 rounded-lg box-border"
        onClick={(e) => {
          e.stopPropagation();
          window.open(`mailto:${GMAIL_EMAIL}`, "_blank");
        }}
      >
        <Mail size={iconSize} />
      </motion.div>
    </motion.div>
  );
}

export { ContactButton, type ContactButtonProps };
