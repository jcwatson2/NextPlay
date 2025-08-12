import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View } from 'react-native';

interface ScoreEntry {
  name: string;
  score: number;
}

export default function LeaderboardScreen() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    setScores([
      { name: 'You', score: 42 },
      { name: 'Alex', score: 37 },
      { name: 'Sam', score: 30 },
    ]);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <Text style={{ color: 'white', fontSize: 24, fontWeight: '800', marginBottom: 12 }}>Leaderboard</Text>
      <View style={{ gap: 8 }}>
        {scores.map((s, idx) => (
          <View key={idx} style={{ backgroundColor: '#111827', padding: 12, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: 'white' }}>{s.name}</Text>
            <Text style={{ color: 'white', fontWeight: '700' }}>{s.score}</Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}
