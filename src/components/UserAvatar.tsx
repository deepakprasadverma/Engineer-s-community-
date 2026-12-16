import React from "react";
import { BrandLogo } from "./BrandLogo";

interface UserAvatarProps {
  name: string;
  avatarText: string;
  avatarBg: string;
  isBrand?: boolean;
  size?: "sm" | "md" | "lg";
  ringClass?: string;
}

export function UserAvatar({
  name,
  avatarText,
  avatarBg,
  isBrand = false,
  size = "md",
  ringClass = "",
}: UserAvatarProps) {
  const sizeMap = {
    sm: "h-9 w-9 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-16 w-16 text-lg",
  };

  if (isBrand) {
    const px = size === "lg" ? 64 : size === "md" ? 44 : 36;
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full bg-surface ${ringClass}`}
      >
        <BrandLogo size={px} />
      </div>
    );
  }

  return (
    <div
      aria-label={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarBg} font-display font-bold text-white select-none ${sizeMap[size]} ${ringClass}`}
    >
      {avatarText}
    </div>
  );
}
