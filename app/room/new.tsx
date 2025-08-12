import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, TextInput, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useGameStore } from '../../state/gameStore';

export default function NewRoom() {
  const [hostName, setHostName] = useState('');
  const createRoom = useGameStore((s) => s.createRoom);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <View style={{ gap: 12 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '800' }}>Create Game</Text>
        <Text style={{ color: '#d0d4dc' }}>Enter your name to host the room.</Text>
        <TextInput
          value={hostName}
          onChangeText={setHostName}
          placeholder="Your name"
          placeholderTextColor="#9ca3af"
          style={{ backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 10 }}
        />
        <Pressable
          onPress={() => {
            const { roomCode } = createRoom(hostName);
            router.replace({ pathname: '/room/lobby', params: { roomCode } });
          }}
          disabled={!hostName}
          style={{ backgroundColor: hostName ? '#5b8cff' : '#374151', padding: 16, borderRadius: 12 }}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Create</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
