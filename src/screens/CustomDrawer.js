import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';

import React, {useContext, useState, useEffect} from 'react';

import Icon from 'react-native-vector-icons/MaterialIcons';

import {ThemeContext} from '../Theme/ThemeContext';

import AsyncStorage from '@react-native-async-storage/async-storage';

const MENU_ITEMS = [
  {name: 'Profile', icon: 'person-outline'},
  {name: 'Wallet', icon: 'account-balance-wallet'},
  {name: 'Activity', icon: 'history'},
  {name: 'Help', icon: 'help-outline'},
  {name: 'Settings', icon: 'settings'},
];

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
        screen: 'PastRides',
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
        <View style={styles.headerTop}>
          <View style={styles.headerSpacer} />

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.closeDrawer()}
            style={styles.closeBtn}>
            <Icon name="close" size={22} color="red" />
          </TouchableOpacity>
        </View>

        {avatar ? (
          <Image source={{uri: avatar}} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Icon
              name="person"
              size={48}
              color={theme.text}
            />
          </View>
        )}

        <Text style={[styles.headerTitle, {color: theme.text}]}>
          My Account
        </Text>
      </View>

      <View style={styles.divider} />

      {/* ================= MENU ================= */}

      <ScrollView
        style={styles.menuScroll}
        showsVerticalScrollIndicator={false}>
        {MENU_ITEMS.map(item => (
          <TouchableOpacity
            key={item.name}
            activeOpacity={0.7}
            style={styles.menuItem}
            onPress={() => handleNavigation(item.name)}>
            <View style={styles.menuIconBox}>
              <Icon name={item.icon} size={22} color="#F97316" />
            </View>

            <Text
              style={[
                styles.menuText,
                {
                  color: theme.text,
                },
              ]}>
              {item.name}
            </Text>

            <Icon
              name="chevron-right"
              size={24}
              color="#F97316"
            />
          </TouchableOpacity>
        ))}

        {/* ================= LOGOUT ================= */}

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.menuItem}
          onPress={handleLogout}>
          <View style={styles.logoutIconBox}>
            <Icon name="logout" size={22} color="red" />
          </View>

          <Text style={styles.logout}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ================= BOTTOM ACTIONS ================= */}

      <View style={styles.bottom}>
        {/* THEME */}

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={toggleTheme}
          style={styles.night}>
          <Text
            style={{
              color: theme.text,
              fontSize: 16,
              fontWeight: '600',
            }}>
            {isDark ? '☀ Day Mode' : '🌙 Night Mode'}
          </Text>
        </TouchableOpacity>

        {/* EMERGENCY */}

        {/* <TouchableOpacity
          activeOpacity={0.85}
          style={styles.emergencyBtn}
          onPress={() => {
            navigation.navigate('Emergency');
            navigation.closeDrawer();
          }}>
          <Icon name="warning" size={20} color="#fff" />

          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 36,
    paddingBottom: 20,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderColor: '#F97316',
    borderRadius: 10,
  },

  // Header

  header: {
    alignItems: 'center',
  },

  headerTop: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerSpacer: {
    width: 36,
  },

  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#F97316',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#F97316',
    marginTop: -6,
  },

  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#F97316',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -6,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#F97316',
    opacity: 0.4,
    marginVertical: 20,
  },

  // Menu

  menuScroll: {
    flex: 1,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 6,
  },

  menuIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#F97316',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  logoutIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  menuText: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
  },

  logout: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: 'red',
  },

  // Bottom

  bottom: {
    paddingTop: 12,
  },

  night: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },

  emergencyBtn: {
    flexDirection: 'row',
    backgroundColor: 'red',
    minHeight: 54,
    paddingHorizontal: 14,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },

  emergencyText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
  },
});

export default CustomDrawer;