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

      // console.log('PROFILE RESPONSE:', res);

      const userData = res?.data?.[0];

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
      // console.log(
      //   'FETCH PROFILE ERROR:',
      //   error.response?.data || error.message,
      // );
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

  return (
    <ScrollView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 25,
        }}
      >
        {/* Back Button */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={28} color={theme.primary} />
        </TouchableOpacity>

        {/* Title */}
        <Text
          style={{
            fontSize: 28,
            fontWeight: '700',
            color: theme.primary,
          }}
        >
          My Profile
        </Text>

        {/* Edit Button */}
        {profileCreated ? (
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            <Icon name="create-outline" size={28} color={theme.primary} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 28 }} />
        )}
      </View>
      {/* IMAGE */}
      <TouchableOpacity
        style={styles.imageContainer}
        disabled={!isEditing}
        onPress={openImagePicker}
      >
        {avatar ? (
          <Image source={{ uri: avatar.uri }} style={styles.avatar} />
        ) : (
          <View
            style={[
              styles.placeholder,
              {
                borderColor: theme.primary,
              },
            ]}
          >
            <Icon name="camera" size={40} color={theme.primary} />
          </View>
        )}
      </TouchableOpacity>

      <Text style={[styles.uploadText, { color: theme.text }]}>
        Upload Profile Photo
      </Text>

      {/* NAME */}
      <Text style={[styles.label, { color: theme.text }]}>Full Name</Text>

      <TextInput
        value={name}
        editable={isEditing}
        onChangeText={setName}
        placeholder="Enter full name"
        placeholderTextColor="#888"
        style={[
          styles.input,
          {
            borderColor: theme.primary,
            color: theme.text,
          },
        ]}
      />

      {/* GENDER */}
      <Text style={[styles.label, { color: theme.text }]}>Gender</Text>

      <View style={styles.genderRow}>
        <TouchableOpacity
          disabled={!isEditing}
          style={styles.genderBtn}
          onPress={() => setGender('MALE')}
        >
          <Icon
            name={gender === 'MALE' ? 'radio-button-on' : 'radio-button-off'}
            size={22}
            color={theme.primary}
          />

          <Text
            style={{
              color: theme.text,
              marginLeft: 5,
            }}
          >
            Male
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={!isEditing}
          style={styles.genderBtn}
          onPress={() => setGender('FEMALE')}
        >
          <Icon
            name={gender === 'FEMALE' ? 'radio-button-on' : 'radio-button-off'}
            size={22}
            color={theme.primary}
          />

          <Text
            style={{
              color: theme.text,
              marginLeft: 5,
            }}
          >
            Female
          </Text>
        </TouchableOpacity>
      </View>

      {/* PHONE */}
      <Text style={[styles.label, { color: theme.text }]}>Phone Number</Text>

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
            borderColor: theme.primary,
            color: isEditing ? theme.text : '#999',
          },
        ]}
      />

      {/* EMAIL */}
      <Text style={[styles.label, { color: theme.text }]}>Email</Text>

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
            borderColor: theme.primary,
            color: isEditing ? theme.text : '#999',
          },
        ]}
      />

      {/* SAVE */}
      {isEditing && (
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.saveBtn,
              styles.rowButton,
              {
                backgroundColor: '#00bf63',
              },
            ]}
            onPress={handleSave}
          >
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity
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
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  imageContainer: {
    alignItems: 'center',
    marginTop: 10,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  placeholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  uploadText: {
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    fontSize: 16,
  },

  genderRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },

  genderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  saveBtn: {
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  rowButton: {
    flex: 1,
    marginHorizontal: 5,
  },

  saveBtn: {
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
