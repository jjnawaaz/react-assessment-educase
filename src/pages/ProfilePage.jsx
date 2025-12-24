import { Camera } from "lucide-react";
import React from "react";

const ProfilePage = () => {
  return (
    <div className="flex flex-col items-center min-h-screen">
      <div className="min-h-screen flex flex-col w-[22rem]">
        <div className="pt-7 pb-4 px-2 tracking-wider text-lg">
          Account Settings
        </div>

        <div className="flex flex-col flex-1 justify-start bg-[#f7f8f9] p-5">
          <div className="flex items-center gap-x-3">
            <div className="relative">
              <img
                src="https://randomuser.me/api/portraits/women/12.jpg"
                alt="profile"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 bg-[#6c25ff] p-1 rounded-full">
                <Camera className="stroke-[#6c25ff]" fill="white" size={18} />
              </div>
            </div>

            <div className="flex flex-col text-sm">
              <span className="font-semibold">Marry Doe</span>
              <span className="text-gray-500">Marry@gmail.com</span>
            </div>
          </div>

          <p className="text-sm text-gray-600 mt-4 leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>

          <div className="border-t border-dashed border-gray-300 my-6 w-full" />

          <div className="flex-1" />

          <div className="border-t border-dashed border-gray-300 mb-4 w-full" />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
