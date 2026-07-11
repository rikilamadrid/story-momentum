import { NextResponse } from "next/server";

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Not signed in" }, { status: 401 });
}

export function forbiddenResponse() {
  return NextResponse.json({ error: "You don't have access to this story" }, { status: 403 });
}

export function missingApiKeyResponse() {
  return NextResponse.json(
    {
      error: "missing_api_key",
      message: "Add your Anthropic API key in Settings to use this feature.",
    },
    { status: 402 }
  );
}
