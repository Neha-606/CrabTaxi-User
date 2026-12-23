
import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import socket from '../utils/socket';
import { ThemeContext } from '../Theme/ThemeContext';
import { getMessages } from '../api/chatApi';

const COLORS = {
  primary: '#F97316',
  white: '#FFFFFF',
  black: '#111827',
  muted: '#9CA3AF',
  incoming: '#FFFFFF',
  border: '#E5E7EB',
};

const ChatScreen = ({ route, navigation }) => {
  const {
    roomId,
    ride,
    driver,
    passengerId,
  } = route?.params || {};

  const { theme } = useContext(ThemeContext);

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const flatListRef = useRef(null);
  const inputRef = useRef(null);
  const mountedRef = useRef(true);

  const screenBackground = theme?.background || '#F5F6FA';
  const textColor = theme?.text || COLORS.black;
  const cardColor = theme?.card || COLORS.white;
  const secondaryText = theme?.secondaryText || '#6B7280';
  const borderColor = theme?.border || COLORS.border;

  const driverName =
    driver?.name ||
    driver?.fullName ||
    driver?.user?.name ||
    'Your Driver';

  const driverInitial = driverName.charAt(0).toUpperCase();

  const getMessageId = message =>
    message?._id ||
    message?.id ||
    message?.messageId ||
    null;

  const mergeMessages = useCallback((existing, incoming) => {
    const combined = [...existing];

    incoming.forEach(message => {
      const incomingId = getMessageId(message);

      const alreadyExists = incomingId
        ? combined.some(
            item => getMessageId(item) === incomingId,
          )
        : false;

      if (!alreadyExists) {
        combined.push(message);
      }
    });

    return combined;
  }, []);

  // Load previous messages
  const loadMessages = useCallback(async () => {
    if (!roomId) {
      setLoading(false);
      return;
    }

    try {
      const response = await getMessages(roomId);

      const responseData = response?.data?.data;

      const previousMessages = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.messages)
          ? responseData.messages
          : [];

      if (mountedRef.current) {
        setMessages(previousMessages);
      }
    } catch (error) {
      console.log(
        'Failed to load chat messages:',
        error?.response?.data || error?.message || error,
      );
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [roomId]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  // Join chat room and receive new messages
  useEffect(() => {
    if (!roomId) return;

    socket.emit('joinRoom', { roomId });

    const handleNewMessage = message => {
      if (!message) return;

      // Ignore messages explicitly belonging to another room.
      if (message.roomId && message.roomId !== roomId) {
        const messageRoomId =
          typeof message.roomId === 'object'
            ? message.roomId?._id
            : message.roomId;

        if (messageRoomId && messageRoomId !== roomId) {
          return;
        }
      }

      setMessages(previous =>
        mergeMessages(previous, [message]),
      );
    };

    socket.on('newMessage', handleNewMessage);

    return () => {
      socket.off('newMessage', handleNewMessage);
    };
  }, [roomId, mergeMessages]);

  // Scroll when messages change
  useEffect(() => {
    if (messages.length === 0) return;

    const scrollToLatest = () => {
      flatListRef.current?.scrollToEnd({ animated: true });
    };

    const frame = requestAnimationFrame(scrollToLatest);

    return () => cancelAnimationFrame(frame);
  }, [messages.length]);

  const sendMessage = () => {
    const trimmedText = text.trim();

    if (!trimmedText || sending || !roomId) return;

    if (!passengerId) {
      console.warn('Cannot send message: passengerId is missing.');
      return;
    }

    const payload = {
      roomId,
      senderRole: 'USER',
      senderId: passengerId,
      text: trimmedText,
    };

    setSending(true);

    // Preserve the existing backend socket event and payload.
    socket.emit('sendMessage', payload);

    setText('');
    setSending(false);
  };

  const formatTime = value => {
    if (!value) return '';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '';

    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderMessage = ({ item }) => {
    const mine = item?.senderRole === 'USER';

    const messageText =
      typeof item?.text === 'string' ? item.text : '';

    const timestamp = formatTime(
      item?.createdAt || item?.timestamp || item?.updatedAt,
    );

    return (
      <View
        style={[
          styles.messageRow,
          mine ? styles.myMessageRow : styles.otherMessageRow,
        ]}
      >
        {!mine && (
          <View
            style={[
              styles.smallAvatar,
              { backgroundColor: '#FFEDD5' },
            ]}
          >
            <Text style={styles.smallAvatarText}>
              {driverInitial}
            </Text>
          </View>
        )}

        <View
          style={[
            styles.messageBubble,
            mine
              ? styles.myBubble
              : [
                  styles.otherBubble,
                  {
                    backgroundColor: cardColor,
                    borderColor,
                  },
                ],
          ]}
        >
          <Text
            style={[
              styles.messageText,
              { color: mine ? COLORS.white : textColor },
            ]}
          >
            {messageText}
          </Text>

          {!!timestamp && (
            <Text
              style={[
                styles.messageTime,
                {
                  color: mine
                    ? 'rgba(255,255,255,0.78)'
                    : secondaryText,
                },
              ]}
            >
              {timestamp}
            </Text>
          )}
        </View>
      </View>
    );
  };

  const rideReference =
    ride?.bookingId ||
    ride?.rideId ||
    ride?._id ||
    null;

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        { backgroundColor: screenBackground },
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
    >
      <StatusBar
        backgroundColor={cardColor}
        barStyle={
          Platform.OS === 'ios'
            ? 'dark-content'
            : 'dark-content'
        }
      />

      {/* Chat header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: cardColor,
            borderBottomColor: borderColor,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color={textColor}
          />
        </TouchableOpacity>

        <View style={styles.headerAvatar}>
          <Text style={styles.headerAvatarText}>
            {driverInitial}
          </Text>
          <View style={styles.onlineDot} />
        </View>

        <View style={styles.headerInfo}>
          <Text
            style={[styles.headerName, { color: textColor }]}
            numberOfLines={1}
          >
            {driverName}
          </Text>

          <Text
            style={[
              styles.headerSubtitle,
              { color: secondaryText },
            ]}
          >
            CamCabs ride chat
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="chatbubbles-outline"
            size={23}
            color={COLORS.primary}
          />
        </View>
      </View>

      {/* Ride reference strip */}
      {rideReference ? (
        <View
          style={[
            styles.rideStrip,
            {
              backgroundColor: cardColor,
              borderColor,
            },
          ]}
        >
          <Ionicons
            name="car-outline"
            size={18}
            color={COLORS.primary}
          />
          <Text
            style={[styles.rideStripText, { color: textColor }]}
            numberOfLines={1}
          >
            Ride ID: {String(rideReference).slice(-10)}
          </Text>
          <View style={styles.secureLabel}>
            <Ionicons
              name="shield-checkmark-outline"
              size={13}
              color="#16A34A"
            />
            <Text style={styles.secureText}>Chat</Text>
          </View>
        </View>
      ) : null}

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item, index) =>
          String(getMessageId(item) || `message-${index}`)
        }
        contentContainerStyle={[
          styles.messagesContent,
          messages.length === 0 && styles.emptyListContent,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }}
        ListHeaderComponent={
          <View style={styles.welcomeSection}>
            <View style={styles.welcomeIcon}>
              <Ionicons
                name="lock-closed-outline"
                size={15}
                color={COLORS.primary}
              />
            </View>
            <Text
              style={[
                styles.welcomeText,
                { color: secondaryText },
              ]}
            >
              Keep your ride communication clear and respectful.
            </Text>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <View style={styles.emptyState}>
              <ActivityIndicator
                size="large"
                color={COLORS.primary}
              />
              <Text
                style={[
                  styles.emptyTitle,
                  { color: textColor },
                ]}
              >
                Loading conversation...
              </Text>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={34}
                  color={COLORS.primary}
                />
              </View>
              <Text
                style={[
                  styles.emptyTitle,
                  { color: textColor },
                ]}
              >
                Start a conversation
              </Text>
              <Text
                style={[
                  styles.emptySubtitle,
                  { color: secondaryText },
                ]}
              >
                Send a message to communicate about your ride.
              </Text>
            </View>
          )
        }
      />

      {/* Composer */}
      <View
        style={[
          styles.composerContainer,
          {
            backgroundColor: cardColor,
            borderTopColor: borderColor,
          },
        ]}
      >
        <View
          style={[
            styles.inputWrapper,
            {
              backgroundColor: screenBackground,
              borderColor,
            },
          ]}
        >
          <TextInput
            ref={inputRef}
            value={text}
            onChangeText={setText}
            placeholder="Type your message..."
            placeholderTextColor={secondaryText}
            style={[styles.input, { color: textColor }]}
            multiline
            maxLength={1000}
            textAlignVertical="center"
            returnKeyType="default"
            accessibilityLabel="Message input"
          />

          {!!text.trim() && (
            <TouchableOpacity
              onPress={() => setText('')}
              style={styles.clearButton}
              accessibilityLabel="Clear message"
            >
              <Ionicons
                name="close-circle"
                size={19}
                color={secondaryText}
              />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          onPress={sendMessage}
          disabled={!text.trim() || sending || !roomId}
          activeOpacity={0.8}
          style={[
            styles.sendButton,
            (!text.trim() || sending || !roomId) &&
              styles.sendButtonDisabled,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Send message"
        >
          <Ionicons
            name="send"
            size={20}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.bottomNote,
          { backgroundColor: cardColor },
        ]}
      >
        <Ionicons
          name="shield-checkmark-outline"
          size={12}
          color={secondaryText}
        />
        <Text
          style={[
            styles.bottomNoteText,
            { color: secondaryText },
          ]}
        >
          Be respectful and never share sensitive information.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },

  backButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  headerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
    position: 'relative',
  },

  headerAvatarText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#C2410C',
  },

  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  headerName: {
    fontSize: 16,
    fontWeight: '800',
  },

  headerSubtitle: {
    fontSize: 12,
    marginTop: 3,
  },

  headerIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  rideStrip: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
    marginTop: 12,
    marginBottom: 3,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },

  rideStripText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
  },

  secureLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  secureText: {
    fontSize: 11,
    color: '#16A34A',
    fontWeight: '700',
  },

  messagesContent: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 18,
    flexGrow: 1,
  },

  emptyListContent: {
    flexGrow: 1,
  },

  welcomeSection: {
    alignSelf: 'center',
    alignItems: 'center',
    maxWidth: '88%',
    marginTop: 10,
    marginBottom: 22,
  },

  welcomeIcon: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  welcomeText: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },

  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 13,
  },

  myMessageRow: {
    justifyContent: 'flex-end',
  },

  otherMessageRow: {
    justifyContent: 'flex-start',
  },

  smallAvatar: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 7,
    marginBottom: 2,
  },

  smallAvatarText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#C2410C',
  },

  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 14,
    paddingTop: 11,
    paddingBottom: 8,
    borderRadius: 18,
  },

  myBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 5,
  },

  otherBubble: {
    borderWidth: 1,
    borderBottomLeftRadius: 5,
  },

  messageText: {
    fontSize: 14,
    lineHeight: 21,
  },

  messageTime: {
    fontSize: 10,
    textAlign: 'right',
    marginTop: 5,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingVertical: 28,
    flex: 1,
  },

  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 7,
  },

  emptySubtitle: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },

  composerContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 9,
  },

  inputWrapper: {
    flex: 1,
    minHeight: 47,
    maxHeight: 120,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 24,
    paddingLeft: 16,
    paddingRight: 9,
  },

  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 110,
    paddingTop: Platform.OS === 'ios' ? 12 : 8,
    paddingBottom: Platform.OS === 'ios' ? 12 : 8,
    fontSize: 14,
  },

  clearButton: {
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sendButton: {
    width: 47,
    height: 47,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendButtonDisabled: {
    backgroundColor: '#FDBA74',
  },

  bottomNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingBottom: Platform.OS === 'ios' ? 8 : 10,
    gap: 5,
  },

  bottomNoteText: {
    fontSize: 10,
    textAlign: 'center',
  },
});