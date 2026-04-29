import StudentsCard from "./StudentsCard";

const StudentsList = () => {
    return (
        <>
        <div className="p-6  rounded-lg ">
            <div className="flex justify-between p-5 items-center mb-2 text-white ">
      <div>
        <ul className="flex justify-between gap-30 items-center font-bold ">
          <li>Student Name</li>
          <li>id</li>
          <li>Course</li>
          <li>Fees</li>
          <li>Contact</li>
        </ul>
      </div>

      <div className="flex justify-end gap-4 items-center">
        <p>actions</p>
      </div>
    </div>
        <StudentsCard />
        <StudentsCard />
        </div>
        </>
    )
}

export default StudentsList;