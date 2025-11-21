// app/api/strapi-change/route.ts
import { NextRequest, NextResponse } from "next/server";
import { bumpVersion } from "@/lib/changeVersion";

export const runtime = "nodejs"; // wichtig, damit es im Node-Runtime läuft

export async function POST(req: NextRequest) {
    // const secret = req.nextUrl.searchParams.get("secret");
    //
    // if (secret !== process.env.STRAPI_WEBHOOK_SECRET) {
    //     return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
    // }

    const payload = await req.json().catch(() => null);
    console.log("Strapi Webhook:", JSON.stringify(payload, null, 2));

    // Merken, dass sich was geändert hat
    bumpVersion();

    // Optional: Wenn du noch ISR nutzt, hier z. B.:
    // import { revalidatePath } from "next/cache";
    // revalidatePath("/");

    return NextResponse.json({ ok: true, at: Date.now() });
}
