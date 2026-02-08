import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

/**
 * Design Philosophy: Minimalist Prototype with Interpretation
 * - Single input field at center of screen initially
 * - Input border disappears when text is entered
 * - Words colored randomly (prototype stage)
 * - "Interpret" button to split layout and show interpretation section below
 * - Dark mode toggle in top-right corner
 */

interface ColoredWord {
  word: string;
  color: string;
}

const colors = [
  "bg-blue-100 text-blue-800",
  "bg-green-100 text-green-800",
  "bg-orange-100 text-orange-800",
  "bg-purple-100 text-purple-800",
  "bg-pink-100 text-pink-800",
  "bg-red-100 text-red-800",
  "bg-yellow-100 text-yellow-800",
  "bg-indigo-100 text-indigo-800",
  "bg-cyan-100 text-cyan-800",
  "bg-teal-100 text-teal-800",
];

const darkColors = [
  "bg-blue-900 text-blue-100",
  "bg-green-900 text-green-100",
  "bg-orange-900 text-orange-100",
  "bg-purple-900 text-purple-100",
  "bg-pink-900 text-pink-100",
  "bg-red-900 text-red-100",
  "bg-yellow-900 text-yellow-100",
  "bg-indigo-900 text-indigo-100",
  "bg-cyan-900 text-cyan-100",
  "bg-teal-900 text-teal-100",
];

const getRandomColor = (isDark: boolean) => {
  const colorList = isDark ? darkColors : colors;
  return colorList[Math.floor(Math.random() * colorList.length)];
};

export default function Home() {
  const [inputSentence, setInputSentence] = useState("");
  const [coloredWords, setColoredWords] = useState<ColoredWord[]>([]);
  const [hasInput, setHasInput] = useState(false);
  const [isInterpreting, setIsInterpreting] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputSentence(value);

    if (value.trim()) {
      setHasInput(true);
      // Split sentence into words and assign random colors
      const words = value.trim().split(/\s+/);
      const colored = words.map((word) => ({
        word,
        color: getRandomColor(theme === "dark"),
      }));
      setColoredWords(colored);
    } else {
      setHasInput(false);
      setColoredWords([]);
      setIsInterpreting(false);
    }
  };

  const handleInterpret = () => {
    setIsInterpreting(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col transition-colors duration-300">
      {/* Theme Toggle Button */}
      <div className="absolute top-4 right-4">
        <Button
          onClick={toggleTheme}
          variant="ghost"
          size="sm"
          className="text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* Top Section - Input Area */}
      <div
        className={`flex flex-col items-center justify-center transition-all duration-300 ${
          isInterpreting ? "py-8" : "py-0 flex-1"
        }`}
      >
        <div className="w-full max-w-2xl px-4">
          {/* Input Field */}
          <div className="mb-4">
            <input
              type="text"
              value={inputSentence}
              onChange={handleInputChange}
              placeholder="Enter an English sentence..."
              className={`w-full px-6 py-4 text-center text-2xl font-light transition-all duration-300 bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 ${
                hasInput
                  ? "border-0 focus:outline-none"
                  : "border-2 border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:border-gray-400 dark:focus:border-slate-600"
              }`}
            />
          </div>

          {/* Colored Words Display */}
          {hasInput && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 justify-center">
                {coloredWords.map((item, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-2 rounded-md font-medium text-sm ${item.color} transition-colors duration-300`}
                  >
                    {item.word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Interpret Button */}
          {hasInput && !isInterpreting && (
            <div className="flex justify-center">
              <Button
                onClick={handleInterpret}
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-medium px-8 py-2 transition-colors duration-300"
              >
                해석
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section - Interpretation Area */}
      {isInterpreting && (
        <div className="border-t border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 flex-1 flex flex-col items-center justify-center py-12 transition-colors duration-300">
          <div className="w-full max-w-2xl px-4">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
                해석 및 설명
              </h2>
              <div className="bg-white dark:bg-slate-800 rounded-lg p-8 border border-gray-200 dark:border-slate-700 transition-colors duration-300">
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Example Interpretation & Explanation Section
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
