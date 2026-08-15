import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

import React, {useContext, useState, useEffect} from 'react';

import Icon from 'react-native-vector-icons/MaterialIcons';

import {ThemeContext} from '../Theme/ThemeContext';

import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomDrawer = ({navigation}) => {
  const {theme, toggleTheme, isDark} = useContext(ThemeContext);

  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    const loadAvatar = async () => {
      try {
        const storedAvatar = await AsyncStorage.getItem('avatar');

        if (storedAvatar) {
          setAvatar(storedAvatar);
        }
      } catch (error) {
        console.log('LOAD AVATAR ERROR:', error);
      }
    };

    loadAvatar();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');

      navigation.replace('Login');
    } catch (error) {
      console.log('LOGOUT ERROR:', error);
    }
  };

  const handleNavigation = item => {
    if (item === 'Activity') {
      navigation.navigate('RideHistory', {
        screen: 'Activity',
      });
    } else {
      navigation.navigate(item);
    }

    navigation.closeDrawer();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => navigation.closeDrawer()}
          style={styles.closeBtn}>
          <Icon name="close" size={30} color="red" />
        </TouchableOpacity>

        {avatar ? (
          <Image
            source={{uri: avatar}}
            style={styles.avatar}
          />
        ) : (
          <Icon
            name="person"
            style={[
              styles.profileIcon,
              {
                color: theme.text,
              },
            ]}
          />
        )}

      </View>

      {/* ================= MENU ================= */}

      {['Profile', 'Wallet', 'Activity', 'Help', 'Settings'].map(item => (
        <TouchableOpacity
          key={item}
          style={styles.menuItem}
          onPress={() => handleNavigation(item)}>

          <Text
            style={[
              styles.menuText,
              {
                color: theme.text,
              },
            ]}>
            {item}
          </Text>

        </TouchableOpacity>
      ))}

      {/* ================= LOGOUT ================= */}

      <TouchableOpacity
        style={styles.menuItem}
        onPress={handleLogout}>

        <Text style={styles.logout}>
          Log Out
        </Text>

      </TouchableOpacity>

      {/* ================= EMERGENCY ================= */}

      <TouchableOpacity
        style={styles.emergencyBtn}
        onPress={() => {
          navigation.navigate('Emergency');
          navigation.closeDrawer();
        }}>

        <Icon
          name="warning"
          size={18}
          color="#fff"
        />

        <Text style={styles.emergencyText}>
          Emergency
        </Text>

      </TouchableOpacity>

      {/* ================= THEME ================= */}

      <TouchableOpacity
        onPress={toggleTheme}
        style={styles.night}>

        <Text
          style={{
            color: theme.text,
            fontSize: 18,
          }}>
          {isDark ? '☀ Day Mode' : '🌙 Night Mode'}
        </Text>

      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderColor: '#00bf63',
    borderRadius: 10,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  closeBtn: {
    borderWidth: 3,
    borderColor: '#00bf63',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#00bf63',
  },

  profileIcon: {
    fontSize: 50,
    borderWidth: 2,
    borderColor: '#00bf63',
    padding: 10,
    borderRadius: 40,
  },

  menuItem: {
    paddingVertical: 12,
  },

  menuText: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },

  logout: {
    fontSize: 18,
    fontWeight: '700',
    color: 'red',
    textAlign: 'center',
  },

  emergencyBtn: {
    flexDirection: 'row',
    backgroundColor: 'red',
    padding: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },

  emergencyText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  night: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
});

export default CustomDrawer;