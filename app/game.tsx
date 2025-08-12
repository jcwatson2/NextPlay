import { useEffect, useRef, useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GameScreen() {
  const [score, setScore] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(30_000);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeftMs((t) => Math.max(0, t - 100));
    }, 100);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (timeLeftMs === 0 && timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, [timeLeftMs]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <View style={{ gap: 24, flex: 1, justifyContent: 'center' }}>
        <Text style={{ color: 'white', fontSize: 18 }}>Time: {(timeLeftMs / 1000).toFixed(1)}s</Text>
        <Text style={{ color: 'white', fontSize: 48, fontWeight: '800', textAlign: 'center' }}>{score}</Text>
        <Pressable
          onPress={() => setScore((s) => s + 1)}
          disabled={timeLeftMs === 0}
          style={{
            backgroundColor: timeLeftMs === 0 ? '#6b7280' : '#10b981',
            padding: 24,
            borderRadius: 999,
            alignSelf: 'center',
            width: 180,
          }}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>
            {timeLeftMs === 0 ? 'Finished' : 'Tap Me'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
