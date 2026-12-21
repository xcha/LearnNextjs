import { NextResponse } from "next/server";
import { getTasks } from "@/lib/tasks";
import { connection } from "next/server";

export async function GET() {
  await connection();
  return NextResponse.json(await getTasks());
}
