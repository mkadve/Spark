import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

const RewardCard: React.FC<{ title: string; subtitle: string; cta: string }> = ({ title, subtitle, cta }) => (
  <View style={{ width: 240, marginRight: 12, backgroundColor: '#1a1a1a', borderRadius: 12, padding: 12 }}>
    <Text style={{ color: '#fff', fontWeight: '800' }}>{title}</Text>
    <Text style={{ color: '#bbb', marginTop: 4 }}>{subtitle}</Text>
    <TouchableOpacity style={{ marginTop: 10, backgroundColor: '#ff8c00', padding: 10, borderRadius: 8 }}>
      <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '700' }}>{cta}</Text>
    </TouchableOpacity>
  </View>
);

export const RewardStore: React.FC = () => {
  return (
    <View style={{ paddingVertical: 12 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 8 }}>Rewards</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <RewardCard title="Re‑Spark" subtitle="Reconnect an expired match" cta="₹19 or 190 coins" />
        <RewardCard title="MoodSkin" subtitle="Animated profile theme" cta="₹29 or 290 coins" />
        <RewardCard title="XP Boost 24h" subtitle="3× progression boost" cta="₹39 or 390 coins" />
      </ScrollView>
    </View>
  );
};
