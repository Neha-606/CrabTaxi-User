import React, { useEffect, useState, useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { ThemeContext } from '../Theme/ThemeContext';
import { updateRiderProfile, getRiderProfile } from '../api/rideApi';

import {
  changeFullname,
  changeGender,
  changeAvatar,
  changeEmail,
  changePhoneNumber,
} from '../api/profileApi';

export default function Profile() {
  const { theme } = useContext(ThemeContext);
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');

  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [avatar, setAvatar] = useState(null);

  const [loading, setLoading] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [profileCreated, setProfileCreated] = useState(false);

  const [oldName, setOldName] = useState('');
  const [oldGender, setOldGender] = useState('');
  const [oldEmail, setOldEmail] = useState('');
  const [oldPhone, setOldPhone] = useState('');

  // FETCH PROFILE
  const fetchProfile = async () => {
    try {
      const res = await getRiderProfile();

      const raw = res?.data;
      const userData = Array.isArray(raw)
        ? raw[0]
        : Array.isArray(raw?.data)
        ? raw.data[0]
        : raw?.data ?? raw;

      if (!userData) return;

      // Auth user data
      setPhone(userData.phoneNumber || '');
      setEmail(userData.email || '');

      setOldPhone(userData.phoneNumber || '');
      setOldEmail(userData.email || '');

      // Check whether rider profile exists
      if (userData.riderProfile) {
        setProfileCreated(true);
        setIsEditing(false);

        setName(userData.riderProfile.fullname || '');
        setGender(userData.riderProfile.gender || '');

        setOldName(userData.riderProfile.fullname || '');
        setOldGender(userData.riderProfile.gender || '');

        if (userData.riderProfile.userAvatar) {
          setAvatar({
            uri: userData.riderProfile.userAvatar,
          });
        } else {
          setAvatar(null);
        }
      } else {
        // First time user (profile not created)
        setProfileCreated(false);
        setIsEditing(true);

        setName('');
        setGender('');

        setOldName('');
        setOldGender('');

        setAvatar(null);
      }
    } catch (error) {
      console.log(
        'FETCH PROFILE ERROR:',
        error.response?.data || error.message,
      );
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // CAMERA / GALLERY
  const openImagePicker = () => {
    Alert.alert(
      'Choose Option',

      'Select image source',

      [
        {
          text: 'Camera',

          onPress: () => {
            launchCamera(
              {
                mediaType: 'photo',
                quality: 0.8,
              },

              response => {
                if (response.didCancel) return;

                if (response.assets?.length > 0) {
                  setAvatar(response.assets[0]);
                }
              },
            );
          },
        },

        {
          text: 'Gallery',

          onPress: () => {
            launchImageLibrary(
              {
                mediaType: 'photo',
                quality: 0.8,
              },

              response => {
                if (response.didCancel) return;

                if (response.assets?.length > 0) {
                  setAvatar(response.assets[0]);
                }
              },
            );
          },
        },

        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
    );
  };

  // SAVE PROFILE
  const handleSave = async () => {
    try {
      // Validation
      if (!name.trim()) {
        Alert.alert('Error', 'Please enter your full name.');
        return;
      }

      if (!gender) {
        Alert.alert('Error', 'Please select your gender.');
        return;
      }

      // Avatar required only while creating profile
      if (!profileCreated && !avatar) {
        Alert.alert('Error', 'Please upload a profile photo.');
        return;
      }

      // Phone validation
      if (phone !== oldPhone && phone.trim().length < 10) {
        Alert.alert('Error', 'Please enter a valid phone number.');
        return;
      }

      // Email validation
      if (email !== oldEmail && !/\S+@\S+\.\S+/.test(email)) {
        Alert.alert('Error', 'Please enter a valid email.');
        return;
      }

      // Nothing changed
      if (
        profileCreated &&
        name.trim() === oldName.trim() &&
        gender === oldGender &&
        phone.trim() === oldPhone.trim() &&
        email.trim() === oldEmail.trim() &&
        (!avatar || avatar.uri.startsWith('http'))
      ) {
        Alert.alert('Info', 'No changes to save.');
        return;
      }

      setLoading(true);

      // ==========================
      // CREATE PROFILE
      // ==========================
      if (!profileCreated) {
        const formData = new FormData();

        formData.append('fullname', name.trim());
        formData.append('gender', gender);

        if (avatar) {
          formData.append('userAvatar', {
            uri: avatar.uri,
            name: avatar.fileName || 'profile.jpg',
            type: avatar.type || 'image/jpeg',
          });
        }

        await updateRiderProfile(formData);
      } else {
        // ==========================
        // UPDATE ONLY CHANGED FIELDS
        // ==========================

        if (name.trim() !== oldName.trim()) {
          await changeFullname({
            newFullname: name.trim(),
          });
        }

        if (gender !== oldGender) {
          await changeGender({
            newGender: gender,
          });
        }

        if (phone.trim() !== oldPhone.trim()) {
          await changePhoneNumber({
            oldPhoneNumber: oldPhone,
            newPhoneNumber: phone.trim(),
          });
        }

        if (email.trim() !== oldEmail.trim()) {
          await changeEmail({
            oldEmail,
            newEmail: email.trim(),
          });
        }

        if (avatar && avatar.uri && !avatar.uri.startsWith('http')) {
          const formData = new FormData();

          formData.append('newAvatar', {
            uri: avatar.uri,
            name: avatar.fileName || 'avatar.jpg',
            type: avatar.type || 'image/jpeg',
          });

          await changeAvatar(formData);
        }
      }

      await fetchProfile();

      setIsEditing(false);

      Alert.alert(
        'Success',
        profileCreated
          ? 'Profile updated successfully.'
          : 'Profile created successfully.',
      );
    } catch (err) {
      // console.log('PROFILE UPDATE ERROR:', err.response?.data || err.message);

      Alert.alert(
        'Error',
        err.response?.data?.message || 'Profile update failed.',
      );
    } finally {
      setLoading(false);
    }
  };

  const renderGenderOption = (value, label, iconName) => {
    const selected = gender === value;

    return (
      <TouchableOpacity
        disabled={!isEditing}
        activeOpacity={0.8}
        style={[
          styles.genderBtn,
          {
            borderColor: selected ? theme.primary : '#ddd',
            borderWidth: selected ? 2 : 1,
            backgroundColor: selected ? theme.primary : theme.background,
          },
        ]}
        onPress={() => setGender(value)}
      >
        <Icon
          name={iconName}
          size={20}
          color={selected ? theme.text : theme.primary}
        />

        <Text
          style={[
            styles.genderText,
            {
              color: theme.text,
            },
          ]}
        >
          {label}
        </Text>

        <Icon
          name={selected ? 'radio-button-on' : 'radio-button-off'}
          size={20}
          color={selected ? theme.text : theme.primary}
        />
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={[styles.headerBtn, { borderColor: theme.primary }]}
          >
            <Icon name="arrow-back" size={24} color={theme.primary} />
          </TouchableOpacity>

          <Text style={[styles.headerTitle, { color: theme.primary }]}>
            My Profile
          </Text>

          {profileCreated && !isEditing ? (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setIsEditing(true)}
              style={[styles.headerBtn, { borderColor: theme.primary }]}
            >
              <Icon name="create-outline" size={22} color={theme.primary} />
            </TouchableOpacity>
          ) : (
            <View style={styles.headerBtnSpacer} />
          )}
        </View>

        {/* AVATAR */}

        <View style={styles.avatarSection}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.imageContainer}
            disabled={!isEditing}
            onPress={openImagePicker}
          >
            {avatar ? (
              <Image
                source={{ uri: avatar.uri }}
                style={[styles.avatar, { borderColor: theme.primary }]}
              />
            ) : (
              <View
                style={[
                  styles.placeholder,
                  {
                    borderColor: theme.primary,
                  },
                ]}
              >
                <Icon name="person" size={54} color={theme.primary} />
              </View>
            )}

            {isEditing && (
              <View
                style={[
                  styles.cameraBadge,
                  {
                    backgroundColor: theme.primary,
                    borderColor: theme.background,
                  },
                ]}
              >
                <Icon name="camera" size={18} color={theme.text} />
              </View>
            )}
          </TouchableOpacity>

          {name ? (
            <Text style={[styles.nameText, { color: theme.text }]}>{name}</Text>
          ) : null}

          <Text style={[styles.uploadText, { color: theme.text }]}>
            {isEditing ? 'Tap the photo to change it' : 'Rider profile'}
          </Text>
        </View>

        {/* NAME */}

        <Text style={[styles.label, { color: theme.text }]}>Full Name</Text>

        <View
          style={[
            styles.inputBox,
            {
              borderColor: theme.primary,
              backgroundColor: theme.background,
            },
          ]}
        >
          <Icon name="person-outline" size={20} color={theme.primary} />

          <TextInput
            value={name}
            editable={isEditing}
            onChangeText={setName}
            placeholder="Enter full name"
            placeholderTextColor="#888"
            style={[
              styles.input,
              {
                color: theme.text,
              },
            ]}
          />
        </View>

        {/* GENDER */}

        <Text style={[styles.label, { color: theme.text }]}>Gender</Text>

        <View style={styles.genderRow}>
          {renderGenderOption('MALE', 'Male', 'male')}
          {renderGenderOption('FEMALE', 'Female', 'female')}
        </View>

        {/* PHONE */}

        <Text style={[styles.label, { color: theme.text }]}>Phone Number</Text>

        <View
          style={[
            styles.inputBox,
            {
              borderColor: theme.primary,
              backgroundColor: theme.background,
            },
          ]}
        >
          <Icon name="call-outline" size={20} color={theme.primary} />

          <TextInput
            value={phone}
            editable={isEditing}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="Enter phone number"
            placeholderTextColor="#888"
            style={[
              styles.input,
              {
                color: isEditing ? theme.text : '#999',
              },
            ]}
          />
        </View>

        {/* EMAIL */}

        <Text style={[styles.label, { color: theme.text }]}>Email</Text>

        <View
          style={[
            styles.inputBox,
            {
              borderColor: theme.primary,
              backgroundColor: theme.background,
            },
          ]}
        >
          <Icon name="mail-outline" size={20} color={theme.primary} />

          <TextInput
            value={email}
            editable={isEditing}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="Enter email"
            placeholderTextColor="#888"
            style={[
              styles.input,
              {
                color: isEditing ? theme.text : '#999',
              },
            ]}
          />
        </View>
      </ScrollView>

      {/* SAVE / CANCEL */}

      {isEditing && (
        <View
          style={[
            styles.footer,
            {
              backgroundColor: theme.background,
              borderColor: '#ddd',
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.85}
            style={[
              styles.saveBtn,
              styles.rowButton,
              {
                backgroundColor: '#999',
              },
            ]}
            onPress={() => {
              fetchProfile();
              setIsEditing(false);
            }}
          >
            <Text style={styles.saveText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={[
              styles.saveBtn,
              styles.rowButton,
              styles.saveMain,
              {
                backgroundColor: '#F97316',
                opacity: loading ? 0.7 : 1,
              },
            ]}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveText}>
              {loading ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  container: {
    flex: 1,
  },

  scrollContent: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },

  // Header

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  headerBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerBtnSpacer: {
    width: 42,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },

  // Avatar

  avatarSection: {
    alignItems: 'center',
    marginBottom: 8,
  },

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
  },

  placeholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 4,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nameText: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 14,
  },

  uploadText: {
    textAlign: 'center',
    marginTop: 4,
    fontSize: 13,
    opacity: 0.6,
  },

  // Fields

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 18,
    marginLeft: 2,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 56,
  },

  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },

  genderRow: {
    flexDirection: 'row',
    gap: 12,
  },

  genderBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    borderRadius: 14,
    paddingHorizontal: 14,
  },

  genderText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },

  // Footer

  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: Platform.OS === 'ios' ? 30 : 18,
    borderTopWidth: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  saveBtn: {
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  rowButton: {
    flex: 1,
  },

  saveMain: {
    flex: 1.4,
  },

  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});