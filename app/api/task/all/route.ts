import Task from "@models/tasks";
import { connectToDB } from "@utils/database";

import { NextResponse } from 'next/server'

export const GET = async (request: Request) => {
  try {
    await connectToDB();

    // Utilise lean() pour récupérer des objets JS "propres"
    const tasks = await Task.find({}).lean();

    return NextResponse.json(tasks, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json("Failed to fetch all tasks", { status: 500 });
  }
}
