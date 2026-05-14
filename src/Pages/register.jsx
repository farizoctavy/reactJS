import { Link } from "react-router-dom";
import FormRegister from "../components/Elements/Fragments/FormRegister";
import AuthLayouts from "../components/Elements/Layouts/AuthLayouts";

const RegisterPage = () => {
    return (
        <AuthLayouts tittle="Register">  
            <FormRegister   />
            <p className="text-sm text-slate-500 mt-4 flex items-center justify-center gap-1">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-500 hover:underline">
                Login
              </Link>
            </p>
        </AuthLayouts>
    )
}
export default RegisterPage;