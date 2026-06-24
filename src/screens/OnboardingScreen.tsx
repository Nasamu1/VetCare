import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {COLORS, TYPO, LAYOUT} from '../styles/theme';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

const PRIMARY = '#2E7D32';

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
};

type OnboardingScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Onboarding'
>;

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({navigation}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [petDetails, setPetDetails] = useState('');

  const handleGetStarted = () => {
    if (!name.trim() || !phone.trim() || !email.trim() || !petDetails.trim()) {
      Alert.alert('Validation', 'Please fill in all fields to continue.');
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{name: 'Main'}],
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topArea}>
        <Text style={styles.appIcon}>🐾</Text>
        <Text style={styles.title}>VetCare</Text>
        <Text style={styles.subtitle}>Pet Healthcare Made Simple</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Create your account</Text>
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#AAA"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="#AAA"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#AAA"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Pet Name / Breed"
          placeholderTextColor="#AAA"
          value={petDetails}
          onChangeText={setPetDetails}
        />
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={handleGetStarted}>
        <Text style={styles.primaryButtonText}>Get Started</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('Login')}>
        <Text style={styles.secondaryButtonText}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: LAYOUT.padding,
    paddingTop: 40,
    justifyContent: 'flex-start',
  },
  topArea: {
    alignItems: 'center',
    marginBottom: 18,
  },
  appIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: TYPO.headerSize,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: TYPO.bodySize,
    color: COLORS.caption,
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: LAYOUT.borderRadius,
    padding: 22,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
    fontSize: TYPO.bodySize,
    color: COLORS.body,
    backgroundColor: '#FFFFFF',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: LAYOUT.borderRadius,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: TYPO.bodySize,
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: TYPO.captionSize,
    fontWeight: '600',
  },
});

export default OnboardingScreen;
