const InputField = ({ value, onChange }) => {
  return (
    <div className="relative w-full max-w-sm">
      <input
        type="text"
        id="floating_input"
        className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer "
        placeholder="Type a name..."
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default InputField;
