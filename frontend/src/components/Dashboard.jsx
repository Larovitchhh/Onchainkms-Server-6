import React from "react";

const XPBar = ({ progress }) => (
  <div className="w-full bg-gray-800 rounded-full h-3">
    <div
      className="xp-bar"
      style={{ width: `${progress}%` }}
    ></div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="card-glass p-6">
        <h1 className="text-2xl font-bold text-baseBlue">OnchainKMS Dashboard</h1>
        <p className="text-textSecondary mt-2">
          Tu progreso en Base Network y tus logros onchain.
        </p>
      </div>

      <div className="card-glass p-6">
        <h2 className="text-xl font-semibold mb-3">Puntos XP</h2>
        <XPBar progress={72} />
      </div>

      <div className="card-glass p-6">
        <h2 className="text-xl font-semibold mb-3">Clasificación</h2>
        <ul className="space-y-2">
          <li className="flex justify-between"><span>#1 @larovitch</span><span>1450 XP</span></li>
          <li className="flex justify-between"><span>#2 @strava_runner</span><span>1320 XP</span></li>
          <li className="flex justify-between"><span>#3 @onchainfan</span><span>980 XP</span></li>
        </ul>
      </div>

      <button className="btn-base">Sincronizar con Base</button>
    </div>
  );
}
