const ProgressBar = ({ count, maxCount, isDark }) => {
  const percentage = (count / maxCount) * 100;

  return (
    <div
      className={`mt-6 rounded-full h-3 overflow-hidden transition-colors duration-300 ${
        isDark ? "bg-gray-700" : "bg-gray-200"
      }`}
    >
      <div
        className={`h-full transition-all duration-500 ${
          count === maxCount ? "bg-red-500" : "bg-indigo-500"
        }`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default ProgressBar;
