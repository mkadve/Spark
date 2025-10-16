import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import type { PricingEntry, Currency } from '@spark/pricing';
import { currencyToFlag } from '../utils/locale';

export const SubscriptionScreen: React.FC = () => {
  const [pricing, setPricing] = useState<PricingEntry[]>([]);
  const [currency, setCurrency] = useState<Currency>('INR');

  useEffect(() => {
    fetch('http://localhost:4000/pricing')
      .then((r) => r.json())
      .then((json) => {
        setPricing(json.tiers);
        setCurrency(json.currency);
      })
      .catch(() => {});
  }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700', marginBottom: 8 }}>Upgrade</Text>
      <Text style={{ color: '#888', marginBottom: 16 }}>Price auto-adjusted for your country</Text>
      {pricing.map((p) => (
        <View key={p.planId} style={{ padding: 16, borderRadius: 12, backgroundColor: '#1a1a1a', marginBottom: 12 }}>
          <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>{p.planId}</Text>
          <Text style={{ color: '#ffd700', fontSize: 16, marginTop: 4 }}>{p.display}/month</Text>
          <TouchableOpacity style={{ marginTop: 10, backgroundColor: '#ff4dd2', padding: 12, borderRadius: 8 }}>
            <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}>Upgrade</Text>
          </TouchableOpacity>
        </View>
      ))}
      <Text style={{ color: '#aaa', marginTop: 12 }}>Price auto-adjusted for your region {currencyToFlag(currency)} ({currency})</Text>
    </ScrollView>
  );
};
