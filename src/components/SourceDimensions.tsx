import RatioBar from "./RatioBar";

interface SourceDimensionsProps {
  width: string;
  height: string;
  simplified: string | null;
  ratio: number | null;
  onWidthChange: (v: string) => void;
  onHeightChange: (v: string) => void;
  onSwap: () => void;
}

const inputCls = (active: boolean) =>
  `w-full border rounded px-2 py-1.5 text-sm outline-none transition-colors bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 ${
    active
      ? "border-blue-500 dark:border-blue-400 ring-1 ring-blue-500 dark:ring-blue-400"
      : "border-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-500"
  }`;

const SourceDimensions = ({
  width,
  height,
  simplified,
  ratio,
  onWidthChange,
  onHeightChange,
  onSwap,
}: SourceDimensionsProps) => (
  <div className="p-3 flex flex-col gap-3">
    <div className="flex gap-2 items-end">
      <div className="flex-1">
        <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Width (px)</label>
        <input
          type="number"
          value={width}
          onChange={(e) => onWidthChange(e.target.value)}
          placeholder="1920"
          className={inputCls(false)}
        />
      </div>
      <button
        onClick={onSwap}
        title="Swap width and height"
        className="mb-0.5 px-2.5 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
      >
        ⇄
      </button>
      <div className="flex-1">
        <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">Height (px)</label>
        <input
          type="number"
          value={height}
          onChange={(e) => onHeightChange(e.target.value)}
          placeholder="1080"
          className={inputCls(false)}
        />
      </div>
    </div>

    {simplified && (
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded p-3">
        <div className="font-bold text-xl text-blue-600 dark:text-blue-400">{simplified}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          Decimal: {ratio?.toFixed(4)}&nbsp;·&nbsp;{width}×{height}px
        </div>
        <RatioBar w={parseFloat(width)} h={parseFloat(height)} />
        <div className="flex justify-between text-xs mt-1">
          <span className="text-blue-500 dark:text-blue-400">Width</span>
          <span className="text-green-500 dark:text-green-400">Height</span>
        </div>
      </div>
    )}
  </div>
);

export default SourceDimensions;
