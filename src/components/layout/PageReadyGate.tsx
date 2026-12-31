"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { SiteLoading } from "@/components/layout/SiteLoading";

const MapReadyContext = createContext<(() => void) | null>(null);

export function useMarkMapReady() {
  return useContext(MapReadyContext);
}

export function PageReadyGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [activePath, setActivePath] = useState<string | null>(null);
  const [mapReadyPath, setMapReadyPath] = useState<string | null>(null);
  const isArticleRoute =
    pathname === "/artikel" || pathname.startsWith("/artikel/");
  const requiresMap = pathname === "/";
  const ready =
    isArticleRoute ||
    (activePath === pathname && (!requiresMap || mapReadyPath === pathname));

  useEffect(() => {
    setActivePath(pathname);
    setMapReadyPath(null);
  }, [pathname]);

  const markMapReady = useCallback(() => {
    setMapReadyPath(pathname);
  }, [pathname]);

  return (
    <MapReadyContext.Provider value={markMapReady}>
      {children}
      {!ready ? (
        <div className="page-ready-overlay" aria-busy="true">
          <SiteLoading />
        </div>
      ) : null}
    </MapReadyContext.Provider>
  );
}
