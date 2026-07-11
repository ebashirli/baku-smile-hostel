"use client";

import { useState, type FormEvent } from "react";
import { reservationRoomOptions } from "@/lib/data";

type Status = "idle" | "submitting" | "success" | "error";

export default function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name") as string,
      phone: data.get("phone") as string,
      roomType: data.get("roomType") as string,
      checkIn: data.get("checkIn") as string,
      checkOut: data.get("checkOut") as string,
      notes: data.get("notes") as string,
    };

    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setErrorMessage(body?.error ?? "Xəta baş verdi. Yenidən cəhd edin.");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage("Xəta baş verdi. Yenidən cəhd edin.");
      setStatus("error");
    }
  }

  return (
    <div className="form-card" id="reservation">
      <h3>Rezervasiya üçün yazın</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="fg">
            <label htmlFor="name">Ad Soyad</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Adınız"
              required
            />
          </div>
          <div className="fg">
            <label htmlFor="phone">Telefon / WhatsApp</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+994 XX XXX XX XX"
              required
            />
          </div>
        </div>
        <div className="fg">
          <label htmlFor="roomType">Otaq növü</label>
          <select
            id="roomType"
            name="roomType"
            defaultValue={reservationRoomOptions[0]}
          >
            {reservationRoomOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="fg">
            <label htmlFor="checkIn">Gəliş</label>
            <input id="checkIn" name="checkIn" type="date" />
          </div>
          <div className="fg">
            <label htmlFor="checkOut">Çıxış</label>
            <input id="checkOut" name="checkOut" type="date" />
          </div>
        </div>
        <div className="fg">
          <label htmlFor="notes">Qeyd</label>
          <textarea
            id="notes"
            name="notes"
            placeholder="Əlavə qeydləriniz..."
          />
        </div>
        <button
          className="form-submit"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Göndərilir..." : "Rezervasiya et →"}
        </button>
        {status === "success" && (
          <div className="form-status success">
            Sorğunuz göndərildi! Tezliklə sizinlə əlaqə saxlayacağıq.
          </div>
        )}
        {status === "error" && (
          <div className="form-status error">{errorMessage}</div>
        )}
      </form>
    </div>
  );
}
