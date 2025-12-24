import React from "react";
import Button from "../components/Button";
import { Link } from "react-router-dom";

const Signin = () => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="flex flex-col min-h-screen justify-start bg-[#f7f8f9] p-5 w-[22rem]">
        <div className="w-56 py-6">
          <h1 className="font-semibold text-2xl tracking-wider">
            Signin to your PopX account
          </h1>
          <p className="text-[#74777b] py-2 tracking-wide">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
          </p>
        </div>
        <div className="flex flex-col w-full gap-y-3">
          <Link to={"/signup"}>
            <Button
              text={"Create Account"}
              bgcolor={"#6c25ff"}
              textcolor={"white"}
            />
          </Link>
          <Link to={"/signin"}>
            <Button
              text={"Already Registered? Login"}
              bgcolor={"#cebafc"}
              textcolor={"##1D2226"}
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signin;
