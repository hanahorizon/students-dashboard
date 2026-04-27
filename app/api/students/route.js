import ConnectDB from "@/lib/db";
import student from "@/models/student";

export async function POST(req) {
  try {
    await ConnectDB();

    const body = await req.json();

    const student = await Student.create(body);

    return Response.json(
      {
        success: true,
        data: student,
      },
      { status: 201 }
    );

  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}