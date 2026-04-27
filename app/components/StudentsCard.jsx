import React from "react";
import Deletebtn from "./Deletebtn";
import Link from "next/link";
import { FaPenToSquare } from "react-icons/fa6";

const StudentsCard = () => {
  return (
    <div className="border-2 border-[#E4D4C7] p-6 rounded-full bg-pink-100 flex justify-between items-center mb-2 ">
      <div>
        <ul className="flex justify-between gap-30 items-center ">
          <li>Student Name</li>
          <li>id</li>
          <li>Course</li>
          <li>Fees</li>
          <li>Contact</li>
        </ul>
      </div>

      <div className="flex justify-end gap-4 items-center">
        <Deletebtn />
        <Link href="/editStudents/123">
          <FaPenToSquare />
        </Link>
      </div>
    </div>
  );
};

export default StudentsCard;
