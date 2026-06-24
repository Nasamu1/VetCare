import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Modal,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

const PRIMARY = '#2E7D32';

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
};

type AppointmentsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Main'
>;

const AppointmentsScreen: React.FC<AppointmentsScreenProps> = () => {
  const [showForm, setShowForm] = useState(false);
  const [petName, setPetName] = useState('');
  const [email, setEmail] = useState('');
  const [dateObj, setDateObj] = useState<Date | null>(null);
  const [timeObj, setTimeObj] = useState<Date | null>(null);
  const [reason, setReason] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const formatDate = (date: Date | null): string => {
    if (!date) return '';
    const days = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const dayName = days[date.getDay()];
    const monthName = months[date.getMonth()];
    const dayNum = date.getDate();
    const year = date.getFullYear();
    return `${dayName}, ${monthName} ${dayNum} ${year}`;
  };

  const formatDateShort = (date: Date): string => {
    const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    const dayName = shortDays[date.getDay()];
    const monthName = months[date.getMonth()];
    const dayNum = date.getDate();
    const year = date.getFullYear();
    return `${dayName}, ${monthName} ${dayNum} ${year}`;
  };

  const formatTime = (date: Date | null): string => {
    if (!date) return '';
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutesStr} ${ampm}`;
  };

  const getDateForAPI = (date: Date | null): string => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getNext30Days = (): Date[] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Array.from({length: 30}, (_, index) => {
      const next = new Date(today);
      next.setDate(next.getDate() + index);
      return next;
    });
  };

  const getTimeSlots = (): Date[] => {
    const start = new Date();
    start.setHours(8, 0, 0, 0);
    return Array.from({length: 21}, (_, index) => {
      const slot = new Date(start);
      slot.setMinutes(start.getMinutes() + index * 30);
      return slot;
    });
  };

  const dateOptions = getNext30Days();
  const timeOptions = getTimeSlots();

  const handleSubmit = async () => {
    if (!petName || !email.trim() || !dateObj || !timeObj || !reason.trim()) {
      Alert.alert(
        'Missing fields',
        'Please fill out all fields before submitting.',
      );
      return;
    }

    setLoading(true);
    try {
      const dateStr = getDateForAPI(dateObj);
      const timeStr = formatTime(timeObj);

      await axios.post(
        'http://10.0.2.2:5678/webhook-test/5a4131b8-64f6-4a68-8128-b55d8758104d',
        {
          'Pet name': petName,
          Email: email,
          Date: dateStr,
          Time: timeStr,
          Reason: reason,
        },
      );

      setSuccessMessage('Appointment booked successfully.');
      setShowForm(false);
      setPetName('');
      setDateObj(null);
      setTimeObj(null);
      setReason('');
    } catch (error) {
      Alert.alert(
        'Booking failed',
        'Unable to book the appointment. Please try again later.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screenContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Appointments</Text>
          <Text style={styles.subtitle}>
            Track upcoming visits for your pet.
          </Text>
        </View>

        <View style={[styles.card, styles.appointmentCard]}>
          <Text style={styles.cardTitle}>Wellness Check</Text>
          <Text style={styles.cardSubtitle}>Dr. Emily Parker</Text>
          <Text style={styles.cardInfo}>May 22 • 10:30 AM</Text>
          <Text style={styles.cardTag}>Routine exam</Text>
        </View>

        <View style={[styles.card, styles.appointmentCard]}>
          <Text style={styles.cardTitle}>Vaccination</Text>
          <Text style={styles.cardSubtitle}>VetCare Clinic</Text>
          <Text style={styles.cardInfo}>May 30 • 02:00 PM</Text>
          <Text style={styles.cardTag}>Rabies + DHLPP</Text>
        </View>

        <View style={[styles.card, styles.appointmentCard]}>
          <Text style={styles.cardTitle}>Dental Check</Text>
          <Text style={styles.cardSubtitle}>Dr. Miguel Santos</Text>
          <Text style={styles.cardInfo}>June 5 • 11:00 AM</Text>
          <Text style={styles.cardTag}>Oral health review</Text>
        </View>

        {successMessage ? (
          <View style={styles.successBox}>
            <Text style={styles.successText}>{successMessage}</Text>
          </View>
        ) : null}

        {showForm ? (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Book Appointment</Text>

            <TextInput
              style={styles.input}
              placeholder="Pet name"
              value={petName}
              onChangeText={setPetName}
              placeholderTextColor="#999"
            />

            <Text style={styles.inputLabel}>Your Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email for reminders"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowDatePicker(true)}>
              <Text style={styles.pickerButtonLabel}>Date</Text>
              <Text
                style={[styles.pickerButtonValue, !dateObj && {color: '#999'}]}>
                {dateObj ? formatDate(dateObj) : 'Select a date'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowTimePicker(true)}>
              <Text style={styles.pickerButtonLabel}>Time</Text>
              <Text
                style={[styles.pickerButtonValue, !timeObj && {color: '#999'}]}>
                {timeObj ? formatTime(timeObj) : 'Select a time'}
              </Text>
            </TouchableOpacity>

            <Modal
              visible={showDatePicker}
              animationType="slide"
              transparent
              onRequestClose={() => setShowDatePicker(false)}>
              <View style={styles.modalOverlay}>
                <View style={styles.modalCard}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Choose Date</Text>
                    <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                      <Text style={styles.modalClose}>Close</Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView contentContainerStyle={styles.modalContent}>
                    {dateOptions.map(option => (
                      <TouchableOpacity
                        key={option.toISOString()}
                        style={styles.modalOption}
                        onPress={() => {
                          setDateObj(option);
                          setShowDatePicker(false);
                        }}>
                        <Text style={styles.modalOptionText}>
                          {formatDateShort(option)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>
            </Modal>

            <Modal
              visible={showTimePicker}
              animationType="slide"
              transparent
              onRequestClose={() => setShowTimePicker(false)}>
              <View style={styles.modalOverlay}>
                <View style={styles.modalCard}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Choose Time</Text>
                    <TouchableOpacity onPress={() => setShowTimePicker(false)}>
                      <Text style={styles.modalClose}>Close</Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView contentContainerStyle={styles.modalContent}>
                    {timeOptions.map(option => (
                      <TouchableOpacity
                        key={option.toISOString()}
                        style={styles.modalOption}
                        onPress={() => {
                          setTimeObj(option);
                          setShowTimePicker(false);
                        }}>
                        <Text style={styles.modalOptionText}>
                          {formatTime(option)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>
            </Modal>

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Reason for visit"
              value={reason}
              onChangeText={text => setReason(text)}
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              editable={!loading}
            />

            <Text style={styles.charCounter}>{reason.length}/300</Text>

            <TouchableOpacity
              style={[
                styles.submitButton,
                (!petName ||
                  !email.trim() ||
                  !dateObj ||
                  !timeObj ||
                  !reason.trim() ||
                  loading) &&
                  styles.buttonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={
                !petName ||
                !email.trim() ||
                !dateObj ||
                !timeObj ||
                !reason.trim() ||
                loading
              }>
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.submitButtonText}>Submit Appointment</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setShowForm(false)}>
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <TouchableOpacity
          style={styles.openFormButton}
          onPress={() => {
            setShowForm(true);
            setSuccessMessage('');
          }}>
          <Text style={styles.openFormButtonText}>Book New Appointment</Text>
        </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => {
          setShowForm(true);
          setSuccessMessage('');
        }}>
        <Text style={styles.floatingButtonText}>Book Appointment</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#F4F7F2',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 140,
  },
  headerSection: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: PRIMARY,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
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
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  appointmentCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#81C784',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: PRIMARY,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  cardInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  cardTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8F5E9',
    color: PRIMARY,
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    fontSize: 13,
    fontWeight: '600',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: PRIMARY,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#222',
    marginBottom: 12,
    backgroundColor: '#FAFAFA',
  },
  pickerButton: {
    borderWidth: 1,
    borderColor: PRIMARY,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 12,
    backgroundColor: '#F8FBF7',
  },
  pickerButtonLabel: {
    fontSize: 12,
    color: PRIMARY,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputLabel: {
    fontSize: 13,
    color: PRIMARY,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 6,
  },
  pickerButtonValue: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    overflow: 'hidden',
  },
  modalHeader: {
    backgroundColor: PRIMARY,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalClose: {
    color: '#E8F5E9',
    fontSize: 14,
    fontWeight: '600',
  },
  modalContent: {
    paddingVertical: 12,
  },
  modalOption: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalOptionText: {
    color: '#222',
    fontSize: 16,
    fontWeight: '600',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: PRIMARY,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  charCounter: {
    alignSelf: 'flex-end',
    color: '#666',
    fontSize: 12,
    marginTop: -6,
    marginBottom: 6,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: {
    color: PRIMARY,
    fontSize: 15,
    fontWeight: '600',
  },
  successBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  successText: {
    color: PRIMARY,
    fontWeight: '700',
    fontSize: 15,
  },
  openFormButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  openFormButtonText: {
    color: PRIMARY,
    fontSize: 16,
    fontWeight: '700',
  },
  floatingButton: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    backgroundColor: PRIMARY,
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  floatingButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default AppointmentsScreen;
