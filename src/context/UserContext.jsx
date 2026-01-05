import { createContext, useState } from "react";

const MyContext = createContext();

const MyProvider = ({ children }) => {
  const [stage, setStage] = useState(1);
  const [players, setPlayers] = useState([]);
  const [results, setResults] = useState("");

  return (
    <MyContext.Provider
      value={{
        //states
        stage: stage,
        players: players,
        results: results,
        //setters
        setStage: setStage,
        setPlayers: setPlayers,
        setResults: setResults,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export { MyContext, MyProvider };
