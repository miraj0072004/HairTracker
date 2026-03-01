import React, { useEffect, useState } from 'react';
import { RefreshControl, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { fetchTimeline } from '../services/api';
import { toPercent } from '../utils/scalpGuide';

export function TimelineScreen({ session }) {
  const [timeline, setTimeline] = useState({ photos: [], densityDeltaPercent: 0 });
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setRefreshing(true);
    try {
      const data = await fetchTimeline(session.userId);
      setTimeline(data);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const latest = timeline.photos[timeline.photos.length - 1];
  const previous = timeline.photos[timeline.photos.length - 2];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Progress Overview</Text>
      <Text style={styles.trend}>Density change: {toPercent(timeline.densityDeltaPercent)}</Text>

      <View style={styles.compareBox}>
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Previous</Text>
          <Text>{previous ? previous.capturedAt.slice(0, 10) : '-'}</Text>
          <Text>{previous ? `Score: ${previous.analysis.densityScore}` : 'No data'}</Text>
        </View>
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Latest</Text>
          <Text>{latest ? latest.capturedAt.slice(0, 10) : '-'}</Text>
          <Text>{latest ? `Score: ${latest.analysis.densityScore}` : 'No data'}</Text>
        </View>
      </View>

      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}>
        {timeline.photos.map((photo) => (
          <View key={photo.id} style={styles.item}>
            <Text style={styles.itemDate}>{photo.capturedAt.slice(0, 10)}</Text>
            <Text>Location: {photo.scalpLocation}</Text>
            <Text>Density: {photo.analysis.densityScore}</Text>
            <Text>Pattern: {photo.analysis.thinningPattern}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  trend: { marginBottom: 14, color: '#0369a1', fontWeight: '600' },
  compareBox: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  panel: { flex: 1, borderWidth: 1, borderColor: '#d1d5db', borderRadius: 10, padding: 10, backgroundColor: '#fff' },
  panelTitle: { fontWeight: '700', marginBottom: 4 },
  item: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    backgroundColor: '#fff'
  },
  itemDate: { fontWeight: '700', marginBottom: 4 }
});
