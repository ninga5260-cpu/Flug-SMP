import { useState, useEffect } from "react";

export interface ServerStatus {
  online: boolean;
  players: { online: number; max: number } | null;
  loading: boolean;
  error: boolean;
}

export function useServerStatus(ip: string): ServerStatus {
  const [status, setStatus] = useState<ServerStatus>({
    online: false,
    players: null,
    loading: true,
    error: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function check() {
      try {
        const res = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(ip)}`, {
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) throw new Error("bad response");
        const data = await res.json();
        if (!cancelled) {
          setStatus({
            online: !!data.online,
            players: data.online && data.players ? { online: data.players.online, max: data.players.max } : null,
            loading: false,
            error: false,
          });
        }
      } catch {
        if (!cancelled) {
          setStatus({ online: false, players: null, loading: false, error: true });
        }
      }
    }

    check();
    const interval = setInterval(check, 60_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [ip]);

  return status;
}
