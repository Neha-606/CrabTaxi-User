import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';
import { createChatRoom, sendChatMessage } from '../api/chatApi';

export default function ChatSupport() {

  const { theme } = useContext(ThemeContext);

  const [roomId, setRoomId] = useState(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello! How can we help you?', from: 'support' }
  ]);

  const flatListRef = useRef();

  // ✅ Create chat room on load
  useEffect(() => {
    initChat();
  }, []);

  const initChat = async () => {
  try {
    const res = await createChatRoom();

    console.log("ROOM RESPONSE:", res);

    const id =
      res?._id ||
      res?.data?._id ||
      res?.data?.data?._id;

    if (!id) {
      console.log("❌ Room ID not found");
      return;
    }

    console.log("✅ ROOM ID SET:", id);
    setRoomId(id);

  } catch (error) {
    console.log("ROOM ERROR:", error);
  }
};

  // ✅ Send message
  const sendMessage = async () => {
    if (!message.trim()) return;

    if (!roomId) {
      console.log("Room not ready yet");
      return;
    }

    const userMessage = {
      id: Date.now().toString(),
      text: message,
      from: 'user'
    };

    // ✅ Optimistic UI update
    setMessages((prev) => [...prev, userMessage]);
    setMessage('');

    try {
      const res = await sendChatMessage({
        roomId,
        message
      });

      console.log("MESSAGE RESPONSE:", res);

      // ✅ Fix: correct reply handling
      const reply = res?.data?.reply || res?.reply;

      if (reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString() + "_bot",
            text: reply,
            from: 'support'
          }
        ]);
      }

    } catch (error) {
      console.log("SEND ERROR:", error);
    }
  };

  // ✅ Render messages
  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageBox,
        item.from === 'user'
          ? { backgroundColor: theme.primary, alignSelf: 'flex-end' }
          : { backgroundColor: theme.card, alignSelf: 'flex-start' }
      ]}
    >
      <Text style={[styles.messageText, { color: theme.text }]}>
        {item.text}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 10 }}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
      />

      <View style={[styles.inputContainer, { borderColor: theme.border }]}>
        <TextInput
          placeholder="Type your message..."
          placeholderTextColor={theme.placeholder}
          value={message}
          onChangeText={setMessage}
          style={[
            styles.input,
            {
              borderColor: theme.border,
              color: theme.text,
              backgroundColor: theme.card
            }
          ]}
        />

        <TouchableOpacity
          disabled={!roomId}
          style={[
            styles.sendBtn,
            { backgroundColor: roomId ? theme.primary : 'gray' }
          ]}
          onPress={sendMessage}
        >
          <Ionicons name="send" size={20} color={theme.buttonText} />
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15
  },

  messageBox: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 10,
    marginVertical: 6
  },

  messageText: {
    fontSize: 15,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingVertical: 10
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10
  },

  sendBtn: {
    padding: 12,
    borderRadius: 25
  }
});