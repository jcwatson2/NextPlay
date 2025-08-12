import Constants from 'expo-constants';

const { key, host } = (Constants.expoConfig?.extra as any)?.rapid ?? {};

async function request(path: string, params: Record<string, any> = {}) {
  const url = new URL(`https://${host}${path}`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.append(k, String(v));
  });
  const res = await fetch(url.toString(), {
    headers: {
      'x-rapidapi-key': key,
      'x-rapidapi-host': host,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return res.json();
}

export async function getTeams() {
  return request('/getMLBTeams');
}

export async function getScheduleByDate(yyyymmdd: string) {
  return request('/getMLBSchedule', { gameDate: yyyymmdd });
}

export async function getGameStats(gameId: string) {
  return request('/getMLBGameStats', { gameID: gameId });
}

export async function getPlayByPlay(gameId: string) {
  // Exact endpoint name may vary; adjust if docs specify a different path
  return request('/getMLBPlayByPlay', { gameID: gameId });
}
