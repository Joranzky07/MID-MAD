import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CourseDetailScreen() {
  const { name, code, lecturer } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Tombol Back */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.courseCode}>{code || 'MA201'}</Text>
          <Text style={styles.courseTitle}>{name || 'Calculus II'}</Text>
          <View style={styles.lecturerBox}>
            <Ionicons name="person-circle-outline" size={20} color="#666" />
            <Text style={styles.lecturerName}>{lecturer || 'George Tangka'}</Text>
          </View>
        </View>

        {/* Attendance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Attendance</Text>
          <View style={styles.card}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>12 of 14 Meetings</Text>
              <Text style={styles.percentageText}>85%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '85%' }]} />
            </View>
          </View>
        </View>

        {/* Materials Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Materials</Text>
          <TouchableOpacity style={styles.itemCard}>
            <Ionicons name="document-text" size={24} color="#FF9500" />
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>Week 5 - Integrals</Text>
              <Text style={styles.itemSubtitle}>PDF • 2.4 MB</Text>
            </View>
            <Ionicons name="download-outline" size={20} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF' },
  backButton: { padding: 15, marginTop: 10 },
  container: { flex: 1 },
  header: { paddingHorizontal: 25, paddingBottom: 20 },
  courseCode: { fontSize: 14, color: '#007AFF', fontWeight: 'bold' },
  courseTitle: { fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  lecturerBox: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  lecturerName: { marginLeft: 8, color: '#666', fontSize: 16 },
  section: { paddingHorizontal: 20, marginTop: 25 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  card: { backgroundColor: '#F8F9FA', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#EEE' },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressText: { color: '#444' },
  percentageText: { fontWeight: 'bold', color: '#007AFF' },
  progressBarBg: { height: 8, backgroundColor: '#E9ECEF', borderRadius: 4 },
  progressBarFill: { height: 8, backgroundColor: '#007AFF', borderRadius: 4 },
  itemCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 15, borderRadius: 12, marginBottom: 10 },
  itemInfo: { flex: 1, marginLeft: 10 },
  itemTitle: { fontWeight: '600', fontSize: 14 },
  itemSubtitle: { fontSize: 12, color: '#888', marginTop: 2 },
});