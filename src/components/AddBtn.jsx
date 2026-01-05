const AddBtn = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2 px-6 py-3 font-semibold text-white transition-all duration-300 ease-in-out bg-blue-600 rounded-xl hover:bg-blue-700 focus:bg-blue-700 focus:ring-4 focus:ring-blue-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
    >
      {/* Plus Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 transition-transform group-hover:rotate-90"
      >
        <path
          fillRule="evenodd"
          d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  );
};

export default AddBtn;
