"use client"
import { useForm } from "react-hook-form";

export default function StudentsForm() {

const {
  register,
  handleSubmit,
  formState: { errors}
} = useForm();

const onSubmit = (data) => {
  console.log(data);
}

    return (
        <>
        <form onSubmit={ handleSubmit (onSubmit)}>

          <input 
          className="border-2 border-white w-64 text-white"
          placeholder="Name"
          {...register("studentName", {required : "Name is required"})}/>

          {errors.studentName && <p>{errors.studentName.message}</p>}

          <input
          className="border-2 border-white w-64 text-white"
          placeholder = "Course"
          {...register("course", {required: "enter your course"})}/>

          {errors.course && <p>{errors.course.message}</p>}

          <input
          className="border-2 border-white w-64 text-white"
          placeholder = "Fees"
          {...register("fees", {required: "what is your fees?"})}/>

          {errors.fees && <p>{errors.fees.message}</p>}


           <input
          className="border-2 border-white w-64 text-white"
          placeholder = "Contact"
          {...register("contact", {required: "what is your contact?"})}/>

          {errors.contact && <p>{errors.contact.message}</p>}

          <button type="submit" className="border-2 border-[#E4D4C7] px-6 py-2 text-sm text-[#E4D4C7] rounded-xl transition ease-in-out hover:rounded-4xl font-semibold hover:bg-[#E4D4C7] hover:text-[#191a1b]">Submit</button>
        </form>
        </>
    )

  }