import { useContext } from "react";
import { MyContext } from "../context/UserContext";
import { toast } from "react-toastify";

const DecideBtn = () => {
  const context = useContext(MyContext);

  const handleDecide = () => {
    if (context.players.length < 2) {
      toast.error("You need at least 2 players!");
      return;
    }
    const randomIndex = Math.floor(Math.random() * context.players.length);
    const randomPlayer = context.players[randomIndex];
    context.setResults(randomPlayer);
    context.setStage(2);
  };

  return (
    <button
      onClick={handleDecide}
      className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      disabled={context.players.length < 2}
    >
      <span className="flex items-center justify-center gap-2">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          ></path>
        </svg>
        Decide Who Pays
      </span>
    </button>
  );
};

export default DecideBtn;
