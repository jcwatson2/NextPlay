import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, Pressable, FlatList } from 'react-native';
import { useGameStore } from '../../state/gameStore';

const TEAMS = ['Yankees','Red Sox','Dodgers','Cubs','Giants','Mets'];

export default function TeamSelect() {
  const { roomCode } = useLocalSearchParams<{ roomCode: string }>();
  const setTeam = useGameStore((s) => s.setTeam);
  const meId = useGameStore((s) => s.meId);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <Text style={{ color: 'white', fontSize: 24, fontWeight: '800', marginBottom: 12 }}>Select Team</Text>
      <FlatList
        data={TEAMS}
        keyExtractor={(t) => t}
        renderItem={({ item }) => (
          <Pressable onPress={() => setTeam(roomCode, meId!, item)} style={{ backgroundColor: '#1f2937', padding: 16, borderRadius: 12, marginBottom: 8 }}>
            <Text style={{ color: 'white' }}>{item}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
