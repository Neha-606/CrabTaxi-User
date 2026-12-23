import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemeContext } from '../Theme/ThemeContext';

const RideDetails = ({ navigation, route }) => {
  const {
    pickup,
    destination,
    distance,
    pickupLat,
    pickupLng,
    dropLat,
    dropLng,
    rideId,
  } = route?.params || {};

  const { theme } = useContext(ThemeContext);

  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [dateError, setDateError] = useState('');
  const [timeError, setTimeError] = useState('');

  const formatDate = value =>
    value
      ? value.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : 'Select your ride date';

  const formatTime = value =>
    value
      ? value.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'Select your preferred time';

  const handleNext = () => {
    let valid = true;

    if (!date) {
      setDateError('Please select your ride date.');
      valid = false;
    } else {
      setDateError('');
    }

    if (!time) {
      setTimeError('Please select your preferred time.');
      valid = false;
    } else {
      setTimeError('');
    }

    if (!valid) return;

    navigation.navigate('SelectVehicle', {
      pickup,
      destination,
      distance,
      pickupLat,
      pickupLng,
      dropLat,
      dropLng,
      rideId,
      rideDate: date,
      rideTime: time,
    });
  };

  const onDateChange = (event, selectedDate) => {
    if (event.type === 'set' && selectedDate) {
      setDate(selectedDate);
      setDateError('');
    }
    setShowDatePicker(false);
  };

  const onTimeChange = (event, selectedTime) => {
    if (event.type === 'set' && selectedTime) {
      setTime(selectedTime);
      setTimeError('');
    }
    setShowTimePicker(false);
  };

  const accent = theme.primary || '#F97316';

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <StatusBar
        backgroundColor={theme.background}
        barStyle="dark-content"
      />

      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.backButton,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || '#E5E7EB',
            },
          ]}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}
        >
          <Icon name="arrow-back" size={22} color={theme.text} />
        </TouchableOpacity>

        <View style={styles.headerText}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>
            Plan your ride
          </Text>
          <Text
            style={[
              styles.headerSubtitle,
              { color: theme.secondaryText || '#777777' },
            ]}
          >
            Schedule your journey in advance
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.progressRow}>
          <View style={[styles.progressActive, { backgroundColor: accent }]} />
          <View
            style={[
              styles.progressInactive,
              { backgroundColor: theme.border || '#E5E7EB' },
            ]}
          />
          <View
            style={[
              styles.progressInactive,
              { backgroundColor: theme.border || '#E5E7EB' },
            ]}
          />
        </View>

        <Text style={[styles.stepLabel, { color: accent }]}>
          STEP 1 OF 3
        </Text>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || '#E5E7EB',
            },
          ]}
        >
          <View style={styles.sectionHeading}>
            <View
              style={[
                styles.headingIcon,
                { backgroundColor: `${accent}18` },
              ]}
            >
              <Icon name="navigate-outline" size={22} color={accent} />
            </View>

            <View style={styles.headingText}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Your route
              </Text>
              <Text
                style={[
                  styles.sectionSubtitle,
                  { color: theme.secondaryText || '#777777' },
                ]}
              >
                Confirm your pickup and destination
              </Text>
            </View>
          </View>

          <View style={styles.routeContainer}>
            <View style={styles.routeIcons}>
              <View style={[styles.pickupDot, { borderColor: '#16A34A' }]}>
                <View style={styles.pickupInner} />
              </View>

              <View
                style={[
                  styles.routeLine,
                  { borderColor: theme.border || '#D1D5DB' },
                ]}
              />

              <Icon name="location" size={21} color="#EF4444" />
            </View>

            <View style={styles.routeFields}>
              <View style={styles.locationField}>
                <Text style={styles.fieldLabel}>PICKUP LOCATION</Text>
                <TextInput
                  value={pickup || ''}
                  editable={false}
                  multiline
                  accessibilityLabel="Pickup location"
                  style={[styles.locationText, { color: theme.text }]}
                  placeholder="Pickup location"
                  placeholderTextColor={theme.placeholder || '#9CA3AF'}
                />
              </View>

              <View
                style={[
                  styles.locationDivider,
                  { backgroundColor: theme.border || '#E5E7EB' },
                ]}
              />

              <View style={styles.locationField}>
                <Text style={styles.fieldLabel}>DROP-OFF LOCATION</Text>
                <TextInput
                  value={destination || ''}
                  editable={false}
                  multiline
                  accessibilityLabel="Drop-off location"
                  style={[styles.locationText, { color: theme.text }]}
                  placeholder="Destination"
                  placeholderTextColor={theme.placeholder || '#9CA3AF'}
                />
              </View>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border || '#E5E7EB',
            },
          ]}
        >
          <View style={styles.sectionHeading}>
            <View
              style={[
                styles.headingIcon,
                { backgroundColor: `${accent}18` },
              ]}
            >
              <Icon name="calendar-outline" size={22} color={accent} />
            </View>

            <View style={styles.headingText}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                When are you travelling?
              </Text>
              <Text
                style={[
                  styles.sectionSubtitle,
                  { color: theme.secondaryText || '#777777' },
                ]}
              >
                Choose your preferred date and time
              </Text>
            </View>
          </View>

          <Text style={[styles.fieldLabel, styles.inputLabel]}>
            RIDE DATE
          </Text>

          <TouchableOpacity
            style={[
              styles.selectionBox,
              {
                borderColor: dateError ? '#EF4444' : theme.border || '#E5E7EB',
                backgroundColor: theme.background,
              },
            ]}
            onPress={() => setShowDatePicker(true)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Choose ride date"
          >
            <View
              style={[
                styles.selectionIcon,
                { backgroundColor: `${accent}18` },
              ]}
            >
              <Icon name="calendar-outline" size={21} color={accent} />
            </View>

            <View style={styles.selectionTextContainer}>
              <Text
                style={[
                  styles.selectionValue,
                  { color: date ? theme.text : theme.placeholder || '#9CA3AF' },
                ]}
              >
                {formatDate(date)}
              </Text>
              <Text style={styles.selectionHint}>Tap to choose a date</Text>
            </View>

            <Icon name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          {!!dateError && (
            <Text style={styles.errorText}>{dateError}</Text>
          )}

          <Text style={[styles.fieldLabel, styles.inputLabel]}>
            PICKUP TIME
          </Text>

          <TouchableOpacity
            style={[
              styles.selectionBox,
              {
                borderColor: timeError
                  ? '#EF4444'
                  : theme.border || '#E5E7EB',
                backgroundColor: theme.background,
              },
            ]}
            onPress={() => setShowTimePicker(true)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Choose pickup time"
          >
            <View
              style={[
                styles.selectionIcon,
                { backgroundColor: `${accent}18` },
              ]}
            >
              <Icon name="time-outline" size={21} color={accent} />
            </View>

            <View style={styles.selectionTextContainer}>
              <Text
                style={[
                  styles.selectionValue,
                  { color: time ? theme.text : theme.placeholder || '#9CA3AF' },
                ]}
              >
                {formatTime(time)}
              </Text>
              <Text style={styles.selectionHint}>Tap to choose a time</Text>
            </View>

            <Icon name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          {!!timeError && (
            <Text style={styles.errorText}>{timeError}</Text>
          )}
        </View>

        <View style={styles.infoRow}>
          <Icon
            name="information-circle-outline"
            size={20}
            color={accent}
          />
          <Text
            style={[
              styles.infoText,
              { color: theme.secondaryText || '#777777' },
            ]}
          >
            Please check your ride details before continuing.
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.nextButton, { backgroundColor: accent }]}
          onPress={handleNext}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Continue to vehicle selection"
        >
          <Text style={styles.nextButtonText}>Continue to vehicle</Text>
          <Icon name="arrow-forward" size={20} color="#FFFFFF" />
        </TouchableOpacity>

        <Text
          style={[
            styles.footerText,
            { color: theme.secondaryText || '#888888' },
          ]}
        >
          You can review your ride before confirming
        </Text>
      </ScrollView>

      {showDatePicker && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display="default"
          minimumDate={new Date()}
          onChange={onDateChange}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={time || new Date()}
          mode="time"
          display="default"
          onChange={onTimeChange}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 18,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    marginLeft: 14,
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 4,
    marginBottom: 14,
  },
  progressActive: {
    flex: 1,
    height: 5,
    borderRadius: 5,
  },
  progressInactive: {
    flex: 1,
    height: 5,
    borderRadius: 5,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 20,
  },
  sectionCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 17,
    marginBottom: 18,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  headingIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingText: {
    flex: 1,
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  sectionSubtitle: {
    fontSize: 12,
    marginTop: 5,
    lineHeight: 17,
  },
  routeContainer: {
    flexDirection: 'row',
  },
  routeIcons: {
    alignItems: 'center',
    width: 27,
    paddingTop: 5,
  },
  pickupDot: {
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickupInner: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#16A34A',
  },
  routeLine: {
    height: 39,
    borderLeftWidth: 1.5,
    borderStyle: 'dashed',
    marginVertical: 3,
  },
  routeFields: {
    flex: 1,
    marginLeft: 12,
  },
  locationField: {
    minHeight: 53,
    justifyContent: 'center',
    paddingBottom: 9,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
    color: '#8B929C',
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    padding: 0,
    marginTop: 5,
    lineHeight: 20,
  },
  locationDivider: {
    height: 1,
    marginBottom: 12,
  },
  inputLabel: {
    marginBottom: 10,
    marginTop: 2,
  },
  selectionBox: {
    minHeight: 76,
    borderRadius: 15,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  selectionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectionTextContainer: {
    flex: 1,
    marginLeft: 12,
    marginRight: 6,
  },
  selectionValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  selectionHint: {
    fontSize: 11,
    color: '#8B929C',
    marginTop: 5,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: -5,
    marginBottom: 12,
    marginLeft: 3,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
    marginBottom: 20,
    paddingHorizontal: 3,
  },
  infoText: {
    flex: 1,
    marginLeft: 9,
    fontSize: 12,
    lineHeight: 18,
  },
  nextButton: {
    minHeight: 56,
    borderRadius: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 2,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 13,
    lineHeight: 17,
  },
});

export default RideDetails;
