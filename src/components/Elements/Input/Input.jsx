const Input = (props) => {
  const { placeholder, type, name } = props;
  return (
    <input
      type={type}
      className="text-sm border rounded w-full px-6 py-3 placeholder:opacity-50"
      placeholder={placeholder}
      name={name}
    />
  );
};

export default Input;
