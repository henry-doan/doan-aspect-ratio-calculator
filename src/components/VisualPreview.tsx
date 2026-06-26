interface VisualPreviewProps {
  ratio: number;
  simplified: string | null;
}

const VisualPreview = ({ ratio, simplified }: VisualPreviewProps) => {
  const maxW = 240;
  const maxH = 180;
  let pw: number, ph: number;

  if (ratio >= 1) {
    pw = maxW;
    ph = Math.round(maxW / ratio);
  } else {
    ph = maxH;
    pw = Math.round(maxH * ratio);
  }

  if (ph > maxH) {
    ph = maxH;
    pw = Math.round(maxH * ratio);
  }

  return (
    <div className="p-4 flex items-center justify-center">
      <div
        className="flex items-center justify-center rounded text-white font-bold text-sm shadow-md bg-gradient-to-br from-blue-500 to-cyan-400 dark:from-blue-600 dark:to-cyan-500"
        style={{ width: pw, height: ph }}
      >
        {simplified}
      </div>
    </div>
  );
};

export default VisualPreview;
