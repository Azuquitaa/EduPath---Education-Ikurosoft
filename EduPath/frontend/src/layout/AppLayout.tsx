// src/layout/AppLayout.tsx

import { useEffect, useState } from "react";

import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { MobilePreviewModal } from "../mobile-preview/MobilePreviewModal";

import type { Role } from "../types/role";
import type { Screen } from "../types/screen";

type AppLayoutProps = {
  role: Role;
  screen: Screen;
  onNavigate: (screen: Screen) => void;
  children: React.ReactNode;
  topBarTitle: string;
  topBarSubtitle?: string;
  userInitial?: string;
};

export function AppLayout({
  role,
  screen,
  onNavigate,
  children,
  topBarTitle,
  topBarSubtitle,
  userInitial,
}: AppLayoutProps) {
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    setAnimKey((key) => key + 1);
  }, [screen]);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar role={role} screen={screen} onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden bg-[#F3F4F6]">
        <TopBar
          title={topBarTitle}
          subtitle={topBarSubtitle}
          userInitial={userInitial}
          onMobilePreview={() => setShowMobilePreview(true)}
        />

        <main
          key={animKey}
          className="flex-1 overflow-y-auto p-6 scrollbar-hide"
          style={{ animation: "screenFadeIn 0.2s ease-out" }}
        >
          {children}
        </main>
      </div>

      {showMobilePreview && (
        <MobilePreviewModal onClose={() => setShowMobilePreview(false)} />
      )}
    </div>
  );
}