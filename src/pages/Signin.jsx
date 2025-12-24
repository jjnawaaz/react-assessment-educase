import { Link } from "react-router-dom";
import Button from "../components/Button";
import Inputs from "../components/Inputs";

const Signin = () => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="flex flex-col min-h-screen justify-start bg-[#f7f8f9] p-5 w-[22rem]">
        <div className="w-56 py-6">
          <h1 className="font-semibold text-2xl tracking-wide w-48">
            Signin to your PopX account
          </h1>
          <p className="text-[#74777b] py-2 tracking-wider font-normal">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
          </p>
        </div>
        <div className="flex flex-col w-full gap-y-6">
          <Inputs
            text={"Email Address"}
            placeholder={"Enter email address"}
            type={"text"}
          />
          <Inputs
            text={"Password"}
            placeholder={"Enter password"}
            type={"password"}
          />
          <Link to={"/profile"}>
            <Button text={"Login"} bgcolor={"#CBCBCB"} textcolor={"#FFFFFF"} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signin;
