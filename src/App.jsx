import { useState } from "react";
import { useCounter } from "./hooks/useCounter";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";
import ProgressBar from "./components/ProgressBar";

function App() {
  const [isDark, setIsDark] = useState(false);
  const { count, increment, decrement, reset, maxCount, isAtMax, isAtMin } =
    useCounter(0, 10);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        isDark ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}
    >
      <div
        className={`w-full max-w-md mx-4 rounded-3xl shadow-2xl p-8 transition-colors duration-300 ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Theme Toggle */}
        <div className="flex justify-end mb-6">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
        </div>

        {/* Dynamic Header */}
        <div className="text-center mb-8">
          <h1
            className={`text-3xl font-bold mb-2 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            Smart Counter
          </h1>
          <p
            className={`text-lg transition-colors duration-300 ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Current Count: <span className="font-semibold">{count}</span>
          </p>
        </div>

        {/* Counter Component */}
        <Counter
          count={count}
          maxCount={maxCount}
          onIncrement={increment}
          onDecrement={decrement}
          onReset={reset}
          isDark={isDark}
          isAtMax={isAtMax}
          isAtMin={isAtMin}
        />

        {/* Progress Bar */}
        <ProgressBar count={count} maxCount={maxCount} isDark={isDark} />
      </div>
    </div>
  );
}

export default App;
