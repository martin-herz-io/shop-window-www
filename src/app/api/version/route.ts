// app/api/version/route.ts
import { NextResponse } from "next/server";
import { getVersion } from "@/lib/changeVersion";

export const runtime = "nodejs";

export async function GET() {
    return NextResponse.json({ version: getVersion() });
}
