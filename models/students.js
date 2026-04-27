import mongoose, {schema } from "mongoose";

const StudentSchema = new mongoose.schema({
    studentName:{
        type: string,
        required: true,
        trim: true
    },


    studentId:{
        type:"string",
        required: true,
        trim: true
    },

    course:{
        type:"string",
        required: true,
        trim: true
    },

    fees:{
        type:"string",
        required: true,
        trim: true
    },

    contact:{
        type:"string",
        required: true,
        trim: true
    },
},

    {
        timestamps: true,
    }

);

export default mongoose.models.StudentSchema || mongoose.models("Student", StudentSchema);