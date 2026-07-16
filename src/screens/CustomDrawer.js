import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useContext, useState, useEffect} from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ThemeContext } from '../Theme/ThemeContext';
import AsyncStorage from "@react-native-async-storage/async-storage";


const CustomDrawer = ({ navigation }) => {

  const { theme, toggleTheme, isDark } = useContext(ThemeContext);
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    const loadAvatar = async () => {
      const storedAvatar = await AsyncStorage.getItem("avatar");
      if (storedAvatar) {
        setAvatar(storedAvatar);
      }
    };

    loadAvatar();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");

    navigation.replace("Login");
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>

      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>

        <TouchableOpacity
          onPress={() => navigation.closeDrawer()}
          style={styles.closeBtn}
        >
          <Icon name="close" size={30} color="red" />
        </TouchableOpacity>

        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.avatar} />
        ) : (
          <Icon name="person" style={styles.profileIcon} />
        )}
      </View>

      {["Profile", "Wallet", "Help", "Settings"].map(
        (item) => (
          <TouchableOpacity
            key={item}
            style={styles.menuItem}
            onPress={() => {
              navigation.navigate(item);
              navigation.closeDrawer();
            }}
          >
            <Text style={[styles.menuText, { color: theme.text }]}>
              {item}
            </Text>
          </TouchableOpacity>
        )
      )}

      <TouchableOpacity style={styles.menuItem}>
        <Text style={styles.logout}
          onPress={handleLogout}>Log Out</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.emergencyBtn}>
        <Icon name="warning" size={18} color="#fff" />
        <Text style={styles.emergencyText}> Emergency</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={toggleTheme}
        style={styles.night}
      >
        <Text style={{ color: theme.text, fontSize: 18 }}>
          {isDark ? '☀ Day Mode' : '🌙 Night Mode'}
        </Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderColor: "#00bf63",
    borderRadius: 10,
  },

  closeBtn: {
    borderWidth: 3,
    borderColor: "#00bf63",
  },

  profileIcon: {
    fontSize: 50,
    borderWidth: 2,
    borderColor: "#00bf63",
    padding: 10,
    borderRadius: 40,
  },

  name: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 15,
  },

  menuItem: {
    paddingVertical: 12,
  },

  menuText: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
  },

  logout: {
    fontSize: 18,
    fontWeight: "700",
    color: "red",
    textAlign: "center",
  },

  emergencyBtn: {
    flexDirection: "row",
    backgroundColor: "red",
    padding: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  emergencyText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  night: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },
});

export default CustomDrawer