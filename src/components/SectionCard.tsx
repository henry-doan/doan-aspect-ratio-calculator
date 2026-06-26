import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  children: ReactNode;
}

const SectionCard = ({ title, children }: SectionCardProps) => (
  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden">
    <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-3 py-1.5">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
        {title}
      </span>
    </div>
    {children}
  </div>
);

export default SectionCard;
