// src/components/ModalBackdrop.tsx - Reusable High-Performance Solid Dimming & Radial Vignette Backdrop
import React from 'react';
import { motion } from 'framer-motion';

export interface ModalBackdropProps {
  children: React.ReactNode;
  onClose?: () => void;
  zIndex?: string; // default 'z-[100]'
  className?: string;
}

export const ModalBackdrop: React.FC<ModalBackdropProps> = ({
  children,
  onClose,
  zIndex = 'z-[100]',
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`fixed inset-0 ${zIndex} flex items-center justify-center p-6 select-none pointer-events-auto ${className}`}
      style={{
        // Zero CSS blur filter: performa 60 FPS stabil & anti-mirrored GPU glitch di dalam transform: scale()
        background: 'radial-gradient(circle at 50% 50%, rgba(6, 22, 56, 0.82) 0%, rgba(2, 8, 22, 0.95) 100%)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      {children}
    </motion.div>
  );
};
