import { useContext } from "react";
import { MyContext } from "./context/UserContext";
import Stage1 from "./components/Stage1";
import Stage2 from "./components/Stage2";
import Background from "./components/Background";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion, AnimatePresence } from "framer-motion";

const App = () => {
  const context = useContext(MyContext);

  return (
    <Background>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <div className={`w-full flex flex-col items-center gap-8 transition-all duration-500 ease-in-out ${context.stage === 1 ? 'max-w-md' : 'max-w-4xl'}`}>
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg tracking-tight">
            Who Pays?
          </h1>
          <p className="text-green-200 text-lg md:text-xl mt-2 font-medium tracking-wide">
            Let chance decide the bill.
          </p>
        </motion.div>

        {/* Card Section */}
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full bg-white/90 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-2xl border border-white/20"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={context.stage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {context.stage === 1 ? <Stage1 /> : <Stage2 />}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </Background>
  );
};

export default App;
