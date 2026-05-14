import FormLogin from "../Fragments/FormLogin";

const AuthLayouts = (props) => {
  const { children, tittle } = props;
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <div className="w-full max-w-xs">
        <h1 className="text-3xl font-bold mb-2 text-blue-500">{tittle}</h1>
        <p className="font-medium text-slate-700 mb-8">
          Welcome, Please enter your details
        </p>
        {children}
      </div>
    </div>
  );
};

export default AuthLayouts;
