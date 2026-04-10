"use client";

import { useState, useEffect } from "react";

/* ─── Countdown Logic ─── */
function useCountdown(targetDate: Date) {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const diff = targetDate.getTime() - now;
      if (diff <= 0) {
        setDays(0);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
        return;
      }
      setDays(Math.floor(diff / (1000 * 60 * 60 * 24)));
      setHours(Math.floor((diff / (1000 * 60 * 60)) % 24));
      setMinutes(Math.floor((diff / (1000 * 60)) % 60));
      setSeconds(Math.floor((diff / 1000) % 60));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return { days, hours, minutes, seconds };
}

/* ─── Admin Login Modal ─── */
function AdminModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        window.location.href = "/admin";
      } else {
        setError("Mot de passe incorrect");
      }
    } catch {
      setError("Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-8">
          <div className="text-3xl mb-2" style={{ fontFamily: "'Great Vibes', cursive" }}>
            Accès Admin
          </div>
          <p className="text-sm" style={{ color: "rgba(245,240,232,0.5)" }}>
            Entrez le mot de passe administrateur
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe…"
            className="input-wedding mb-4"
            autoFocus
            id="admin-password-input"
          />

          {error && (
            <p className="text-sm mb-4" style={{ color: "#d4a0a0" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-gold w-full"
            disabled={loading}
            id="admin-login-button"
          >
            {loading ? "Connexion…" : "Accéder"}
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 w-full text-center text-sm cursor-pointer bg-transparent border-none"
          style={{ color: "rgba(245,240,232,0.4)" }}
          id="admin-cancel-button"
        >
          Annuler
        </button>
      </div>
    </div>
  );
}

/* ─── Floating Particles ─── */
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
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
  );
}

/* ─── Main Page ─── */
export default function HomePage() {
  const weddingDate = new Date("2025-11-22T15:00:00");
  const { days, hours, minutes, seconds } = useCountdown(weddingDate);
  const [modalOpen, setModalOpen] = useState(false);

  const countdownItems = [
    { value: days, label: "Jours" },
    { value: hours, label: "Heures" },
    { value: minutes, label: "Minutes" },
    { value: seconds, label: "Secondes" },
  ];

  return (
    <main className="hero-bg min-h-screen flex flex-col items-center justify-center relative px-4">
      <Particles />

      {/* ─── Top decorative line ─── */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(201,169,110,0.4), transparent)",
        }}
      />

      {/* ─── Main Content ─── */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Small intro text */}
        <p
          className="opacity-0 animate-fade-in-up text-xs tracking-[6px] uppercase mb-6"
          style={{ color: "var(--color-gold)", animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          Nous nous marions
        </p>

        {/* Ornament */}
        <div className="ornament-divider mb-8 opacity-0 animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
          <span style={{ color: "var(--color-gold)", fontSize: "18px" }}>✦</span>
        </div>

        {/* Names */}
        <h1
          className="opacity-0 animate-fade-in-up mb-4"
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            lineHeight: 1.1,
            animationDelay: "0.4s",
            animationFillMode: "forwards",
          }}
        >
          <span className="gold-gradient-text">Geovana</span>
          <span
            className="block text-xl my-3 tracking-[8px] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", color: "var(--color-gold)", fontWeight: 300 }}
          >
            &
          </span>
          <span className="gold-gradient-text">Paulo</span>
        </h1>

        {/* Date */}
        <div
          className="opacity-0 animate-fade-in-up mb-12"
          style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
        >
          <div className="ornament-divider mb-4">
            <span style={{ color: "var(--color-gold)", fontSize: "10px" }}>◆</span>
          </div>
          <p
            className="text-lg tracking-[4px] uppercase"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, color: "var(--color-gold-light)" }}
          >
            22 Novembre 2025
          </p>
        </div>

        {/* ─── Countdown ─── */}
        <div
          className="opacity-0 animate-fade-in-up mb-16"
          style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
        >
          <div className="glass-card inline-flex gap-1 sm:gap-4 p-4 sm:p-6">
            {countdownItems.map((item, i) => (
              <div key={item.label} className="flex items-center">
                <div className="text-center px-3 sm:px-5">
                  <div
                    className="text-3xl sm:text-5xl font-light mb-1 tabular-nums"
                    style={{ color: "var(--color-gold-light)", fontFamily: "'Inter', sans-serif" }}
                  >
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div
                    className="text-[10px] sm:text-xs tracking-[3px] uppercase"
                    style={{ color: "rgba(201,169,110,0.6)" }}
                  >
                    {item.label}
                  </div>
                </div>
                {i < countdownItems.length - 1 && (
                  <div
                    className="text-2xl sm:text-3xl font-extralight"
                    style={{ color: "rgba(201,169,110,0.3)" }}
                  >
                    :
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ─── Admin Button ─── */}
        <div
          className="opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1s", animationFillMode: "forwards" }}
        >
          <button
            onClick={() => setModalOpen(true)}
            className="btn-outline-gold"
            id="admin-access-button"
          >
            Accès Administrateur
          </button>
        </div>
      </div>

      {/* ─── Bottom decorative line ─── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24"
        style={{
          background:
            "linear-gradient(to top, transparent, rgba(201,169,110,0.4), transparent)",
        }}
      />

      {/* ─── Admin Modal ─── */}
      <AdminModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
