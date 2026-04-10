"use client";

import { useState, useEffect, useCallback } from "react";
import { QRCodeSVG } from "qrcode.react";

/* ─── Types ─── */
interface Guest {
  id: string;
  name: string;
  email: string | null;
  tableNumber: number | null;
  confirmed: boolean;
  qrToken: string;
  createdAt: string;
}

/* ─── Add Guest Modal ─── */
function AddGuestModal({
  open,
  onClose,
  onAdded,
}: {
  open: boolean;
  onClose: () => void;
  onAdded: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, tableNumber }),
      });

      if (res.ok) {
        setName("");
        setEmail("");
        setTableNumber("");
        onAdded();
        onClose();
      } else {
        const data = await res.json();
        setError(data.error || "Erreur lors de l'ajout");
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
          <div
            className="text-3xl mb-2"
            style={{ fontFamily: "'Great Vibes', cursive", color: "var(--color-gold-light)" }}
          >
            Nouvel Invité
          </div>
          <p className="text-sm" style={{ color: "rgba(245,240,232,0.5)" }}>
            Ajoutez un invité à la liste
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "var(--color-gold)" }}>
              Nom complet *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ex: Marie Dupont"
              className="input-wedding"
              required
              id="guest-name-input"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "var(--color-gold)" }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ex: marie@email.com"
              className="input-wedding"
              id="guest-email-input"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "var(--color-gold)" }}>
              Numéro de Table
            </label>
            <input
              type="number"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder="ex: 5"
              className="input-wedding"
              min="1"
              id="guest-table-input"
            />
          </div>

          {error && (
            <p className="text-sm" style={{ color: "#d4a0a0" }}>
              {error}
            </p>
          )}

          <button type="submit" className="btn-gold w-full mt-2" disabled={loading} id="guest-submit-button">
            {loading ? "Ajout en cours…" : "Ajouter l'invité"}
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 w-full text-center text-sm cursor-pointer bg-transparent border-none"
          style={{ color: "rgba(245,240,232,0.4)" }}
          id="guest-cancel-button"
        >
          Annuler
        </button>
      </div>
    </div>
  );
}

/* ─── QR Code Modal ─── */
function QRModal({
  guest,
  onClose,
}: {
  guest: Guest | null;
  onClose: () => void;
}) {
  if (!guest) return null;

  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const inviteUrl = `${appUrl}/invite/${guest.qrToken}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "420px" }}>
        <div className="text-center mb-6">
          <div
            className="text-2xl mb-1"
            style={{ fontFamily: "'Great Vibes', cursive", color: "var(--color-gold-light)" }}
          >
            {guest.name}
          </div>
          <p className="text-xs" style={{ color: "rgba(245,240,232,0.5)" }}>
            QR Code d&apos;invitation
          </p>
        </div>

        <div className="flex justify-center mb-6">
          <div className="qr-card">
            <QRCodeSVG
              value={inviteUrl}
              size={200}
              bgColor="#ffffff"
              fgColor="#2d2d2d"
              level="M"
              includeMargin={false}
            />
          </div>
        </div>

        <div className="glass-card p-3 mb-6">
          <p className="text-xs break-all text-center" style={{ color: "rgba(245,240,232,0.6)" }}>
            {inviteUrl}
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigator.clipboard.writeText(inviteUrl)}
            className="btn-outline-gold flex-1 text-xs"
            id="copy-link-button"
          >
            Copier le lien
          </button>
          <button onClick={onClose} className="btn-gold flex-1 text-xs" id="qr-close-button">
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Stat Card Component ─── */
function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: number;
  icon: string;
  color: string;
}) {
  return (
    <div className="stat-card">
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
          style={{ background: `${color}20`, border: `1px solid ${color}40` }}
        >
          {icon}
        </div>
        <span
          className="text-xs uppercase tracking-widest"
          style={{ color: "rgba(245,240,232,0.5)" }}
        >
          {label}
        </span>
      </div>
      <div className="text-4xl font-light" style={{ color, fontFamily: "'Inter', sans-serif" }}>
        {value}
      </div>
    </div>
  );
}

/* ─── Admin Dashboard ─── */
export default function AdminPage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [qrGuest, setQrGuest] = useState<Guest | null>(null);
  const [authError, setAuthError] = useState(false);

  const fetchGuests = useCallback(async () => {
    try {
      const res = await fetch("/api/guests");
      if (res.status === 401) {
        setAuthError(true);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data)) {
        setGuests(data);
      } else {
        console.error("API returned non-array data:", data);
        setGuests([]);
      }
    } catch (error) {
      console.error("Failed to fetch guests:", error);
      setGuests([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGuests();
  }, [fetchGuests]);

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer cet invité ?")) return;

    try {
      await fetch(`/api/guests/${id}`, { method: "DELETE" });
      fetchGuests();
    } catch {
      console.error("Failed to delete guest");
    }
  };

  // Redirect to home if not authenticated
  if (authError) {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
    return null;
  }

  const totalGuests = guests.length;
  const confirmedGuests = guests.filter((g) => g.confirmed).length;
  const pendingGuests = totalGuests - confirmedGuests;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* ─── Header ─── */}
      <header
        className="border-b px-6 py-5 flex items-center justify-between"
        style={{ borderColor: "rgba(201,169,110,0.15)" }}
      >
        <div className="flex items-center gap-4">
          <a
            href="/"
            className="text-sm no-underline"
            style={{ color: "rgba(245,240,232,0.4)" }}
            id="back-home-link"
          >
            ← Retour
          </a>
          <div
            className="w-px h-6"
            style={{ background: "rgba(201,169,110,0.2)" }}
          />
          <h1
            className="text-2xl"
            style={{ fontFamily: "'Great Vibes', cursive", color: "var(--color-gold-light)" }}
          >
            Tableau de Bord
          </h1>
        </div>
        <button
          onClick={() => setAddModalOpen(true)}
          className="btn-gold text-xs"
          id="add-guest-button"
        >
          + Ajouter un invité
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* ─── Stats ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <StatCard label="Total Invités" value={totalGuests} icon="👥" color="#c9a96e" />
          <StatCard label="Confirmés" value={confirmedGuests} icon="✓" color="#9caa8e" />
          <StatCard label="En Attente" value={pendingGuests} icon="⏳" color="#d4a0a0" />
        </div>

        {/* ─── Guest Table ─── */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-5 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(201,169,110,0.1)" }}>
            <h2
              className="text-lg font-medium"
              style={{ color: "var(--color-gold-light)" }}
            >
              Liste des Invités
            </h2>
            <span className="text-xs" style={{ color: "rgba(245,240,232,0.4)" }}>
              {totalGuests} invité{totalGuests !== 1 ? "s" : ""}
            </span>
          </div>

          {loading ? (
            <div className="p-20 text-center">
              <div
                className="inline-block w-8 h-8 border-2 rounded-full animate-spin"
                style={{
                  borderColor: "rgba(201,169,110,0.2)",
                  borderTopColor: "var(--color-gold)",
                }}
              />
              <p className="mt-4 text-sm" style={{ color: "rgba(245,240,232,0.4)" }}>
                Chargement…
              </p>
            </div>
          ) : guests.length === 0 ? (
            <div className="p-20 text-center">
              <div className="text-4xl mb-4 opacity-30">💌</div>
              <p className="text-sm mb-4" style={{ color: "rgba(245,240,232,0.4)" }}>
                Aucun invité pour le moment
              </p>
              <button
                onClick={() => setAddModalOpen(true)}
                className="btn-outline-gold text-xs"
                id="add-first-guest-button"
              >
                Ajouter le premier invité
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Table</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {guests.map((guest) => (
                    <tr key={guest.id}>
                      <td className="font-medium">{guest.name}</td>
                      <td style={{ color: "rgba(245,240,232,0.5)" }}>
                        {guest.email || "—"}
                      </td>
                      <td>
                        {guest.tableNumber ? (
                          <span
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold"
                            style={{
                              background: "rgba(201,169,110,0.1)",
                              border: "1px solid rgba(201,169,110,0.2)",
                              color: "var(--color-gold-light)",
                            }}
                          >
                            {guest.tableNumber}
                          </span>
                        ) : (
                          <span style={{ color: "rgba(245,240,232,0.3)" }}>—</span>
                        )}
                      </td>
                      <td>
                        <span className={`badge ${guest.confirmed ? "badge-confirmed" : "badge-pending"}`}>
                          {guest.confirmed ? "Confirmé" : "En attente"}
                        </span>
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setQrGuest(guest)}
                            className="cursor-pointer bg-transparent border rounded-lg px-3 py-1.5 text-xs transition-all hover:bg-opacity-10"
                            style={{
                              borderColor: "rgba(201,169,110,0.3)",
                              color: "var(--color-gold)",
                            }}
                            title="Voir QR Code"
                            id={`qr-button-${guest.id}`}
                          >
                            QR
                          </button>
                          <button
                            onClick={() => handleDelete(guest.id)}
                            className="cursor-pointer bg-transparent border rounded-lg px-3 py-1.5 text-xs transition-all hover:bg-opacity-10"
                            style={{
                              borderColor: "rgba(212,160,160,0.3)",
                              color: "var(--color-rose)",
                            }}
                            title="Supprimer"
                            id={`delete-button-${guest.id}`}
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* ─── Modals ─── */}
      <AddGuestModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdded={fetchGuests}
      />
      <QRModal guest={qrGuest} onClose={() => setQrGuest(null)} />
    </div>
  );
}
