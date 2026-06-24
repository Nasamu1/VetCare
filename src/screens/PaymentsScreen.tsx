import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {COLORS, TYPO, LAYOUT} from '../styles/theme';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

const PRIMARY = '#2E7D32';

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
};

type PaymentsScreenProps = NativeStackScreenProps<RootStackParamList, 'Main'>;

const PaymentsScreen: React.FC<PaymentsScreenProps> = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Payments</Text>
      <Text style={styles.subtitle}>
        Manage your invoices, payment methods, and receipts.
      </Text>

      <View style={[styles.card, styles.balanceCard]}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={styles.balanceAmount}>$248.70</Text>
        <Text style={styles.balanceSubtitle}>Next payment due in 3 days</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Pending Invoice</Text>
        <Text style={styles.cardSubtitle}>Vaccination Visit</Text>
        <Text style={styles.cardAmount}>$78.50</Text>
        <Text style={styles.cardInfo}>Due in 3 days</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Payment Method</Text>
        <Text style={styles.cardSubtitle}>Visa ending in 4242</Text>
        <Text style={styles.cardInfo}>Expires 12/26</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recent Receipt</Text>
        <Text style={styles.cardInfo}>
          Wellness check paid on May 12, 2026.
        </Text>
      </View>

      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Pay Now</Text>
      </TouchableOpacity>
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
  balanceCard: {
    backgroundColor: '#E8F5E9',
    borderColor: 'transparent',
    marginBottom: 24,
  },
  balanceLabel: {
    fontSize: TYPO.bodySize,
    color: COLORS.primary,
    fontWeight: '700',
    marginBottom: 10,
  },
  balanceAmount: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1B5E20',
    marginBottom: 8,
  },
  balanceSubtitle: {
    fontSize: 14,
    color: '#4A4A4A',
    lineHeight: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: TYPO.bodySize,
    color: COLORS.body,
    marginBottom: 10,
  },
  cardAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
  },
  cardInfo: {
    fontSize: TYPO.bodySize,
    color: COLORS.caption,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 14,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: TYPO.bodySize,
    fontWeight: '700',
  },
});

export default PaymentsScreen;
