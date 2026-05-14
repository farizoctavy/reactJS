import { useState } from "react";
import FormLogin from "./components/Elements/Fragments/FormLogin";

function App() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <div className="w-full max-w-xs">
        <h1 className="text-3xl font-bold mb-2 text-blue-500">Login</h1>
        <p className="font-medium text-slate-700 mb-8">
          Welcome, Please enter your details
        </p>
        <FormLogin   />
      </div>
    </div>
  );
}

export default App;
