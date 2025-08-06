import React from "react";
import {
	FiBell,
	FiMail,
	FiUser,
	FiLogOut,
	FiSun,
	FiMoon
} from "react-icons/fi";
import {FiSearch} from "react-icons/fi";

const Header = () => {
	return (
		<header className="container flex justify-between items-center px-6 py-2 bg-white border border-b border-gray-200 ">

			<div className="flex-1 px-10">
				<div className="relative w-full max-w-md">
					<span className="absolute inset-y-0 left-3 flex items-center text-[#D5B138] text-lg">
						<FiSearch/>
					</span>
					<input type="text" placeholder="Search..." className="w-1/2 pl-10 pr-4 py-1 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D5B138] bg-gray-100"/>
				</div>
			</div>

			{/* Right: Icons & Buttons */}
			<div className="flex items-center gap-3 text-[#D5B138] text-xl">
				{/* Theme toggle */}
				<button title="Toggle theme" className="bg-gray-400 text-white p-3 rounded-full hover:bg-[#D5B138] cursor-pointer transition duration-300 text-sm">
					<FiSun/>
				</button>

				{/* Email */}
				<button title="Email" className="bg-gray-400 text-white p-3 rounded-full hover:bg-[#D5B138] cursor-pointer transition duration-300 text-sm">
					<FiMail/>
				</button>

				{/* Notifications */}
				<button title="Notifications" className="bg-gray-400 text-white p-3 rounded-full hover:bg-[#D5B138] cursor-pointer transition duration-300 text-sm">
					<FiBell/>
				</button>

				{/* Profile */}
				<button title="Profile" className="bg-gray-400 text-white p-3 rounded-full hover:bg-[#D5B138] cursor-pointer transition duration-300 text-sm">
					<FiUser/>
				</button>

				{/* Logout */}
				<button title="Logout" className="bg-gray-400 text-white p-3 rounded-full hover:bg-[#D5B138] cursor-pointer transition duration-300 text-sm">
					<FiLogOut/>
				</button>
			</div>
		</header>
	);
};

export default Header;
