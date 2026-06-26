interface RatioBarProps {
  w: number;
  h: number;
}

const RatioBar = ({ w, h }: RatioBarProps) => {
  const total = w + h;
  const wPct = (w / total) * 100;

  return (
    <div className="flex h-2 rounded overflow-hidden mt-2">
      <div className="bg-blue-500 dark:bg-blue-400" style={{ width: `${wPct}%` }} />
      <div className="flex-1 bg-green-500 dark:bg-green-400" />
    </div>
  );
};

export default RatioBar;
