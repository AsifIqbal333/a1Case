import React from "react";
import { MapPin } from "lucide-react";

const TopBar = () => {
  return (
    <div className="hidden md:block w-full">
      {/* Top blue bar */}
      <div className="bg-sky-400 text-white flex justify-between items-center px-4 py-2.5 leading-[1.7] text-sm">
        <span>A1 Case Store</span>
        <span className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          981 Mckinley Ave Steubenville, Ohio(OH), 43952
        </span>
      </div>
    </div>
  );
};

export default TopBar; 