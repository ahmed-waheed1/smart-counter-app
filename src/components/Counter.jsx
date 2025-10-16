import { Plus, Minus, RotateCcw } from "lucide-react";

const Counter = ({
  count,
  maxCount,
  onIncrement,
  onDecrement,
  onReset,
  isDark,
  isAtMax,
  isAtMin,
}) => {
  return (
    <div>
      {/* Counter Display */}
      <div
        className={`text-center mb-8 p-8 rounded-2xl transition-colors duration-300 ${
          isDark ? "bg-gray-700" : "bg-gradient-to-br from-indigo-50 to-blue-50"
        }`}
      >
        <div
          className={`text-7xl font-bold transition-all duration-300 ${
            isAtMax
              ? "text-red-500 scale-110"
              : isDark
              ? "text-indigo-400"
              : "text-indigo-600"
          }`}
        >
          {count}
        </div>
        {isAtMax && (
          <p className="text-red-500 font-semibold mt-4 animate-pulse">
            Maximum limit reached!
          </p>
        )}
        <p
          className={`text-sm mt-2 transition-colors duration-300 ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Max: {maxCount}
        </p>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={onDecrement}
          disabled={isAtMin}
          className={`flex-1 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
            isAtMin
              ? isDark
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
              : isDark
              ? "bg-red-600 text-white hover:bg-red-700 hover:scale-105 active:scale-95"
              : "bg-red-500 text-white hover:bg-red-600 hover:scale-105 active:scale-95"
          }`}
        >
          <Minus size={20} />
          Decrease
        </button>
        <button
          onClick={onIncrement}
          disabled={isAtMax}
          className={`flex-1 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
            isAtMax
              ? isDark
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
              : isDark
              ? "bg-green-600 text-white hover:bg-green-700 hover:scale-105 active:scale-95"
              : "bg-green-500 text-white hover:bg-green-600 hover:scale-105 active:scale-95"
          }`}
        >
          <Plus size={20} />
          Increase
        </button>
      </div>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
          isDark
            ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 active:scale-95"
            : "bg-indigo-500 text-white hover:bg-indigo-600 hover:scale-105 active:scale-95"
        }`}
      >
        <RotateCcw size={20} />
        Reset Counter
      </button>
    </div>
  );
};

export default Counter;
