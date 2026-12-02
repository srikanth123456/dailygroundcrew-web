"use client";
import { useState } from "react";
import NextImage, { ImageProps } from "next/image";
import { cn } from "@/lib/utils";

export default function AppImage({ className, priority, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(!!priority);
  return (
    <div className="relative w-full h-full">
      {!priority && (
        <div
          className={cn(
            "absolute inset-0 bg-gray-200 transition-opacity duration-300",
            loaded ? "opacity-0 pointer-events-none" : "opacity-100 animate-pulse"
          )}
          aria-hidden
        />
      )}
      <NextImage
        {...props}
        priority={priority}
        className={cn(
          !priority && "transition-opacity duration-500",
          !priority && (loaded ? "opacity-100" : "opacity-0"),
          className
        )}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
