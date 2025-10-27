// src/app/api/join/route.ts
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs"; // ensure Node runtime so env vars + fetch work as expected

const API_KEY = process.env.AIRTABLE_API_KEY;
const BASE_ID = process.env.AIRTABLE_BASE_ID;
const TABLE = process.env.AIRTABLE_TABLE_NAME || "Waitlist";

function okEnv() {
  return Boolean(API_KEY && BASE_ID && TABLE);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic validation
    if (!body?.email) {
      return NextResponse.json(
        { ok: false, error: "Email required" },
        { status: 400 }
      );
    }

    // Sanity check env
    if (!okEnv()) {
      // DO NOT log secrets, only whether they exist
      console.error("[Airtable] Missing env? ", {
        hasKey: Boolean(API_KEY),
        hasBase: Boolean(BASE_ID),
        table: TABLE,
      });
      return NextResponse.json(
        { ok: false, error: "Server not configured (env)" },
        { status: 500 }
      );
    }

    // Build payload; typecast helps Single select values
    const payload = {
      records: [
        {
          fields: {
            Name: body.name || "",
            Email: body.email,
            Location: body.location || "",
            Frequency: body.frequency || "",
            BoardType: body.boardType || "",
            Source: body.source || "website",
          },
        },
      ],
      typecast: true,
    };

    const url = `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(
      TABLE
    )}`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    // If Airtable returns an error, capture it so we can see the message
    const text = await res.text();
    if (!res.ok) {
      console.error("[Airtable] Error", res.status, text);
      return NextResponse.json(
        { ok: false, error: `Airtable error ${res.status}: ${text}` },
        { status: 500 }
      );
    }

    console.log("[Airtable] Success", text);
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("[Join API] Exception", e?.message || e);
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
