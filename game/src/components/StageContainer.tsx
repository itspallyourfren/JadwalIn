// src/components/StageContainer.tsx - Responsive 16:9 Stage with Desktop Guard
import React, { useEffect, useState } from 'react';
import {
  evaluateViewport,
  type ViewportStatus,
} from '../engine/viewport';

interface StageContainerProps {
  children: React.ReactNode;
}

export const StageContainer: React.FC<StageContainerProps> = ({ children }) => {
  const [viewport, setViewport] = useState<ViewportStatus>(() =>
    typeof window !== 'undefined'
      ? evaluateViewport(window.innerWidth, window.innerHeight)
      : {
          mode: 'DESKTOP_READY',
          scale: 1,
          isPortrait: false,
          isTooSmall: false,
          width: 1920,
          height: 1080,
          stageWidth: 1920,
          stageHeight: 1080,
        }
  );

  useEffect(() => {
    const handleResize = () => {
      setViewport(evaluateViewport(window.innerWidth, window.innerHeight));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  if (viewport.mode === 'NEED_LANDSCAPE') {
    return (
      <div className="w-screen h-screen bg-[#1A0F0A] flex flex-col items-center justify-center p-6 text-center select-none text-[#3D2614] overflow-hidden relative">
        <div className="relative z-10 max-w-sm flex flex-col items-center bg-[#FAF6EE] border-2 border-[#D4C3A3] p-8 rounded-2xl shadow-xl">
          <div className="w-16 h-16 rounded-full bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center mb-5 text-[#B45309]">
            <svg
              className="w-8 h-8 animate-spin"
              style={{ animationDuration: '4s' }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </div>

          <span className="text-[11px] font-black tracking-widest uppercase mb-3 text-[#B45309]">
            ORIENTASI PORTRAIT TERDETEKSI
          </span>
          <h1 className="text-2xl font-black text-[#3D2614] mb-3">
            PUTAR KE MODE LANDSCAPE
          </h1>
          <p className="text-xs text-[#5C3D24] leading-relaxed mb-5">
            Jadwal-In! menggunakan format panggung 16:9 meja belajar. Silakan miringkan layar gawai Anda ke posisi horizontal atau mainkan di PC / Laptop.
          </p>
          <div className="w-full bg-[#F4EBE1] border border-[#D4C3A3] rounded-lg p-2.5 text-xs text-[#5C3D24] flex justify-between">
            <span>Resolusi Layar:</span>
            <span className="text-[#3D2614] font-bold">
              {viewport.width} × {viewport.height} px
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (viewport.mode === 'SCREEN_TOO_SMALL') {
    return (
      <div className="w-screen h-screen bg-[#1A0F0A] flex flex-col items-center justify-center p-6 text-center select-none text-[#3D2614] overflow-hidden relative">
        <div className="relative z-10 max-w-sm flex flex-col items-center bg-[#FAF6EE] border-2 border-[#D4C3A3] p-8 rounded-2xl shadow-xl">
          <div className="w-16 h-16 rounded-full bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center mb-5 text-[#5C3D24]">
            <svg
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>

          <span className="text-[11px] font-black tracking-widest uppercase mb-3 text-[#5C3D24]">
            PERINGATAN RESOLUSI
          </span>
          <h1 className="text-2xl font-black text-[#3D2614] mb-3">
            LAYAR TERLALU KECIL
          </h1>
          <p className="text-xs text-[#5C3D24] leading-relaxed mb-5">
            Jendela layar saat ini terlalu sempit untuk tata letak panggung game. Silakan perbesar jendela atau gunakan resolusi horizontal minimal.
          </p>
          <div className="w-full bg-[#F4EBE1] border border-[#D4C3A3] rounded-lg p-2.5 text-xs text-[#5C3D24] flex flex-col gap-1 text-left">
            <div className="flex justify-between">
              <span>Resolusi Saat Ini:</span>
              <span className="text-[#991B1B] font-bold">
                {viewport.width} × {viewport.height} px
              </span>
            </div>
            <div className="flex justify-between">
              <span>Batas Minimum:</span>
              <span className="text-[#3D2614] font-bold">480 × 270 px</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#1A0F0A] flex items-center justify-center select-none">
      <div
        id="game-stage"
        style={{
          width: `${viewport.stageWidth}px`,
          height: `${viewport.stageHeight}px`,
          transform: `scale(${viewport.scale}) translateZ(0)`,
          transformOrigin: 'center center',
          willChange: 'transform',
        }}
        className="relative overflow-hidden bg-[#FAF6EE] shadow-2xl select-none shrink-0 transform-gpu"
      >
        {children}
      </div>
    </div>
  );
};
