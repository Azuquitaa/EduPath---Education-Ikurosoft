// src/mobile-preview/PhoneFrame.tsx

import type { ReactNode } from "react";

type PhoneFrameProps = {
  label: string;
  children: ReactNode;
};

export function PhoneFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{label}</p>
      <div className="relative" style={{ width: 260 }}>
        {/* Outer shell */}
        <div className="rounded-[2.8rem] border-[6px] border-gray-800 bg-gray-800 shadow-2xl overflow-hidden" style={{ height: 530 }}>
          {/* Dynamic island */}
          <div className="flex justify-center pt-2 pb-1">
            <div className="w-16 h-3.5 bg-gray-800 rounded-full" />
          </div>
          {/* Screen */}
          <div className="overflow-y-auto scrollbar-hide bg-[#F3F4F6]" style={{ height: 480 }}>
            {children}
          </div>
        </div>
        {/* Home indicator */}
        <div className="flex justify-center mt-2">
          <div className="w-20 h-1 bg-gray-600 rounded-full" />
        </div>
      </div>
    </div>
  );
}
