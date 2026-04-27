"use client"
import { useForm } from "react-hook-form";


export default function EditForm(){
const {
    register,
    handleSubmit,
    formState: { errors}
} = useForm();

const onSubmit = (data)=>{
    console.log(data);
}

return(

    <form onSubmit={handleSubmit(onSubmit)}>

        <input
        className="border-2 border-white w-64 text-white"
        placeholder="Name"
        {...register ("name", {required: "name is required"})}
        />

        {errors.name && <p>{errors.name.message}</p>}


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

          <button type="submit" className="border-2 border-white px-4 py-2 mt-4">Submit</button>
    </form>
)
}
