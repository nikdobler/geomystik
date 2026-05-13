'use client';

import { useEffect, useRef, useState } from 'react';

interface GeoGebraEmbedProps {
  materialId?: string;
  appName?: '3d' | 'graphing' | 'geometry' | 'classic';
  width?: number;
  height?: number;
  showToolBar?: boolean;
  showAlgebraInput?: boolean;
  showMenuBar?: boolean;
  enableShiftDragZoom?: boolean;
  commands?: string[];
  onReady?: (api: GeoGebraAPI) => void;
  className?: string;
}

export interface GeoGebraAPI {
  evalCommand: (cmd: string) => void;
  getValue: (objName: string) => number;
  getValueString: (objName: string) => string;
  setCoordSystem: (xmin: number, xmax: number, ymin: number, ymax: number) => void;
  registerObjectUpdateListener: (objName: string, callback: () => void) => void;
  getXML: () => string;
  setXML: (xml: string) => void;
  reset: () => void;
}

declare global {
  interface Window {
    GGBApplet?: new (params: Record<string, unknown>, version: string) => {
      inject: (containerId: string) => void;
    };
  }
}

export default function GeoGebraEmbed({
  materialId,
  appName = '3d',
  width,
  height,
  showToolBar = false,
  showAlgebraInput = false,
  showMenuBar = false,
  enableShiftDragZoom = true,
  commands,
  onReady,
  className = '',
}: GeoGebraEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const instanceId = useRef(`ggb_${Math.random().toString(36).slice(2, 9)}`);

  useEffect(() => {
    // Load GeoGebra script if not already loaded
    if (document.getElementById('geogebra-script')) {
      initApplet();
      return;
    }

    const script = document.createElement('script');
    script.id = 'geogebra-script';
    script.src = 'https://www.geogebra.org/apps/deployggb.js';
    script.async = true;
    script.onload = () => initApplet();
    script.onerror = () => setError(true);
    document.head.appendChild(script);

    function initApplet() {
      if (!window.GGBApplet || !containerRef.current) return;

      const params: Record<string, unknown> = {
        appName,
        width: width ?? containerRef.current.clientWidth,
        height: height ?? Math.min(containerRef.current.clientWidth * 0.75, 500),
        showToolBar,
        showAlgebraInput,
        showMenuBar,
        enableShiftDragZoom,
        language: 'de',
        allowStyleBar: false,
        preventFocus: true,
        useBrowserForJS: true,
        appletOnLoad: (api: GeoGebraAPI) => {
          setLoaded(true);
          // Execute initial commands
          if (commands) {
            commands.forEach((cmd) => api.evalCommand(cmd));
          }
          onReady?.(api);
        },
      };

      if (materialId) {
        params.material_id = materialId;
      }

      try {
        const applet = new window.GGBApplet(params, '5.0');
        applet.inject(instanceId.current);
      } catch {
        setError(true);
      }
    }

    return () => {
      // Cleanup: GeoGebra doesn't have a clean destroy method,
      // but removing the container handles it
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [materialId, appName]);

  if (error) {
    return (
      <div className={`bg-nebel rounded-xl flex items-center justify-center p-8 ${className}`}>
        <div className="text-center text-felsengrau">
          <p className="font-medium">GeoGebra konnte nicht geladen werden</p>
          <p className="text-sm mt-1">Prüfe deine Internetverbindung und lade die Seite neu.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-nebel rounded-xl flex items-center justify-center z-10">
          <div className="flex items-center gap-2 text-felsengrau">
            <div className="w-4 h-4 border-2 border-felsengrau/30 border-t-felsengrau rounded-full animate-spin" />
            <span className="text-sm">GeoGebra wird geladen...</span>
          </div>
        </div>
      )}
      <div
        ref={containerRef}
        id={instanceId.current}
        className="w-full rounded-xl overflow-hidden bg-white"
        style={{ minHeight: height ?? 400 }}
      />
    </div>
  );
}
