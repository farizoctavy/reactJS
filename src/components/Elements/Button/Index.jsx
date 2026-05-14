const Button = (props) => {
  const { children, backgroundColor = 'bg-black' } = props;
  return (
    <button
      className={`h-10 px-4 font-semibold rounded-md ${backgroundColor} text-white`}
      type="submit"
    >
      {children}
    </button>
  );
};

export default Button;
