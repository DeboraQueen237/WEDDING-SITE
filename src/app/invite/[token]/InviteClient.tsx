"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

interface InviteGuest {
  id: string;
  name: string;
  confirmed: boolean;
  qrToken: string;
  tableNumber: number | null;
}

export default function InviteClient({ guest }: { guest: InviteGuest }) {
  const [confirmed, setConfirmed] = useState(guest.confirmed);
  const [loading, setLoading] = useState(false);
  const [justConfirmed, setJustConfirmed] = useState(false);

  const inviteUrl = typeof window !== "undefined"
    ? `${window.location.origin}/invite/${guest.qrToken}`
    : "";

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/confirm/${guest.qrToken}`, {
        method: "POST",
      });

      if (res.ok) {
        setConfirmed(true);
        setJustConfirmed(true);
      }
    } catch {
      console.error("Failed to confirm");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="hero-bg min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: `rgba(201, 169, 110, ${Math.random() * 0.3 + 0.1})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 6 + 4}s`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-lg mx-auto w-full">
        {/* Header */}
        <p
          className="text-xs tracking-[6px] uppercase mb-4 animate-fade-in-up"
          style={{ color: "var(--color-gold)", animationDelay: "0.1s", animationFillMode: "forwards", opacity: 0 }}
        >
          Vous êtes invité(e)
        </p>

        <div className="ornament-divider mb-6 animate-fade-in" style={{ animationDelay: "0.2s", animationFillMode: "forwards", opacity: 0 }}>
          <span style={{ color: "var(--color-gold)", fontSize: "18px" }}>✦</span>
        </div>

        <h1
          className="mb-2 animate-fade-in-up"
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            animationDelay: "0.3s",
            animationFillMode: "forwards",
            opacity: 0,
          }}
        >
          <span className="gold-gradient-text">Geovana & Paulo</span>
        </h1>

        <p
          className="text-sm tracking-[3px] uppercase mb-8 animate-fade-in-up"
          style={{
            color: "var(--color-gold-light)",
            fontWeight: 300,
            animationDelay: "0.4s",
            animationFillMode: "forwards",
            opacity: 0,
          }}
        >
          22 Novembre 2025
        </p>

        {/* Guest Card */}
        <div
          className="glass-card-light p-8 mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards", opacity: 0 }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-4"
            style={{ color: "rgba(201,169,110,0.6)" }}
          >
            Invitation de
          </p>
          <h2
            className="text-3xl mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--color-gold-light)" }}
          >
            {guest.name}
          </h2>

          {guest.tableNumber && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(201,169,110,0.1)", border: "1px solid rgba(201,169,110,0.2)" }}>
              <span className="text-xs uppercase tracking-widest" style={{ color: "rgba(201,169,110,0.6)" }}>
                Table
              </span>
              <span className="font-semibold" style={{ color: "var(--color-gold-light)" }}>
                {guest.tableNumber}
              </span>
            </div>
          )}

          {/* QR Code */}
          <div className="flex justify-center mb-6">
            <div className="qr-card">
              <QRCodeSVG
                value={inviteUrl}
                size={160}
                bgColor="#ffffff"
                fgColor="#2d2d2d"
                level="M"
              />
            </div>
          </div>

          <p className="text-xs" style={{ color: "rgba(245,240,232,0.3)" }}>
            Scannez pour accéder à cette invitation
          </p>
        </div>

        {/* Confirmation Section */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.7s", animationFillMode: "forwards", opacity: 0 }}
        >
          {confirmed ? (
            <div className="glass-card p-6">
              <div className="text-4xl mb-3">{justConfirmed ? "🎉" : "✓"}</div>
              <h3
                className="text-xl mb-2"
                style={{ fontFamily: "'Playfair Display', serif", color: "#b8d4a8" }}
              >
                {justConfirmed ? "Merci !" : "Présence Confirmée"}
              </h3>
              <p className="text-sm" style={{ color: "rgba(245,240,232,0.5)" }}>
                {justConfirmed
                  ? "Votre présence a été confirmée avec succès. Nous avons hâte de vous voir !"
                  : "Vous avez déjà confirmé votre présence. Nous vous attendons avec impatience !"}
              </p>
            </div>
          ) : (
            <button
              onClick={handleConfirm}
              className="btn-gold text-base px-10 py-4"
              disabled={loading}
              style={{ fontSize: "14px" }}
              id="confirm-presence-button"
            >
              {loading ? "Confirmation…" : "Je confirme ma présence"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
