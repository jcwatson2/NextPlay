import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View } from 'react-native';
import { useGameStore } from '../../state/gameStore';

export default function Summary() {
  const { roomCode } = useLocalSearchParams<{ roomCode: string }>();
  const room = useGameStore((s) => s.rooms[roomCode]);
  if (!room) return null;
  const sorted = [...room.lineup].sort((a, b) => b.balance - a.balance);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <Text style={{ color: 'white', fontSize: 24, fontWeight: '800', marginBottom: 12 }}>Final Results</Text>
      <Text style={{ color: '#9ca3af', marginBottom: 8 }}>Leftover pot awarded to: {room.leastWinnerIdAtEnd ? (room.lineup.find(p => p.id === room.leastWinnerIdAtEnd)?.name ?? 'Unknown') : 'N/A'}</Text>
      <View style={{ gap: 8 }}>
        {sorted.map((p) => (
          <View key={p.id} style={{ backgroundColor: '#111827', padding: 12, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: 'white' }}>{p.name}</Text>
            <Text style={{ color: 'white', fontWeight: '700' }}>${p.balance}</Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}
