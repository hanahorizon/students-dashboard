import ConnectDB from "@/lib/db";
import Students from "@/models/Students";
import { NextResponse } from "next/server"

export async function POST(req) {
 try{
   const body = await req.json();

   await ConnectDB();

   const student = await Students.create(body);

   return NextResponse.json(
     student,
     { status:201 }
   );

 } catch(error){
   return NextResponse.json(
    {error:error.message},
    {status:500}
   );
 }
}