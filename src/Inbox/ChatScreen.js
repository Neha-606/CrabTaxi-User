import React, { useState, useEffect, useRef, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import socket from "../utils/socket";
import { ThemeContext } from "../Theme/ThemeContext";
import { getMessages } from "../api/chatApi";

const ChatScreen = ({ route }) => {

 const {
  roomId,
  ride,
  driver,
  passengerId,
} = route.params;

  const { theme } = useContext(ThemeContext);

  const [messages, setMessages] = useState([]);

  const [text, setText] = useState("");

  const flatListRef = useRef(null);

  // Join Room
  useEffect(() => {
  console.log("Joining room:", roomId);

  socket.emit("joinRoom", { roomId });
}, [roomId]);

  // Load old messages
  useEffect(() => {
  console.log("Calling loadMessages()");
  loadMessages();
}, [roomId]);

  const loadMessages = async () => {

    try {

      const res = await getMessages(roomId);

     console.log("MESSAGES API =", res.data);

setMessages(res.data.data);

    } catch (err) {

      console.log(err);

    }

  };

  // Receive messages
 useEffect(() => {
  console.log("Registering newMessage listener");

  const handler = (message) => {
    console.log("Received message:", message);
    setMessages(prev => [...prev, message]);
  };

  socket.on("newMessage", handler);

  return () => {
    console.log("Removing newMessage listener");
    socket.off("newMessage", handler);
  };
}, []);

  // Send
  const send = () => {
  if (!text.trim()) return;

  console.log("Sending message...");
  console.log({
    roomId,
    senderRole: "USER",
    senderId: passengerId,
    text,
  });

  socket.emit("sendMessage", {
    roomId,
    senderRole: "USER",
    senderId: passengerId,
    text,
  });

  setText("");
};

  const renderItem = ({ item }) => {

    const mine = item.senderRole === "USER";

    return (

      <View
        style={[
          styles.message,
          {
            alignSelf: mine ? "flex-end" : "flex-start",
            backgroundColor: mine ? "#2196F3" : "#ddd",
          },
        ]}
      >
        <Text
          style={{
            color: mine ? "#fff" : "#000",
          }}
        >
          {item.text}
        </Text>
      </View>

    );

  };

  return (

    <KeyboardAvoidingView
      style={{
        flex: 1,
        backgroundColor: theme.background,
      }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({
            animated: true,
          })
        }
      />

      <View style={styles.bottom}>

        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type message..."
          style={styles.input}
        />

        <TouchableOpacity
          onPress={send}
          style={styles.send}
        >

          <Ionicons
            name="send"
            color="#fff"
            size={22}
          />

        </TouchableOpacity>

      </View>

    </KeyboardAvoidingView>

  );

};

export default ChatScreen;

const styles = StyleSheet.create({

  message: {

    padding: 12,

    margin: 8,

    borderRadius: 10,

    maxWidth: "75%",

  },

  bottom: {

    flexDirection: "row",

    padding: 10,

  },

  input: {

    flex: 1,

    borderWidth: 1,

    borderColor: "#ccc",

    borderRadius: 30,

    paddingHorizontal: 15,

  },

  send: {

    marginLeft: 10,

    backgroundColor: "#2196F3",

    justifyContent: "center",

    alignItems: "center",

    width: 50,

    borderRadius: 25,

  },

});