import React from "react";

export function Orb({
  style,
  className,
}: {
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={`absolute rounded-full blur-[100px] opacity-20 pointer-events-none ${className}`}
      style={style}
    />
  );
}
