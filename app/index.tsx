import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, Pressable } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#0b0f19' }}>
      <View style={{ gap: 16 }}>
        <Text style={{ color: 'white', fontSize: 28, fontWeight: '800' }}>Mobile Game</Text>
        <Text style={{ color: '#d0d4dc' }}>Prototype scaffold. Choose an option:</Text>

        <Link href="/room" asChild>
          <Pressable style={{ backgroundColor: '#5b8cff', padding: 16, borderRadius: 12 }}>
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Create/Join Game</Text>
          </Pressable>
        </Link>

        <Link href="/leaderboard" asChild>
          <Pressable style={{ backgroundColor: '#1f2937', padding: 16, borderRadius: 12 }}>
            <Text style={{ color: 'white', textAlign: 'center' }}>Leaderboard</Text>
          </Pressable>
        </Link>

        <Link href="/settings" asChild>
          <Pressable style={{ backgroundColor: '#1f2937', padding: 16, borderRadius: 12 }}>
            <Text style={{ color: 'white', textAlign: 'center' }}>Settings</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}
