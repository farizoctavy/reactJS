import { Link } from "react-router-dom"; 
import FormLogin from "../components/Elements/Fragments/FormLogin";
import AuthLayouts from "../components/Elements/Layouts/AuthLayouts";

const LoginPage = () =>{
    return (
        <AuthLayouts tittle="Login">  
            <FormLogin   />
            <p className="text-sm text-slate-500 mt-4 flex items-center justify-center gap-1">
              Don't have an account?{" "}
              <Link to="/register" className="text-blue-500 hover:underline">
                Register
              </Link>
            </p>
        </AuthLayouts>
    );
}

export default LoginPage;