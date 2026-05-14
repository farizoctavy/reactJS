import InputForm from "../Input";
import Button from "../Button";

const FormRegister = () => {
  return (
    <form action="">
      <InputForm
        label="Full Name"
        type="text"
        tittle="Full Name"
        placeholder="Enter your full name"
      />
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
      <InputForm
        label="Confirm Password"
        type="password"
        tittle="Confirm Password"
        placeholder="••••••••"
      />
      <Button backgroundColor="bg-blue-500 w-full">Register</Button>
    </form>
  );
};

export default FormRegister;
