import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, Pressable, TextInput } from 'react-native';
import { useState } from 'react';

export default function Rooms() {
  const [code, setCode] = useState('');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <View style={{ gap: 16 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '800' }}>Call Up Friends</Text>
        <Link href="/room/new" asChild>
          <Pressable style={{ backgroundColor: '#5b8cff', padding: 16, borderRadius: 12 }}>
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Create Game</Text>
          </Pressable>
        </Link>

        <View style={{ gap: 8 }}>
          <Text style={{ color: 'white' }}>Join with code</Text>
          <TextInput
            value={code}
            onChangeText={setCode}
            placeholder="Enter code"
            placeholderTextColor="#9ca3af"
            style={{ backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 10 }}
          />
          <Link href={{ pathname: '/room/join', params: { code } }} asChild>
            <Pressable disabled={!code} style={{ backgroundColor: code ? '#1f2937' : '#374151', padding: 12, borderRadius: 10 }}>
              <Text style={{ color: 'white', textAlign: 'center' }}>Join</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
