import React, { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';

function App() {
  // Usamos un array por defecto (más seguro para map())
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar ranking desde backend (Nginx proxy /api/ranking)
    fetch('/api/ranking')
      .then(res => res.json())
      .then(async (data) => {
        try {
          // Normalizar estructura de datos: soportamos varias formas
          let items = [];
          if (Array.isArray(data)) {
            items = data;
          } else if (Array.isArray(data.ranking)) {
            items = data.ranking;
          } else if (data && typeof data === 'object') {
            // Si recibes un objeto { user: kms, ... } lo convertimos
            items = Object.entries(data).map(([user, kms]) => {
              // compat con { athlete, distance_km } o pares user:kms
              if (kms && typeof kms === 'object' && ('athlete' in kms || 'distance_km' in kms)) {
                return kms;
              }
              return { athlete: user, distance_km: Number(kms) || 0 };
            });
          }

          setRanking(items);
          setLoading(false);

          // Avisar al host Farcaster/Base que la app está lista
          try {
            console.log('🟢 Llamando sdk.ready() y sdk.actions.ready() si están disponibles...');
            if (sdk?.ready && typeof sdk.ready === 'function') {
              await sdk.ready();
            }
            if (sdk?.actions?.ready && typeof sdk.actions.ready === 'function') {
              await sdk.actions.ready();
              console.log('✅ sdk.actions.ready() llamado correctamente.');
            } else {
              console.warn('⚠️ sdk.actions.ready no está disponible.');
            }
          } catch (err) {
            console.error('❌ Error llamando métodos del SDK:', err);
          }
        } catch (err) {
          console.error('❌ Error procesando ranking:', err);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('❌ Error al cargar ranking:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Cargando ranking...</div>;

  return (
    <div>
      <h1>Ranking KMs OnChainkms</h1>
      <ul>
        {ranking.map((entry, idx) => {
          // entry puede ser { athlete, distance_km } o un par [user,kms]
          const athlete = entry.athlete ?? entry.name ?? entry.user ?? `Usuario ${idx+1}`;
          const kms = Number(entry.distance_km ?? entry.kms ?? entry.value ?? 0);
          return (
            <li key={athlete + idx}>
              {athlete}: {Number.isFinite(kms) ? kms.toFixed(2) : '0.00'} km
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
