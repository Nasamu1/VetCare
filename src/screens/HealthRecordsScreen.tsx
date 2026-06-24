import React from 'react';
import {StyleSheet, View, Text, ScrollView} from 'react-native';
import {COLORS, TYPO, LAYOUT} from '../styles/theme';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

const PRIMARY = '#2E7D32';

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
};

type HealthRecordsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Main'
>;

const HealthRecordsScreen: React.FC<HealthRecordsScreenProps> = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.title}>Health Records</Text>
        <Text style={styles.subtitle}>
          All medical history for your pet in one place.
        </Text>
      </View>

      <View style={[styles.card, styles.recordCard]}>
        <View style={styles.recordHeader}>
          <View style={[styles.recordBadge, styles.checkupBadge]}>
            <Text style={styles.badgeText}>Checkup</Text>
          </View>
          <Text style={styles.recordDate}>Apr 12, 2026</Text>
        </View>
        <Text style={styles.cardTitle}>Wellness Exam</Text>
        <Text style={styles.cardInfo}>
          Weight check, vaccinations, and nutrition counseling.
        </Text>
      </View>

      <View style={[styles.card, styles.recordCard]}>
        <View style={styles.recordHeader}>
          <View style={[styles.recordBadge, styles.vaccinationBadge]}>
            <Text style={styles.badgeText}>Vaccination</Text>
          </View>
          <Text style={styles.recordDate}>Mar 05, 2026</Text>
        </View>
        <Text style={styles.cardTitle}>Rabies & Flea Prevention</Text>
        <Text style={styles.cardInfo}>
          Rabies and flea prevention administered.
        </Text>
      </View>

      <View style={[styles.card, styles.recordCard]}>
        <View style={styles.recordHeader}>
          <View style={[styles.recordBadge, styles.dentalBadge]}>
            <Text style={styles.badgeText}>Dental</Text>
          </View>
          <Text style={styles.recordDate}>Jan 28, 2026</Text>
        </View>
        <Text style={styles.cardTitle}>Dental Check</Text>
        <Text style={styles.cardInfo}>
          Oral exam and tooth cleaning recommendations.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: LAYOUT.padding,
    paddingBottom: 40,
  },
  headerSection: {
    marginBottom: 16,
  },
  title: {
    fontSize: TYPO.headerSize,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: TYPO.bodySize,
    color: COLORS.caption,
    marginBottom: 20,
    lineHeight: 22,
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
  recordCard: {
    borderLeftWidth: 5,
    borderLeftColor: COLORS.primary,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  recordBadge: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  vaccinationBadge: {
    backgroundColor: '#E8F5E9',
  },
  checkupBadge: {
    backgroundColor: '#E3F2FD',
  },
  dentalBadge: {
    backgroundColor: '#FFF3E0',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#444',
  },
  recordDate: {
    fontSize: 13,
    color: '#888',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 8,
  },
  cardInfo: {
    fontSize: TYPO.bodySize,
    color: COLORS.body,
    lineHeight: 22,
  },
});

export default HealthRecordsScreen;
