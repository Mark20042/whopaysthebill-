import { useContext } from "react";
import { MyContext } from "../context/UserContext";
import { motion } from "framer-motion";

const Stage2 = () => {
  const context = useContext(MyContext);

  const handleReset = () => {
    context.setPlayers([]);
    context.setResults("");
    context.setStage(1);
  };

  const handlePlayAgain = () => {
    if (context.players.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * context.players.length);
    const randomPlayer = context.players[randomIndex];
    context.setResults(randomPlayer);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        {/* Left Column: Header & Winner */}
        <div className="space-y-4 md:space-y-6 flex flex-col">
          {/* Header */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 md:gap-4 mb-1 md:mb-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-10 h-10 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center shadow-inner shrink-0"
              >
                <svg
                  className="w-5 h-5 md:w-8 md:h-8 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.div>
              <div>
                <h1 className="text-xl md:text-3xl font-bold text-gray-800 leading-tight">
                  Decision Made
                </h1>
                <p className="text-gray-600 text-xs md:text-base">
                  The bill goes to...
                </p>
              </div>
            </div>
          </div>

          {/* Winner Display */}
          <motion.div
            key={context.results}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl p-4 md:p-6 border border-gray-200 grow flex flex-col justify-center text-center md:text-left"
          >
            <div className="inline-block px-2 py-0.5 md:px-3 md:py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] md:text-xs font-bold mb-2 md:mb-3 tracking-wide uppercase self-center md:self-start">
              Selected Player
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 mb-1 md:mb-2 break-words">
              {context.results}
            </h2>
            <p className="text-gray-500 font-medium text-xs md:text-base">
              is paying the bill!
            </p>

            {/* Stats & Action */}
            <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 md:gap-4">
              <div className="text-center md:text-left">
                <p className="text-[10px] md:text-xs text-gray-500 uppercase font-bold tracking-wider">
                  Total Players
                </p>
                <p className="text-lg md:text-xl font-bold text-gray-800">
                  {context.players.length}
                </p>
              </div>
              <button
                onClick={handlePlayAgain}
                className="w-full sm:w-auto px-4 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors shadow-lg text-xs md:text-sm"
              >
                Pick Again
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Players List & Reset */}
        <div className="space-y-3 md:space-y-4 flex flex-col h-full">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 md:p-4 grow flex flex-col">
            <h3 className="font-bold text-gray-800 mb-2 md:mb-3 text-[10px] md:text-xs uppercase tracking-wider">
              All Players
            </h3>
            <div className="space-y-1 md:space-y-2 overflow-y-auto pr-2 custom-scrollbar grow max-h-[150px] md:max-h-[400px]">
              {context.players.map((player, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={index}
                  className={`flex items-center justify-between p-2 md:p-2.5 rounded-lg transition-colors ${
                    player === context.results
                      ? "bg-green-50 border border-green-200"
                      : "bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-2 md:gap-3">
                    <div
                      className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center font-bold text-[10px] md:text-xs ${
                        player === context.results
                          ? "bg-green-500 text-white shadow-md"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={`font-medium text-xs md:text-sm ${
                        player === context.results
                          ? "text-gray-900"
                          : "text-gray-600"
                      }`}
                    >
                      {player}
                    </span>
                  </div>
                  {player === context.results && (
                    <span className="text-[9px] md:text-[10px] font-bold text-green-600 bg-green-100 px-1.5 py-0.5 rounded-full">
                      SELECTED
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="w-full py-2.5 md:py-3 border-2 border-dashed border-gray-300 text-gray-500 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-400 hover:text-gray-700 transition-all text-xs md:text-sm"
          >
            Start New Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default Stage2;
