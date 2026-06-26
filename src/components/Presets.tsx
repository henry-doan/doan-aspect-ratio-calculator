export interface Preset {
  label: string;
  w: number;
  h: number;
}

interface PresetsProps {
  presets: Preset[];
  onSelect: (p: Preset) => void;
}

const Presets = ({ presets, onSelect }: PresetsProps) => (
  <div className="py-1">
    {presets.map((p) => (
      <button
        key={p.label}
        onClick={() => onSelect(p)}
        className="w-full text-left px-3 py-2 border-b border-gray-100 dark:border-gray-700 last:border-b-0 flex justify-between items-center hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
      >
        <span className="text-sm text-gray-700 dark:text-gray-300">{p.label}</span>
        <span className="text-xs font-bold text-blue-500 dark:text-blue-400 ml-2 shrink-0">
          {p.w}:{p.h}
        </span>
      </button>
    ))}
  </div>
);

export default Presets;
