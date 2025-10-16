import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export const PaywallModal: React.FC<{ visible?: boolean; onClose?: () => void }> = ({ visible, onClose }) => {
  if (!visible) return null;
  return (
    <View style={{ position: 'absolute', inset: 0 as any, backgroundColor: 'rgba(0,0,0,0.8)', padding: 24, justifyContent: 'center' }}>
      <View style={{ backgroundColor: '#111', borderRadius: 16, padding: 20 }}>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>Don't stop your story here.</Text>
        <Text style={{ color: '#ccc', marginTop: 6 }}>Your Spark streak is glowing — keep it alive.</Text>
        <View style={{ height: 12 }} />
        <View style={{ backgroundColor: '#222', borderRadius: 8, padding: 12 }}>
          <Text style={{ color: '#fff' }}>Spark+ — 3 Sparks/day, Unlimited chat, XP +2x</Text>
        </View>
        <View style={{ height: 12 }} />
        <TouchableOpacity style={{ backgroundColor: '#ff4dd2', padding: 12, borderRadius: 10 }}>
          <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '700' }}>Try 7 days for ₹29</Text>
        </TouchableOpacity>
        <View style={{ height: 8 }} />
        <TouchableOpacity onPress={onClose}>
          <Text style={{ color: '#aaa', textAlign: 'center' }}>Maybe later</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
