import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, TextInput, Pressable } from 'react-native';
import { useState, useEffect } from 'react';
import { useGameStore } from '../../state/gameStore';

export default function JoinRoom() {
  const params = useLocalSearchParams<{ code?: string }>();
  const [roomCode, setRoomCode] = useState(params.code ?? '');
  const [playerName, setPlayerName] = useState('');
  const joinRoom = useGameStore((s) => s.joinRoom);

  useEffect(() => {
    if (params.code) setRoomCode(String(params.code));
  }, [params.code]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <View style={{ gap: 12 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '800' }}>Join Game</Text>
        <TextInput
          value={roomCode}
          onChangeText={setRoomCode}
          placeholder="Room code"
          placeholderTextColor="#9ca3af"
          style={{ backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 10 }}
        />
        <TextInput
          value={playerName}
          onChangeText={setPlayerName}
          placeholder="Your name"
          placeholderTextColor="#9ca3af"
          style={{ backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 10 }}
        />
        <Pressable
          onPress={() => {
            const ok = joinRoom(roomCode, playerName);
            if (ok) router.replace({ pathname: '/room/lobby', params: { roomCode } });
          }}
          disabled={!roomCode || !playerName}
          style={{ backgroundColor: roomCode && playerName ? '#5b8cff' : '#374151', padding: 16, borderRadius: 12 }}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Join</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
