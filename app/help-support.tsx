import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HelpSupportScreen() {
  const router = useRouter();

  const HelpItem = ({ icon, title, subtitle }: any) => (
    <TouchableOpacity style={styles.helpCard}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={24} color="#007AFF" />
      </View>
      <View style={{ flex: 1, marginLeft: 15 }}>
        <Text style={styles.helpTitle}>{title}</Text>
        <Text style={styles.helpSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#CCC" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
      </View>

      <ScrollView style={styles.container}>
        <HelpItem 
          icon="book-outline" 
          title="Academic Guide" 
          subtitle="How to use the student portal" 
        />
        <HelpItem 
          icon="chatbubbles-outline" 
          title="Contact IT Support" 
          subtitle="Report app issues or data errors" 
        />
        <HelpItem 
          icon="card-outline" 
          title="Payment Issues" 
          subtitle="Help with tuition fee payments" 
        />
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>UNKLAB Mobile v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#FFF' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 15 },
  container: { flex: 1, padding: 20 },
  helpCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 15, borderRadius: 15, marginBottom: 15 },
  iconCircle: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#E0EEFF', justifyContent: 'center', alignItems: 'center' },
  helpTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  helpSubtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  versionInfo: { alignItems: 'center', marginTop: 30 },
  versionText: { color: '#BBB', fontSize: 12 },
});