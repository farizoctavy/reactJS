import Button from "../Button/Index";
import InputForm from "../Input";

const FormLogin = () => {
  return (
    <form action="">
      <InputForm
        label="email"
        type="email"
        tittle="Email"
        placeholder="Enter your email"
      />
      <InputForm
        label="password"
        type="password"
        tittle="Password"
        placeholder="••••••••"
      />
      <Button backgroundColor="bg-blue-500 w-full">Login</Button>
    </form>
  );
};

export default FormLogin;
