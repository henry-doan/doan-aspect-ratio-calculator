import { useState, useMemo, useEffect } from "react";
import Header from "./components/Header";
import SectionCard from "./components/SectionCard";
import SourceDimensions from "./components/SourceDimensions";
import ScaleTo from "./components/ScaleTo";
import Presets from "./components/Presets";
import type { Preset } from "./components/Presets";
import CommonSizesTable from "./components/CommonSizesTable";
import VisualPreview from "./components/VisualPreview";

const PRESETS: Preset[] = [
  { label: "16:9 — Widescreen / YouTube", w: 16, h: 9 },
  { label: "4:3 — Standard / Old TV", w: 4, h: 3 },
  { label: "1:1 — Square / Instagram", w: 1, h: 1 },
  { label: "21:9 — Ultrawide", w: 21, h: 9 },
  { label: "9:16 — Portrait / TikTok", w: 9, h: 16 },
  { label: "3:2 — DSLR Photo", w: 3, h: 2 },
  { label: "4:5 — Instagram Portrait", w: 4, h: 5 },
  { label: "2.39:1 — Cinemascope", w: 239, h: 100 },
];

const COMMON_WIDTHS = [320, 640, 800, 1024, 1280, 1366, 1440, 1920, 2560, 3840];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const getSimplifiedRatio = (w: number, h: number): string | null => {
  if (!w || !h) return null;
  const d = gcd(Math.round(w), Math.round(h));
  return `${Math.round(w) / d}:${Math.round(h) / d}`;
};

const App = () => {
  const [dark, setDark] = useState<boolean>(() => {
    const stored = localStorage.getItem("darc-dark-mode");
    if (stored !== null) return stored === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("1080");
  const [targetW, setTargetW] = useState("");
  const [targetH, setTargetH] = useState("");
  const [lock, setLock] = useState<"width" | "height">("width");

  useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("darc-dark-mode", String(dark));
  }, [dark]);

  const ratio = useMemo(() => {
    const w = parseFloat(width);
    const h = parseFloat(height);
    if (!w || !h) return null;
    return w / h;
  }, [width, height]);

  const simplified = useMemo(() => {
    const w = parseFloat(width);
    const h = parseFloat(height);
    if (!w || !h) return null;
    return getSimplifiedRatio(w, h);
  }, [width, height]);

  const scaled = useMemo(() => {
    if (!ratio) return null;
    if (lock === "width" && targetW) {
      const tw = parseFloat(targetW);
      return { w: tw, h: Math.round(tw / ratio) };
    }
    if (lock === "height" && targetH) {
      const th = parseFloat(targetH);
      return { w: Math.round(th * ratio), h: th };
    }
    return null;
  }, [ratio, targetW, targetH, lock]);

  const commonSizes = useMemo(() => {
    if (!ratio) return [];
    return COMMON_WIDTHS.map((w) => ({ w, h: Math.round(w / ratio) }));
  }, [ratio]);

  const handleApplyPreset = (p: Preset) => {
    setWidth(String(p.w * 100));
    setHeight(String(p.h * 100));
    setTargetW("");
    setTargetH("");
  };

  const handleSwap = () => {
    setWidth(height);
    setHeight(width);
    setTargetW("");
    setTargetH("");
  };

  const handleTargetWChange = (v: string) => {
    setTargetW(v);
    setLock("width");
    setTargetH("");
  };

  const handleTargetHChange = (v: string) => {
    setTargetH(v);
    setLock("height");
    setTargetW("");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 font-sans">
      <Header dark={dark} onToggleDark={() => setDark((d) => !d)} />

      <main className="max-w-4xl mx-auto p-4 flex gap-4 flex-wrap">
        {/* Left column */}
        <div className="flex-1 min-w-64 flex flex-col gap-4">
          <SectionCard title="Source Dimensions">
            <SourceDimensions
              width={width}
              height={height}
              simplified={simplified}
              ratio={ratio}
              onWidthChange={setWidth}
              onHeightChange={setHeight}
              onSwap={handleSwap}
            />
          </SectionCard>

          <SectionCard title="Scale To">
            <ScaleTo
              targetW={targetW}
              targetH={targetH}
              lock={lock}
              simplified={simplified}
              scaled={scaled}
              onTargetWChange={handleTargetWChange}
              onTargetHChange={handleTargetHChange}
            />
          </SectionCard>

          <SectionCard title="Presets">
            <Presets presets={PRESETS} onSelect={handleApplyPreset} />
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="flex-1 min-w-64 flex flex-col gap-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden">
            <CommonSizesTable sizes={commonSizes} simplified={simplified} />
          </div>

          {ratio && (
            <SectionCard title="Visual Preview">
              <VisualPreview ratio={ratio} simplified={simplified} />
            </SectionCard>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
