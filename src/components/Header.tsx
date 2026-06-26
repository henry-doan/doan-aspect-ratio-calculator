interface HeaderProps {
  dark: boolean;
  onToggleDark: () => void;
}

const Header = ({ dark, onToggleDark }: HeaderProps) => (
  <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="w-7 h-7 rounded bg-blue-500 dark:bg-blue-400 flex items-center justify-center text-white text-xs font-bold select-none">
        AR
      </div>
      <div>
        <span className="font-bold text-gray-900 dark:text-white text-sm tracking-tight">
          Doan Aspect Ratio Calculator
        </span>
        <span className="ml-2 text-xs text-gray-400 dark:text-gray-500 hidden sm:inline">
          by Freezing Point LLC
        </span>
      </div>
    </div>
    <button
      onClick={onToggleDark}
      className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? "☀️" : "🌙"}
    </button>
  </header>
);

export default Header;
