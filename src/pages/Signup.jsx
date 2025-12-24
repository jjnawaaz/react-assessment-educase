import Button from "../components/Button";
import Inputs from "../components/Inputs";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="flex flex-col min-h-screen justify-between bg-[#f7f8f9] p-5 w-[22rem]">
        <div className="flex flex-col justify-start">
          <div className="w-56 py-6">
            <h1 className="font-semibold text-2xl tracking-wide w-48">
              Create your PopX account
            </h1>
          </div>
          <div className="flex flex-col w-full gap-y-6">
            <Inputs
              text={"Full Name"}
              placeholder={"Enter email address"}
              type={"text"}
              markImportant={true}
            />
            <Inputs
              text={"Phone number"}
              placeholder={"Enter phone number"}
              type={"text"}
              markImportant={true}
            />
            <Inputs
              text={"Email address"}
              placeholder={"Enter email address"}
              type={"text"}
              markImportant={true}
            />
            <Inputs
              text={"Password"}
              placeholder={"Enter password"}
              type={"password"}
              markImportant={true}
            />
            <Inputs
              text={"Company name"}
              placeholder={"Enter company name"}
              type={"text"}
            />
            <div className="">
              <h6 className="text-sm gap-y-3  mb-2">
                Are you an agency?
                <span className="text-red-500 text-sm">*</span>
              </h6>
              <div className="flex items-center gap-x-7">
                <div className="flex items-center gap-x-2">
                  <input
                    type="radio"
                    name="options"
                    value="yes"
                    className="accent-[#6c25ff]"
                  />
                  <label htmlFor="" className="font-light text-sm">
                    Yes
                  </label>
                </div>
                <div className="flex items-center gap-x-2">
                  <input
                    type="radio"
                    name="options"
                    value="no"
                    className="accent-[#6c25ff]"
                  />
                  <label htmlFor="" className="font-light text-sm">
                    No
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <Link to={"/profile"}>
            <Button
              text={"Create Account"}
              bgcolor={"#6c25ff"}
              textcolor={"#FFFFFF"}
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
