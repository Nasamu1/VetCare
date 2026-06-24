import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {COLORS, TYPO, LAYOUT} from '../styles/theme';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';

const PRIMARY = '#2E7D32';

type BottomTabParamList = {
  Home: undefined;
  Appointments: undefined;
  Health: undefined;
  Symptoms: undefined;
  Chat: undefined;
  Payments: undefined;
};

type HomeScreenProps = BottomTabScreenProps<BottomTabParamList, 'Home'>;

const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  return (
    <ScrollView
      style={styles.screenContainer}
      contentContainerStyle={styles.container}>
      <View style={styles.headerGradient}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.logoText}>VetCare</Text>
            <Text style={styles.logoCaption}>Trusted care for every pet.</Text>
          </View>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitial}>V</Text>
          </View>
        </View>

        <Text style={styles.greeting}>Good morning,</Text>
        <Text style={styles.headerTitle}>Welcome back</Text>
      </View>

      <View style={[styles.card, styles.summaryCard]}>
        <Text style={styles.cardTitle}>Next Appointment</Text>
        <Text style={styles.cardSubtitle}>Dr. Lee - Wellness Check</Text>
        <Text style={styles.cardInfo}>Today at 3:00 PM</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Appointments')}>
            <Text style={styles.actionCardTitle}>Appointments</Text>
            <Text style={styles.actionCardText}>Book or view visits</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Health')}>
            <Text style={styles.actionCardTitle}>Health Records</Text>
            <Text style={styles.actionCardText}>View medical history</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Symptoms')}>
            <Text style={styles.actionCardTitle}>Symptom Checker</Text>
            <Text style={styles.actionCardText}>Identify pet symptoms</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Chat')}>
            <Text style={styles.actionCardTitle}>Chat</Text>
            <Text style={styles.actionCardText}>Message your vet</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.card, styles.cardButton]}
        onPress={() => navigation.navigate('Payments')}>
        <Text style={styles.cardTitle}>Payments</Text>
        <Text style={styles.cardInfo}>
          Manage invoices and payment methods securely.
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  headerGradient: {
    backgroundColor: '#2E7D32',
    borderRadius: 20,
    padding: 22,
    marginBottom: 24,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.18,
    shadowRadius: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  logoCaption: {
    color: '#E8F5E9',
    fontSize: 13,
    marginTop: 4,
  },
  avatarPlaceholder: {
    width: 54,
    height: 54,
    borderRadius: 28,
    backgroundColor: '#FFFFFF20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  greeting: {
    fontSize: 15,
    color: '#DCEFD8',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: TYPO.headerSize,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 34,
  },
  section: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  summaryCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#81C784',
  },
  cardButton: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: PRIMARY,
    marginBottom: 10,
  },
  cardSubtitle: {
    fontSize: 15,
    color: '#333',
    marginBottom: 8,
  },
  cardInfo: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  actionCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: PRIMARY,
    marginBottom: 6,
  },
  actionCardText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
});

export default HomeScreen;
