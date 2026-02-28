import * as React from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback: string;
  size?: "sm" | "md" | "lg";
}

export function Avatar({ className, src, alt, fallback, size = "md", ...props }: AvatarProps) {
  const [imageFailed, setImageFailed] = React.useState(false);

  return (
    <div
      className={cn(
        "relative flex shrink-0 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800",
        {
          "h-6 w-6 text-[10px]": size === "sm",
          "h-8 w-8 text-xs": size === "md",
          "h-10 w-10 text-sm": size === "lg",
        },
        className
      )}
      {...props}
    >
      {src && !imageFailed ? (
        <img
          src={src}
          alt={alt || "Avatar"}
          className="aspect-square h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center font-medium text-zinc-500 dark:text-zinc-400">
          {fallback}
        </span>
      )}
    </div>
  );
}
