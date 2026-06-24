import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import axios from 'axios';
import {COLORS, TYPO, LAYOUT} from '../styles/theme';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

const PRIMARY = '#2E7D32';

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
};

type SymptomCheckerScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Main'
>;

const SymptomCheckerScreen: React.FC<SymptomCheckerScreenProps> = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState('');
  const [customSymptomFocused, setCustomSymptomFocused] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const symptoms = [
    'Loss of appetite',
    'Lethargy',
    'Vomiting',
    'Diarrhea',
    'Coughing',
    'Itching',
  ];

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(item => item !== symptom)
        : [...prev, symptom],
    );
  };

  const hasSymptoms =
    selectedSymptoms.length > 0 || customSymptom.trim() !== '';

  const handleCheckSymptoms = async () => {
    if (isChecking) {
      return;
    }

    if (!hasSymptoms) {
      setErrorMessage('Please select or enter at least one symptom.');
      setAiResponse('');
      return;
    }

    setIsChecking(true);
    setErrorMessage('');
    setAiResponse('');
    try {
      const symptomsText = [...selectedSymptoms, customSymptom]
        .filter(s => s.trim() !== '')
        .join(', ');
      console.log('Symptoms being sent:', symptomsText);

      const response = await axios.post(
        'http://10.0.2.2:5678/webhook-test/6468b4b4-8cd8-46f5-a806-d944491e5a21',
        {
          symptoms: symptomsText,
        },
      );

      const aiResponse = response.data.response;
      setAiResponse(String(aiResponse));
    } catch (error) {
      setErrorMessage('Unable to analyze symptoms. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Symptom Checker</Text>
      <Text style={styles.subtitle}>
        Select symptoms to get care guidance for your pet.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How it works</Text>
        <Text style={styles.cardText}>
          Choose the symptoms your pet is showing, then view suggested next
          steps and care tips.
        </Text>
      </View>

      <View style={styles.symptomGrid}>
        {symptoms.map(symptom => {
          const selected = selectedSymptoms.includes(symptom);
          return (
            <TouchableOpacity
              key={symptom}
              style={[
                styles.symptomButton,
                selected && styles.symptomButtonSelected,
              ]}
              onPress={() => toggleSymptom(symptom)}>
              <Text
                style={
                  selected
                    ? styles.symptomButtonTextSelected
                    : styles.symptomButtonText
                }>
                {symptom}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TextInput
        style={[
          styles.customInput,
          customSymptomFocused && styles.customInputFocused,
        ]}
        placeholder="Describe other symptoms..."
        placeholderTextColor="#AAA"
        value={customSymptom}
        onChangeText={text => setCustomSymptom(text.substring(0, 200))}
        onFocus={() => setCustomSymptomFocused(true)}
        onBlur={() => setCustomSymptomFocused(false)}
        multiline
        numberOfLines={3}
        maxLength={200}
      />
      <Text style={styles.charCounter}>{customSymptom.length}/200</Text>

      {errorMessage ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      ) : null}

      {aiResponse ? (
        <View style={styles.aiCard}>
          <Text style={styles.aiCardTitle}>AI Assessment</Text>
          <Text style={styles.aiCardText}>{aiResponse}</Text>
        </View>
      ) : null}

      <TouchableOpacity
        style={[
          styles.primaryButton,
          (!hasSymptoms || isChecking) && styles.buttonDisabled,
        ]}
        onPress={handleCheckSymptoms}
        activeOpacity={0.85}
        disabled={!hasSymptoms || isChecking}>
        {isChecking ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.primaryButtonText}>Review Suggestions</Text>
        )}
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
    backgroundColor: COLORS.card,
    borderRadius: LAYOUT.borderRadius,
    padding: 20,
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
    marginBottom: 10,
  },
  cardText: {
    fontSize: TYPO.bodySize,
    color: COLORS.body,
    lineHeight: 22,
  },
  symptomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  symptomButton: {
    width: '48%',
    backgroundColor: '#F1F8ED',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  symptomButtonSelected: {
    backgroundColor: COLORS.primary,
    borderColor: '#1B5E20',
  },
  symptomButtonText: {
    color: COLORS.primary,
    fontSize: TYPO.bodySize - 2,
    fontWeight: '600',
  },
  symptomButtonTextSelected: {
    color: '#FFFFFF',
    fontSize: TYPO.bodySize - 2,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: TYPO.bodySize,
    fontWeight: '700',
  },
  aiCard: {
    backgroundColor: '#E8F5E9',
    borderRadius: LAYOUT.borderRadius,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  aiCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 10,
  },
  aiCardText: {
    fontSize: TYPO.bodySize,
    color: COLORS.body,
    lineHeight: 22,
  },
  errorCard: {
    backgroundColor: '#FFEBEE',
    borderRadius: LAYOUT.borderRadius,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  errorText: {
    color: '#B00020',
    fontSize: TYPO.bodySize,
  },
  customInput: {
    borderWidth: 2,
    borderColor: '#E6E6E6',
    borderRadius: LAYOUT.borderRadius,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
    fontSize: TYPO.bodySize,
    color: COLORS.body,
    backgroundColor: '#FFFFFF',
    textAlignVertical: 'top',
  },
  customInputFocused: {
    borderColor: COLORS.primary,
  },
  charCounter: {
    alignSelf: 'flex-end',
    color: COLORS.caption,
    fontSize: TYPO.captionSize,
    marginBottom: 16,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});

export default SymptomCheckerScreen;
