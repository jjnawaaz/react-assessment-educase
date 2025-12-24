import React from "react";

const Button = ({ text, bgcolor, textcolor }) => {
  return (
    <button
      style={{
        backgroundColor: bgcolor,
        color: textcolor,
      }}
      className={`px-1 py-2 rounded-md font-medium text-sm w-full`}
    >
      {text}
    </button>
  );
};

export default Button;
