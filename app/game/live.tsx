import { useEffect, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, ActivityIndicator, Pressable } from 'react-native';
import { getPlayByPlay } from '../../services/mlbApi';
import { useGameStore, BatterResult } from '../../state/gameStore';

function mapEventToResult(evt: any): BatterResult | null {
  const desc = String(evt?.event ?? evt?.description ?? '').toLowerCase();
  if (desc.includes('home run')) return 'home_run';
  if (desc.includes('triple')) return 'triple';
  if (desc.includes('double')) return 'double';
  if (desc.includes('single')) return 'single';
  if (desc.includes('walk')) return 'walk';
  if (desc.includes('strikeout looking') || desc.includes('struck out looking') || desc.includes('double play')) return 'k_looking_or_dp';
  if (desc.includes('strikeout') || desc.includes('out at 1st') || desc.includes('grounded out') || desc.includes('flied out')) return 'out_first_or_k';
  return null;
}

export default function LiveAttach() {
  const { roomCode, gameId } = useLocalSearchParams<{ roomCode: string; gameId: string }>();
  const apply = useGameStore((s) => s.applyBatterResult);
  const setBatting = useGameStore((s) => s.setCurrentBattingTeam);

  const [loading, setLoading] = useState(false);
  const lastEventIdRef = useRef<string | number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const t = setInterval(async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getPlayByPlay(gameId);
        // Adjust according to actual API structure
        const plays: any[] = data?.body?.plays ?? data?.plays ?? [];
        if (plays.length > 0) {
          const latest = plays[plays.length - 1];
          const eventId = latest?.id ?? latest?.playId ?? `${plays.length}`;
          if (eventId !== lastEventIdRef.current) {
            lastEventIdRef.current = eventId;
            const battingTeamCode = latest?.battingTeam ?? latest?.offenseTeam?.code ?? latest?.offenseTeam ?? '';
            if (battingTeamCode) setBatting(roomCode, String(battingTeamCode));
            const mapped = mapEventToResult(latest);
            if (mapped) apply(roomCode, String(battingTeamCode), mapped);
          }
        }
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message ?? 'Failed to fetch');
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }, 5000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [roomCode, gameId]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <View style={{ gap: 12 }}>
        <Text style={{ color: 'white', fontSize: 20, fontWeight: '800' }}>Live MLB Attach</Text>
        <Text style={{ color: '#9ca3af' }}>Game: {gameId}</Text>
        {loading && <ActivityIndicator color="#5b8cff" />}
        {error && <Text style={{ color: '#f87171' }}>{error}</Text>}
        <Pressable onPress={() => lastEventIdRef.current = null} style={{ backgroundColor: '#1f2937', padding: 10, borderRadius: 8 }}>
          <Text style={{ color: 'white' }}>Reset Event Cursor</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
