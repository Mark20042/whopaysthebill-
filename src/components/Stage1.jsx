import InputField from "./InputField";
import AddBtn from "./AddBtn";
import { useContext, useState } from "react";
import { MyContext } from "../context/UserContext";
import PlayersList from "./PlayersList";
import DecideBtn from "./DecideBtn";
import { toast } from "react-toastify";

const Stage1 = () => {
  const [inputValue, setInputValue] = useState("");
  const context = useContext(MyContext);

  const handleAddPlayer = () => {
    if (inputValue.trim() === "") {
      toast.error("Please enter a name!");
      return;
    }

    if (context.players.includes(inputValue.trim())) {
      toast.error("Player already exists!");
      return;
    }

    context.setPlayers((prevState) => [...prevState, inputValue.trim()]);
    setInputValue("");
    toast.success(`Added ${inputValue}!`);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="w-full space-y-4">
        <label className="block text-sm font-medium text-gray-700 ml-1">
          Add Participants
        </label>
        <div className="flex items-center gap-2 w-full">
          <div className="grow">
            <InputField
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddPlayer();
                }
              }}
              placeholder="Enter name..."
            />
          </div>

          <div className="shrink-0">
            <AddBtn onClick={handleAddPlayer} />
          </div>
        </div>
      </div>

      {/* Players list */}
      <div className="w-full">
        <PlayersList />
      </div>

      <div className="mt-4 w-full flex justify-center">
        <DecideBtn />
      </div>
    </div>
  );
};

export default Stage1;
