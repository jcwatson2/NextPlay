import { Link, router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, Pressable, FlatList, TextInput } from 'react-native';
import { useGameStore } from '../../state/gameStore';
import React from 'react';

export default function Lobby() {
  const { roomCode } = useLocalSearchParams<{ roomCode: string }>();
  const room = useGameStore((s) => s.rooms[roomCode]);
  const startGame = useGameStore((s) => s.startGame);
  const [gameId, setGameId] = React.useState('');

  if (!room) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
        <Text style={{ color: 'white' }}>Room not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <View style={{ gap: 12, flex: 1 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '800' }}>Room {roomCode}</Text>
        <Text style={{ color: '#d0d4dc' }}>Invite friends with this code.</Text>
        <Text style={{ color: 'white', marginTop: 8, fontWeight: '700' }}>Line-up</Text>
        <FlatList
          data={room.lineup}
          keyExtractor={(p) => p.id}
          renderItem={({ item, index }) => (
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }}>
              <Text style={{ color: 'white' }}>{index + 1}. {item.name}</Text>
              <Text style={{ color: '#9ca3af' }}>{item.teamPreference ?? 'No team yet'}</Text>
            </View>
          )}
        />
        <Link href={{ pathname: '/auth/team', params: { roomCode } }} asChild>
          <Pressable style={{ backgroundColor: '#1f2937', padding: 12, borderRadius: 10 }}>
            <Text style={{ color: 'white', textAlign: 'center' }}>Select Team</Text>
          </Pressable>
        </Link>
        <Pressable
          onPress={() => {
            startGame(roomCode);
            router.replace({ pathname: '/game/play', params: { roomCode } });
          }}
          style={{ backgroundColor: '#5b8cff', padding: 16, borderRadius: 12 }}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Start Game</Text>
        </Pressable>

        <View style={{ gap: 8 }}>
          <Text style={{ color: 'white' }}>Enter gameId</Text>
          <TextInput
            value={gameId}
            onChangeText={setGameId}
            placeholder="e.g. 20250812-ABC"
            placeholderTextColor="#9ca3af"
            style={{ backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 10 }}
          />
          <Pressable
            onPress={() => router.push({ pathname: '/game/live', params: { roomCode, gameId } })}
            style={{ backgroundColor: gameId ? '#1f2937' : '#374151', padding: 12, borderRadius: 10 }}
            disabled={!gameId}
          >
            <Text style={{ color: 'white', textAlign: 'center' }}>Attach Live MLB</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
