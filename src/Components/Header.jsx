import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {

  return (
    <div className="flex items-center flex-col justify-center gap-3">
      <img className="w-[450px]" src={logo} alt="" />
      <p className="text-accent" >Journalism Without Fear or Favour</p>
      <p className="text-accent text-xl font-semibold">{format(new Date(),"EEEE, MMMM MM, yyyy")}</p>
    </div>
  );
};

export default Header;
