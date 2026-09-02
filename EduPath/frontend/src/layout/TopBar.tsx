// src/layout/TopBar.tsx

import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Smartphone,
} from "lucide-react";

import { VIOLET, ORANGE, CHARCOAL } from "../constants/colors";
import { NOTIFICATIONS } from "../constants/notifications";

type TopBarProps = {
  title: string;
  subtitle?: string;
  userInitial?: string;
  onMobilePreview: () => void;
};

export function TopBar({
  title,
  subtitle,
  userInitial = "S",
  onMobilePreview,
}: TopBarProps) {
  const [showNotif, setShowNotif] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(event: MouseEvent) {
      if (
        notifRef.current &&
        !notifRef.current.contains(event.target as Node)
      ) {
        setShowNotif(false);
      }
    }

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  return (
    <div className="flex items-center justify-between px-6 py-3.5 bg-white border-b border-black/5 shrink-0 relative z-20">
        <div>
        <h1 className="text-base font-semibold" style={{ color: CHARCOAL }}>{title}</h1>
        {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
        {/* Mobile preview */}
        <button
            onClick={onMobilePreview}
            title="Previsualización mobile"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-gray-200 text-gray-500 hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50 transition-all"
        >
            <Smartphone size={14} />
            <span className="hidden sm:inline">Mobile</span>
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
            <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
            >
            <Bell size={19} />
            <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border-2 border-white"
                style={{ backgroundColor: ORANGE }}
            />
            </button>
            {showNotif && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-black/5 overflow-hidden z-50">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-semibold" style={{ color: CHARCOAL }}>Notificaciones</p>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${VIOLET}15`, color: VIOLET }}>3 nuevas</span>
                </div>
                <div className="max-h-64 overflow-y-auto scrollbar-hide">
                {NOTIFICATIONS.map((n, i) => (
                    <div
                    key={i}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 cursor-pointer ${n.unread ? "bg-violet-50/30" : ""}`}
                    >
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: n.unread ? n.dot : "#E5E7EB" }} />
                    <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-700 leading-relaxed">{n.text}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                    </div>
                    </div>
                ))}
                </div>
                <div className="px-4 py-2.5 border-t border-gray-100">
                <button className="text-xs font-semibold w-full text-center" style={{ color: VIOLET }}>Ver todas</button>
                </div>
            </div>
            )}
        </div>

        {/* Avatar */}
        <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: `linear-gradient(135deg, ${VIOLET}, #A78BFA)` }}
        >
            {userInitial}
        </div>
        </div>
    </div>
  );
}