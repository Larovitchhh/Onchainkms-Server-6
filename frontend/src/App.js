import React, { useEffect, useState } from "react";
import { sdk } from "@farcaster/miniapp-sdk";
import NewThemeWrapper from "./layouts/NewThemeWrapper";

function App() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  // Splash 3 segundos
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Fetch datos reales
  useEffect(() => {
    fetch("https://onchainkms.baseminiapps.com/api/ranking")
      .then((res) => res.json())
      .then(async (data) => {
        let items = [];
        if (Array.isArray(data)) {
          items = data;
        } else if (Array.isArray(data.ranking)) {
          items = data.ranking;
        } else if (data && typeof data === "object") {
          items = Object.entries(data).map(([user, kms]) => {
            if (kms && typeof kms === "object" && ("athlete" in kms || "distance_km" in kms)) {
              return kms;
            }
            return { athlete: user, distance_km: Number(kms) || 0 };
          });
        }
        setRanking(items);
        setLoading(false);

        try {
          if (sdk?.ready && typeof sdk.ready === "function") await sdk.ready();
          if (sdk?.actions?.ready && typeof sdk.actions.ready === "function") await sdk.actions.ready();
        } catch (err) {
          console.error("Error SDK:", err);
        }
      })
      .catch((err) => {
        console.error("Error al cargar ranking:", err);
        setLoading(false);
      });
  }, []);

  // Splash screen
  if (showSplash) {
    return (
      <NewThemeWrapper>
        <div className="flex flex-col items-center justify-center h-screen text-center fade-in">
          <img
            src="/logo.png"
            alt="OnchainKMS Logo"
            className="h-48 w-auto animate-float animate-glow drop-shadow-[0_0_35px_rgba(0,82,255,0.9)]"
          />
        </div>
      </NewThemeWrapper>
    );
  }

  // Cargando
  if (loading) {
    return (
      <NewThemeWrapper>
        <div className="card-glass p-6 text-center">
          <img
            src="/logo.png"
            alt="OnchainKMS Logo"
            className="h-32 w-auto mx-auto animate-glow"
          />
          <p className="text-textSecondary mt-3">Cargando ranking...</p>
        </div>
      </NewThemeWrapper>
    );
  }

  // Ranking
  return (
    <NewThemeWrapper>
      <div className="flex flex-col items-center justify-center mb-6">
        <img
          src="/logo.png"
          alt="OnchainKMS Logo"
          className="h-28 w-auto animate-float animate-glow drop-shadow-[0_0_25px_rgba(0,82,255,0.8)] mb-4"
        />
      </div>

      <div className="card-glass p-6 text-center">
        <ul className="space-y-3">
          {ranking.map((entry, idx) => {
            const athlete = entry.athlete ?? entry.name ?? entry.user ?? `Usuario ${idx + 1}`;
            const kms = Number(entry.distance_km ?? entry.kms ?? entry.value ?? 0);
            const xp = entry.xp ?? Math.floor(kms * 10);

            return (
              <li
                key={athlete + idx}
                className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
              >
                <span className="text-textPrimary flex items-center gap-2">
                  {idx === 0 && "🥇"}
                  {idx === 1 && "🥈"}
                  {idx === 2 && "🥉"}
                  {athlete}
                </span>
                <div className="flex flex-col items-end">
                  <span className="text-baseBlueLight font-semibold">
                    {kms.toFixed(2)} km
                  </span>
                  <div className="w-24 bg-white/10 rounded-full h-2 mt-1">
                    <div
                      className="xp-bar"
                      style={{
                        width: `${Math.min((xp / 1000) * 100, 100)}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-xpGold text-sm font-mono mt-1">
                    {xp} XP
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </NewThemeWrapper>
  );
}

export default App;
