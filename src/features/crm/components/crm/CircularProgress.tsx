interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  startAngle?: number;
}

const CircularProgress = ({ percentage, size = 120, strokeWidth = 16, startAngle = -85 }: CircularProgressProps) => {

  const validStrokeWidth = Math.min(strokeWidth, size * 0.9);
  const radius = Math.max(1, (size - validStrokeWidth) / 2);
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const normalizedPercentage = Math.min(100, Math.max(0, percentage));

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        style={{ transform: `rotate(${startAngle}deg)` }}
      >
        {}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={validStrokeWidth}
          fill="none"
          className="text-gray-100"
        />
        {}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={validStrokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="text-dream-primary transition-all duration-300"
        />
      </svg>
      {}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[20px] font-bold text-dream-primary">
          {Math.round(normalizedPercentage)}%
        </span>
        <span className="text-xs text-gray-500">
          завершено
        </span>
      </div>
    </div>
  );
};

export default CircularProgress;
