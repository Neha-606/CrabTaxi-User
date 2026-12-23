import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeContext } from '../Theme/ThemeContext';
import { submitDriverRating } from '../api/ratingApi';

const STAR_COLOR = '#FBBF24';
const ACCENT_COLOR = '#F97316';
const MAX_REVIEW_LENGTH = 500;

const RATING_LABELS = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

const RatingScreen = ({ navigation, route }) => {
  const { theme } = useContext(ThemeContext);

  const rideId = route?.params?.rideId;
  const driverId = route?.params?.driverId;

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const colors = {
    background: theme?.background || '#F8FAFC',
    text: theme?.text || '#111827',
    card: theme?.card || '#FFFFFF',
    primary: theme?.primary || ACCENT_COLOR,
    secondaryText: theme?.secondaryText || '#6B7280',
    border: theme?.border || '#E5E7EB',
    inputBackground: theme?.inputBackground || theme?.card || '#FFFFFF',
    buttonText: theme?.buttonText || '#FFFFFF',
  };

  const handleBack = () => {
    if (!isSubmitting && navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const handleSkip = () => {
    if (isSubmitting) return;

    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  };

  const submitRating = async () => {
    if (isSubmitting) return;

    if (!rideId) {
      Alert.alert(
        'Unable to Submit',
        'Ride information is missing. Please reopen the rating screen from your completed ride.',
      );
      return;
    }

    if (rating === 0) {
      Alert.alert('Select a Rating', 'Please select between 1 and 5 stars.');
      return;
    }

    try {
      setIsSubmitting(true);

      await submitDriverRating(rideId, {
        rating,
        review: review.trim(),
      });

      Alert.alert(
        'Thank You!',
        'Your feedback has been submitted successfully.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (navigation.canGoBack()) {
                navigation.popToTop();
              } else {
                navigation.navigate('Home');
              }
            },
          },
        ],
        { cancelable: false },
      );
    } catch (error) {
      console.error(
        'Rating submission failed:',
        error?.response?.data || error?.message || error,
      );

      Alert.alert(
        'Submission Failed',
        error?.response?.data?.message ||
          'We could not submit your feedback. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right']}
    >
      <StatusBar
        backgroundColor={colors.background}
        barStyle={colors.background === '#111827' ? 'light-content' : 'dark-content'}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity
            onPress={handleBack}
            disabled={isSubmitting}
            style={[styles.backButton, { borderColor: colors.border }]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>

          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Rate Your Ride
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Hero */}
          <View style={styles.heroSection}>
            <View
              style={[
                styles.heroIcon,
                { backgroundColor: `${ACCENT_COLOR}15` },
              ]}
            >
              <Ionicons name="car-sport" size={42} color={ACCENT_COLOR} />
            </View>

            <Text style={[styles.title, { color: colors.text }]}>
              How was your ride?
            </Text>

            <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
              Your feedback helps us improve every journey.
            </Text>
          </View>

          {/* Rating Card */}
          <View
            style={[
              styles.ratingCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Tap to rate your driver
            </Text>

            <View style={styles.starRow}>
              {[1, 2, 3, 4, 5].map(item => {
                const selected = item <= rating;

                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setRating(item)}
                    disabled={isSubmitting}
                    style={styles.starButton}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    accessibilityLabel={`${item} star${item > 1 ? 's' : ''}`}
                    accessibilityState={{ selected: rating === item }}
                  >
                    <Ionicons
                      name={selected ? 'star' : 'star-outline'}
                      size={38}
                      color={selected ? STAR_COLOR : colors.border}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.ratingLabelContainer}>
              {rating > 0 ? (
                <>
                  <Text style={styles.selectedRating}>
                    {rating}.0 / 5
                  </Text>
                  <Text style={[styles.ratingLabel, { color: colors.text }]}>
                    {RATING_LABELS[rating]}
                  </Text>
                </>
              ) : (
                <Text
                  style={[
                    styles.ratingHint,
                    { color: colors.secondaryText },
                  ]}
                >
                  Select a star to rate your experience
                </Text>
              )}
            </View>
          </View>

          {/* Feedback */}
          <View style={styles.feedbackSection}>
            <View style={styles.feedbackHeading}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Share your experience
              </Text>

              <Text style={[styles.optional, { color: colors.secondaryText }]}>
                Optional
              </Text>
            </View>

            <Text style={[styles.feedbackDescription, { color: colors.secondaryText }]}>
              Tell us what went well or what we could improve.
            </Text>

            <View
              style={[
                styles.inputContainer,
                {
                  backgroundColor: colors.inputBackground,
                  borderColor: colors.border,
                },
              ]}
            >
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Write your feedback here..."
                placeholderTextColor={colors.secondaryText}
                multiline
                maxLength={MAX_REVIEW_LENGTH}
                value={review}
                onChangeText={setReview}
                editable={!isSubmitting}
                textAlignVertical="top"
                accessibilityLabel="Your feedback"
              />

              <Text
                style={[
                  styles.characterCount,
                  { color: colors.secondaryText },
                ]}
              >
                {review.length}/{MAX_REVIEW_LENGTH}
              </Text>
            </View>
          </View>

          {/* Actions */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              { backgroundColor: colors.primary },
              isSubmitting && styles.disabledButton,
            ]}
            onPress={submitRating}
            disabled={isSubmitting}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Submit rating"
          >
            {isSubmitting ? (
              <ActivityIndicator color={colors.buttonText} />
            ) : (
              <>
                <Text style={[styles.submitButtonText, { color: colors.buttonText }]}>
                  Submit Feedback
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={colors.buttonText}
                />
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkip}
            disabled={isSubmitting}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Skip rating"
          >
            <Text style={[styles.skipText, { color: colors.secondaryText }]}>
              Maybe Later
            </Text>
          </TouchableOpacity>

          <View style={styles.privacyNote}>
            <Ionicons
              name="shield-checkmark-outline"
              size={16}
              color={colors.secondaryText}
            />
            <Text style={[styles.privacyText, { color: colors.secondaryText }]}>
              Thank you for helping us make CamCabs better.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RatingScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    minHeight: 58,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 28,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  heroIcon: {
    width: 88,
    height: 88,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 9,
    maxWidth: 290,
  },
  ratingCard: {
    borderWidth: 1,
    borderRadius: 22,
    paddingVertical: 24,
    paddingHorizontal: 14,
    alignItems: 'center',
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  starRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    gap: 9,
  },
  starButton: {
    minWidth: 43,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingLabelContainer: {
    alignItems: 'center',
    minHeight: 43,
    justifyContent: 'center',
    marginTop: 14,
  },
  selectedRating: {
    fontSize: 14,
    fontWeight: '800',
    color: ACCENT_COLOR,
  },
  ratingLabel: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 3,
  },
  ratingHint: {
    fontSize: 12,
    textAlign: 'center',
  },
  feedbackSection: {
    marginBottom: 26,
  },
  feedbackHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optional: {
    fontSize: 12,
    fontWeight: '500',
  },
  feedbackDescription: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 7,
    marginBottom: 13,
  },
  inputContainer: {
    minHeight: 140,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingTop: 13,
    paddingBottom: 10,
  },
  input: {
    minHeight: 95,
    fontSize: 14,
    lineHeight: 21,
    padding: 0,
  },
  characterCount: {
    textAlign: 'right',
    fontSize: 11,
    marginTop: 7,
  },
  submitButton: {
    minHeight: 54,
    borderRadius: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  disabledButton: {
    opacity: 0.65,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  skipButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  privacyNote: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 2,
  },
  privacyText: {
    fontSize: 11,
    textAlign: 'center',
    flexShrink: 1,
  },
});
