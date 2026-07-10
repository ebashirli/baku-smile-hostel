import { NextRequest, NextResponse } from "next/server";

interface ReservationPayload {
  name: string;
  phone: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  notes: string;
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Partial<ReservationPayload> | null;
  const name = body?.name?.trim();
  const phone = body?.phone?.trim();

  if (!name || !phone) {
    return NextResponse.json(
      { error: "Ad və telefon nömrəsi tələb olunur." },
      { status: 400 },
    );
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID env vars");
    return NextResponse.json(
      { error: "Server konfiqurasiya xətası." },
      { status: 500 },
    );
  }

  const lines = [
    "🛎 Yeni rezervasiya sorğusu",
    `Ad Soyad: ${name}`,
    `Telefon: ${phone}`,
    body?.roomType ? `Otaq növü: ${body.roomType}` : null,
    body?.checkIn ? `Gəliş: ${body.checkIn}` : null,
    body?.checkOut ? `Çıxış: ${body.checkOut}` : null,
    body?.notes?.trim() ? `Qeyd: ${body.notes.trim()}` : null,
  ].filter(Boolean);

  const telegramRes = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n") }),
    },
  );

  if (!telegramRes.ok) {
    const errText = await telegramRes.text();
    console.error("Telegram API error:", errText);
    return NextResponse.json(
      { error: "Bildiriş göndərilə bilmədi." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
