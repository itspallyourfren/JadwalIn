import React, { memo } from 'react';

export interface CrystalBackdropProps {
  src?: string;
  srcClassName?: string;
  mousePosition?: { x: number; y: number };
  children?: React.ReactNode;
}

function NotebookBackdropComponent({
  src,
  srcClassName = '',
  children,
}: CrystalBackdropProps) {
  return (
    <div className="absolute inset-0 -z-0 pointer-events-none overflow-hidden select-none bg-[var(--color-coffee-dark)]">
      {/* Lapisan 1: Art Latar Gambar Asli */}
      {src && (
        <img
          src={src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover ${srcClassName}`}
          loading="eager"
        />
      )}

      {/* Lapisan 2: Flat Warm Earth Scrim (Memberikan kejelasan dan keterbacaan teks tanpa blur) */}
      <div className="absolute inset-0 bg-[var(--color-coffee-dark)]/35 pointer-events-none" />

      {/* Optional custom children */}
      {children}
    </div>
  );
}

export const CrystalBackdrop = memo(NotebookBackdropComponent);
export const NotebookBackdrop = CrystalBackdrop;
