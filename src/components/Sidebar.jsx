import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/images/logo.jpg";

import {
  HiOutlineHome,
  HiOutlineOfficeBuilding,
  HiOutlineDuplicate,
} from "react-icons/hi";
import {
  FiUsers,
  FiFileText,
  FiSettings,
  FiShoppingCart,
  FiBarChart2,
  FiAward,
} from "react-icons/fi";
import { RiBookletLine, RiUserStarLine } from "react-icons/ri";
import { BiCubeAlt } from "react-icons/bi";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="w-[260px] h-screen overflow-y-auto scrollbar-hide border border-b border-gray-200">
      <div className="w-full h-[90px] sticky top-0 left-0 bg-white mb-2">
        <div className="w-4/5 h-full ">
              <img src={Logo} alt="Logo" className="h-full py-3 px-5 object-contain box-border" />
        </div>
      </div>

      <ul className="container grid grid-cols-1 gap-1 transition-all duration-300 ease-in-out pt-1">
        {/* Menu Items */}
        <SidebarItem icon={<HiOutlineHome />} to="/dashboard" label="Home" />
        <SidebarItem icon={<FiFileText />} to="/eligibility-form" label="Eligibility Forms" />
        <SidebarItem icon={<FiShoppingCart />} to="/orders" label="Orders" />
        <SidebarItem icon={<RiBookletLine />} to="/bookings" label="Bookings" />
        <SidebarItem icon={<HiOutlineOfficeBuilding />} to="/centers" label="Center" />
        <SidebarItem icon={<FiUsers />} to="/customers" label="Customers" />
        <SidebarItem icon={<RiUserStarLine />} to="/delegates" label="Delegates" />
        <SidebarItem icon={<BiCubeAlt />} to="/inventory" label="Inventory" />
        <SidebarItem icon={<FiAward />} to="/certificates" label="Certificates" />
        <SidebarItem icon={<HiOutlineDuplicate />} to="/duplicates-cards" label="Duplicate Cards" />
        <SidebarItem icon={<FiBarChart2 />} to="/reports" label="Reports" />

        {/* Settings Toggle */}
        <li
          className="group p-2 rounded hover:bg-[#D5B138] transition-all duration-300 ease-in-out cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <div className="flex items-center">
            <FiSettings className="mr-3 text-[#D5B138] group-hover:text-white text-2xl transition-all duration-300 ease-in-out" />
            <span className="font-medium text-[#D5B138] group-hover:text-white group-hover:underline transition-all duration-300 ease-in-out">
              Settings
            </span>
            {open ? (
              <IoIosArrowUp className="ml-auto text-[#D5B138] group-hover:text-white text-2xl transition-all duration-300 ease-in-out" />
            ) : (
              <IoIosArrowDown className="ml-auto text-[#D5B138] group-hover:text-white text-2xl transition-all duration-300 ease-in-out" />
            )}
          </div>
        </li>

        {/* Settings Sub-items */}
        {open && (
          <>
            {[
              ["Company Settings", "/settings/company-settings"],
              ["Users & Roles", "/settings/usersrole-settings"],
              ["Booking Settings", "/settings/booking-settings"],
              ["Currency Settings", "/settings/currency-settings"],
              ["Email Settings", "/settings/email-settings"],
              ["Certificates Settings", "/settings/certificates-settings"],
              ["Chat Settings", "/settings/chat-settings"],
              ["Import & Export", "/settings/importexport-settings"],
              ["System Backup", "/settings/system-settings"],
            ].map(([label, path]) => (
              <li
                key={path}
                className="group p-1 rounded hover:bg-gray-200 transition-all duration-300 ease-in-out w-4/5 ml-auto"
              >
                <Link
                  to={path}
                  className="text-sm text-[#d5ae38] group-hover:text-black group-hover:underline transition-all duration-300 ease-in-out"
                >
                  {label}
                </Link>
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
  );
};

// SidebarItem reusable component
const SidebarItem = ({ icon, to, label }) => (
  <li className="group p-2 rounded hover:bg-[#D5B138] transition-all duration-300 ease-in-out">
    <div className="flex items-center">
      <span className="mr-3 text-[#D5B138] group-hover:text-white text-2xl transition-all duration-300 ease-in-out">
        {icon}
      </span>
      <Link
        to={to}
        className="font-medium text-[#D5B138] group-hover:text-white group-hover:underline transition-all duration-300 ease-in-out"
      >
        {label}
      </Link>
    </div>
  </li>
);

export default Sidebar;
