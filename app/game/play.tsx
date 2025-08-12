import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, Pressable } from 'react-native';
import { useGameStore, BatterResult } from '../../state/gameStore';

const BUTTONS: { label: string; result: BatterResult }[] = [
  { label: 'Single', result: 'single' },
  { label: 'Walk', result: 'walk' },
  { label: 'Double', result: 'double' },
  { label: 'Triple', result: 'triple' },
  { label: 'Home Run', result: 'home_run' },
  { label: 'Out/K', result: 'out_first_or_k' },
  { label: 'K Looking/DP', result: 'k_looking_or_dp' },
];

export default function Play() {
  const { roomCode } = useLocalSearchParams<{ roomCode: string }>();
  const room = useGameStore((s) => s.rooms[roomCode]);
  const setBatting = useGameStore((s) => s.setCurrentBattingTeam);
  const apply = useGameStore((s) => s.applyBatterResult);
  const endGame = useGameStore((s) => s.endGame);

  if (!room) return null;

  const currentPlayer = room.lineup[room.currentBatterIndex % room.lineup.length];
  const teamsInRoom = Array.from(
    new Set(Object.values(room.rootingTeamByPlayerId).filter(Boolean))
  ) as string[];

  const canApply = Boolean(room.currentBattingTeam);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {teamsInRoom.map((t) => (
            <Pressable
              key={t}
              onPress={() => setBatting(roomCode, t)}
              style={{
                backgroundColor: room.currentBattingTeam === t ? '#5b8cff' : '#1f2937',
                padding: 8,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: 'white' }}>Batting: {t}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={{ color: 'white', fontSize: 20 }}>Pot: ${room.pot}</Text>
        <Text style={{ color: 'white', fontSize: 16 }}>
          Player: {currentPlayer.name} | Batting Team: {room.currentBattingTeam ?? 'Select above'}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {BUTTONS.map((b) => (
            <Pressable
              key={b.result}
              disabled={!canApply}
              onPress={() => room.currentBattingTeam && apply(roomCode, room.currentBattingTeam, b.result)}
              style={{
                backgroundColor: canApply ? '#1f2937' : '#374151',
                padding: 12,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: 'white' }}>{b.label}</Text>
            </Pressable>
          ))}
        </View>
        <View style={{ marginTop: 16 }}>
          {room.lineup.map((p) => (
            <Text key={p.id} style={{ color: 'white' }}>
              {p.name}: ${p.balance}
            </Text>
          ))}
        </View>
        <Pressable
          onPress={() => {
            endGame(roomCode);
            router.replace({ pathname: '/game/summary', params: { roomCode } });
          }}
          style={{ backgroundColor: '#ef4444', padding: 12, borderRadius: 10, marginTop: 24 }}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>End Game</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
