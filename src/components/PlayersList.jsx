import { useContext } from "react";
import { MyContext } from "../context/UserContext";

const PlayersList = () => {
  const context = useContext(MyContext);

  return (
    <div className="flex flex-col gap-2">
      {context.players && context.players.length > 0 ? (
        <ul className="space-y-2">
          {context.players.map((player, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-3 bg-white border border-slate-200 rounded-lg shadow-sm animate-in fade-in slide-in-from-top-2"
            >
              <span className="font-medium text-slate-700">{player}</span>
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                Player {index + 1}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-center py-4 text-slate-400 text-sm italic border-2 border-dashed border-slate-200 rounded-xl">
          No players added yet.
        </div>
      )}
    </div>
  );
};

export default PlayersList;
