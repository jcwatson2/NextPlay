import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, Switch } from 'react-native';

export default function SettingsScreen() {
  const [soundOn, setSoundOn] = useState(true);
  const [hapticsOn, setHapticsOn] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0b0f19', padding: 24 }}>
      <Text style={{ color: 'white', fontSize: 24, fontWeight: '800', marginBottom: 12 }}>Settings</Text>
      <View style={{ gap: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: 'white' }}>Sound</Text>
          <Switch value={soundOn} onValueChange={setSoundOn} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: 'white' }}>Haptics</Text>
          <Switch value={hapticsOn} onValueChange={setHapticsOn} />
        </View>
      </View>
    </SafeAreaView>
  );
}
