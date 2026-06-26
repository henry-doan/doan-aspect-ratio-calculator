interface ScaleToProps {
  targetW: string;
  targetH: string;
  lock: "width" | "height";
  simplified: string | null;
  scaled: { w: number; h: number } | null;
  onTargetWChange: (v: string) => void;
  onTargetHChange: (v: string) => void;
}

const inputCls = (active: boolean) =>
  `w-full border rounded px-2 py-1.5 text-sm outline-none transition-colors bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 ${
    active
      ? "border-blue-500 dark:border-blue-400 ring-1 ring-blue-500 dark:ring-blue-400"
      : "border-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-500"
  }`;

const ScaleTo = ({
  targetW,
  targetH,
  lock,
  simplified,
  scaled,
  onTargetWChange,
  onTargetHChange,
}: ScaleToProps) => (
  <div className="p-3 flex flex-col gap-3">
    <div className="flex gap-2">
      <div className="flex-1">
        <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Width</label>
        <input
          type="number"
          value={targetW}
          onChange={(e) => onTargetWChange(e.target.value)}
          placeholder="e.g. 1280"
          className={inputCls(lock === "width" && !!targetW)}
        />
      </div>
      <div className="flex-1">
        <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Height</label>
        <input
          type="number"
          value={targetH}
          onChange={(e) => onTargetHChange(e.target.value)}
          placeholder="e.g. 720"
          className={inputCls(lock === "height" && !!targetH)}
        />
      </div>
    </div>

    {scaled && (
      <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded p-3">
        <div className="font-bold text-lg text-green-600 dark:text-green-400">
          {scaled.w} × {scaled.h} px
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          Scaled result maintaining {simplified} ratio
        </div>
      </div>
    )}
  </div>
);

export default ScaleTo;
