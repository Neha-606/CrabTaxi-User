import React, {useState, useContext, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {ThemeContext} from '../Theme/ThemeContext';
import {
  createRoom,
  sendMessage as sendChatMessage,
} from '../api/chatApi';

export default function ChatSupport() {
  const {theme} = useContext(ThemeContext);

  const [roomId, setRoomId] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [isCreatingRoom, setIsCreatingRoom] = useState(true);

  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hello! How can we help you today?',
      from: 'support',
      time: 'Now',
    },
  ]);

  const flatListRef = useRef(null);

  const quickQuestions = [
    'Where is my ride?',
    'Payment issue',
    'Cancel my ride',
    'Refund status',
    'Account issue',
  ];

  // ---------------------------------------
  // AUTOMATED ANSWERS
  // ---------------------------------------

  const automatedAnswers = {
    'Where is my ride?':
      'You can check your current ride status from the Ride Tracking screen. If a driver has been assigned, you will see the driver location and ride status there.',

    'Payment issue':
      'Sorry you are facing a payment issue. Please check your payment method and try again. If the amount was deducted but your ride was not confirmed, the payment will be reviewed and the refund will be processed according to the payment status.',

    'Cancel my ride':
      'You can cancel your ride from the active ride screen by selecting the Cancel Ride option. Please note that cancellation charges may apply depending on the ride status.',

    'Refund status':
      'You can check your refund status from the Payment & Refund section. If your refund has been initiated, it may take some time to reflect in your original payment method.',

    'Account issue':
      'I can help with your account issue. Please check your profile details and account settings. If you are unable to access your account, please contact our support team for further assistance.',
  };

  // ---------------------------------------
  // CREATE CHAT ROOM
  // ---------------------------------------

  useEffect(() => {
    initChat();
  }, []);

  const initChat = async () => {
    try {
      setIsCreatingRoom(true);

      console.log('Creating support chat room...');

      const res = await createRoom({
        roomType: 'SUPPORT',
      });

      console.log(
        'ROOM RESPONSE:',
        JSON.stringify(res?.data ?? res, null, 2),
      );

      const roomData =
        res?.data?.data ||
        res?.data?.room ||
        res?.data ||
        res;

      const id =
        roomData?._id ||
        roomData?.id ||
        roomData?.roomId;

      if (!id) {
        console.log('Room ID not found in response');
        return;
      }

      setRoomId(id);

      console.log('CHAT ROOM CREATED:', id);
    } catch (error) {
      console.log(
        'ROOM CREATION ERROR:',
        error?.response?.data ||
          error?.message ||
          error,
      );
    } finally {
      setIsCreatingRoom(false);
    }
  };

  // ---------------------------------------
  // QUICK QUESTION
  // ---------------------------------------

  const handleQuickQuestion = async question => {
    if (isSending) {
      console.log('Quick question blocked: message is sending');
      return;
    }

    const automatedAnswer =
      automatedAnswers[question] ||
      'Thanks for contacting CamCabs Support. Our support team will help you with your request.';

    console.log('QUICK QUESTION SELECTED:', question);

    // If room doesn't exist, create it first
    if (!roomId) {
      console.log(
        'Room ID missing. Creating support room...',
      );

      try {
        setIsCreatingRoom(true);

        const res = await createRoom({
          roomType: 'SUPPORT',
        });

        console.log(
          'ROOM RESPONSE:',
          JSON.stringify(res?.data ?? res, null, 2),
        );

        const roomData =
          res?.data?.data ||
          res?.data?.room ||
          res?.data ||
          res;

        const id =
          roomData?._id ||
          roomData?.id ||
          roomData?.roomId;

        if (!id) {
          console.log('Room ID not found');
          return;
        }

        setRoomId(id);

        console.log('CHAT ROOM CREATED:', id);

        await sendQuickQuestion(
          id,
          question,
          automatedAnswer,
        );
      } catch (error) {
        console.log(
          'ROOM CREATION ERROR:',
          error?.response?.data ||
            error?.message ||
            error,
        );
      } finally {
        setIsCreatingRoom(false);
      }

      return;
    }

    await sendQuickQuestion(
      roomId,
      question,
      automatedAnswer,
    );
  };

  // ---------------------------------------
  // SEND QUICK QUESTION
  // ---------------------------------------

  const sendQuickQuestion = async (
    currentRoomId,
    question,
    automatedAnswer,
  ) => {
    try {
      setIsSending(true);

      // Show user's selected question immediately
      const userMessage = {
        id: `${Date.now()}_user`,
        text: question,
        from: 'user',
        time: 'Now',
      };

      setMessages(prev => [
        ...prev,
        userMessage,
      ]);

      console.log(
        'Sending quick question:',
        question,
      );

      // Send question to backend
      const res = await sendChatMessage({
        roomId: currentRoomId,
        message: question,
      });

      console.log(
        'QUICK QUESTION RESPONSE:',
        JSON.stringify(
          res?.data ?? res,
          null,
          2,
        ),
      );

      /*
       * The predefined automated answer is displayed
       * after a small delay to make the chat feel natural.
       */
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: `${Date.now()}_support`,
            text: automatedAnswer,
            from: 'support',
            time: 'Now',
          },
        ]);
      }, 500);
    } catch (error) {
      console.log(
        'QUICK QUESTION SEND ERROR:',
        error?.response?.data ||
          error?.message ||
          error,
      );

      // Show automated answer even if API fails
      setMessages(prev => [
        ...prev,
        {
          id: `${Date.now()}_error`,
          text: automatedAnswer,
          from: 'support',
          time: 'Now',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  // ---------------------------------------
  // RENDER MESSAGE
  // ---------------------------------------

  const renderItem = ({item}) => {
    const isUser = item.from === 'user';

    return (
      <View
        style={[
          styles.messageRow,
          isUser
            ? styles.userMessageRow
            : styles.supportMessageRow,
        ]}>

        {!isUser && (
          <View
            style={[
              styles.supportAvatar,
              {
                backgroundColor: theme.primary,
              },
            ]}>
            <Ionicons
              name="headset-outline"
              size={17}
              color="#fff"
            />
          </View>
        )}

        <View
          style={[
            styles.messageContent,
            isUser
              ? {
                  backgroundColor: theme.primary,
                  borderBottomRightRadius: 5,
                }
              : {
                  backgroundColor: theme.card,
                  borderBottomLeftRadius: 5,
                },
          ]}>

          <Text
            style={[
              styles.messageText,
              {
                color: isUser
                  ? theme.buttonText
                  : theme.text,
              },
            ]}>
            {item.text}
          </Text>

          <Text
            style={[
              styles.messageTime,
              {
                color: isUser
                  ? theme.buttonText
                  : theme.text,
              },
            ]}>
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  // ---------------------------------------
  // UI
  // ---------------------------------------

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      {/* HEADER */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.card,
            borderBottomColor: theme.border,
          },
        ]}>

        <View
          style={[
            styles.headerAvatar,
            {
              backgroundColor: theme.primary,
            },
          ]}>
          <Ionicons
            name="headset-outline"
            size={22}
            color="#fff"
          />
        </View>

        <View style={styles.headerInfo}>
          <Text
            style={[
              styles.headerTitle,
              {
                color: theme.text,
              },
            ]}>
            Support Team
          </Text>

          <View style={styles.onlineRow}>
            <View
              style={[
                styles.onlineDot,
                {
                  backgroundColor: theme.primary,
                },
              ]}
            />

            <Text
              style={[
                styles.onlineText,
                {
                  color: theme.text,
                },
              ]}>
              Usually replies instantly
            </Text>
          </View>
        </View>

        <Ionicons
          name="ellipsis-vertical"
          size={21}
          color={theme.text}
        />
      </View>

      {/* CHAT */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.chatContent}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({
            animated: true,
          })
        }
        ListHeaderComponent={
          <View style={styles.welcomeContainer}>

            <View
              style={[
                styles.welcomeIcon,
                {
                  backgroundColor: theme.primary,
                },
              ]}>
              <Ionicons
                name="chatbubbles-outline"
                size={22}
                color="#fff"
              />
            </View>

            <Text
              style={[
                styles.welcomeTitle,
                {
                  color: theme.text,
                },
              ]}>
              Welcome to CamCabs Support
            </Text>

            <Text
              style={[
                styles.welcomeText,
                {
                  color: theme.text,
                },
              ]}>
              Choose a quick question below to
              get instant help.
            </Text>
          </View>
        }
        ListFooterComponent={
          isSending ? (
            <View style={styles.typingContainer}>
              <View
                style={[
                  styles.typingBubble,
                  {
                    backgroundColor: theme.card,
                  },
                ]}>

                <ActivityIndicator
                  size="small"
                  color={theme.primary}
                />

                <Text
                  style={[
                    styles.typingText,
                    {
                      color: theme.text,
                    },
                  ]}>
                  Support is typing...
                </Text>
              </View>
            </View>
          ) : null
        }
      />

      {/* QUICK QUESTIONS */}
      <View
        style={[
          styles.quickSection,
          {
            backgroundColor: theme.background,
          },
        ]}>

        <Text
          style={[
            styles.quickTitle,
            {
              color: theme.text,
            },
          ]}>
          Quick questions
        </Text>

        <FlatList
          horizontal
          data={quickQuestions}
          keyExtractor={item => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickList}
          renderItem={({item}) => (
            <TouchableOpacity
              activeOpacity={0.75}
              disabled={isSending || isCreatingRoom}
              onPress={() =>
                handleQuickQuestion(item)
              }
              style={[
                styles.quickChip,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.primary,
                  opacity:
                    isSending || isCreatingRoom
                      ? 0.5
                      : 1,
                },
              ]}>

              <Text
                style={[
                  styles.quickChipText,
                  {
                    color: theme.text,
                  },
                ]}>
                {item}
              </Text>

              <Ionicons
                name="arrow-forward"
                size={14}
                color={theme.primary}
                style={styles.quickIcon}
              />
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

// ---------------------------------------
// STYLES
// ---------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // HEADER
  header: {
    minHeight: 72,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
  },

  headerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  headerInfo: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },

  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 7,
    marginRight: 6,
  },

  onlineText: {
    fontSize: 11.5,
    opacity: 0.55,
  },

  // CHAT
  chatContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },

  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 20,
  },

  welcomeIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  welcomeTitle: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 5,
  },

  welcomeText: {
    fontSize: 12.5,
    lineHeight: 18,
    opacity: 0.55,
    textAlign: 'center',
  },

  // MESSAGES
  messageRow: {
    width: '100%',
    flexDirection: 'row',
    marginVertical: 5,
  },

  userMessageRow: {
    justifyContent: 'flex-end',
  },

  supportMessageRow: {
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },

  supportAvatar: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  messageContent: {
    maxWidth: '76%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 17,
  },

  messageText: {
    fontSize: 14.5,
    lineHeight: 20,
  },

  messageTime: {
    fontSize: 9.5,
    opacity: 0.55,
    marginTop: 5,
    textAlign: 'right',
  },

  // TYPING
  typingContainer: {
    marginTop: 6,
    alignItems: 'flex-start',
    paddingLeft: 38,
  },

  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 15,
  },

  typingText: {
    fontSize: 11,
    opacity: 0.55,
    marginLeft: 7,
  },

  // QUICK QUESTIONS
  quickSection: {
    paddingTop: 10,
    paddingBottom: 12,
  },

  quickTitle: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 16,
    marginBottom: 8,
    opacity: 0.65,
  },

  quickList: {
    paddingHorizontal: 16,
  },

  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },

  quickChipText: {
    fontSize: 12,
    fontWeight: '500',
  },

  quickIcon: {
    marginLeft: 6,
  },
});
