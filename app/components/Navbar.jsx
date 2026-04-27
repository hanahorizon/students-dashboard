import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-4 px-8 bg-[#191a1b] text-white">
      <Link href="/">
        <h1 className="text-2xl font-bold">LOGO</h1>
      </Link>

        <Link href="/addStudents" className=" border-2 border-[#E4D4C7] px-6 py-2 text-sm text-[#E4D4C7] rounded-xl transition ease-in-out hover:rounded-4xl font-semibold hover:bg-[#E4D4C7] hover:text-[#191a1b]">
          Add Students
        </Link>

      
    </nav>
  );
};

export default Navbar;
