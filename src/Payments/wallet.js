import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemeContext } from '../Theme/ThemeContext';

const Wallet = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);

  const transactions = [
    {
      title: 'Ride 1',
      subtitle: 'Ride payment',
      amount: '+$7.00',
      icon: 'car-outline',
      type: 'credit',
    },
    {
      title: 'Platform Fee',
      subtitle: 'Service charge',
      amount: '-$5.00',
      icon: 'receipt-outline',
      type: 'debit',
    },
  ];

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle={
          theme.background === '#000000' ||
          theme.background === '#121212'
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>

          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={[
                styles.backButton,
                {
                  backgroundColor:
                    theme.card || theme.background,
                  borderColor:
                    theme.border || 'rgba(128,128,128,0.20)',
                },
              ]}
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
            >
              <Icon
                name="close-outline"
                size={24}
                color={theme.text}
              />
            </TouchableOpacity>

            <View style={styles.headerTitleContainer}>
              <Text
                style={[
                  styles.headerText,
                  { color: theme.text },
                ]}
              >
                Wallet
              </Text>

              <Text
                style={[
                  styles.headerSubtitle,
                  {
                    color:
                      theme.secondaryText || '#777',
                  },
                ]}
              >
                Manage your balance and transactions
              </Text>
            </View>

            <View style={styles.headerSpacer} />
          </View>

          {/* Balance Card */}
          <View
            style={[
              styles.balanceCard,
              {
                backgroundColor: theme.primary,
              },
            ]}
          >
            <View style={styles.balanceTopRow}>
              <View>
                <Text style={styles.balanceLabel}>
                  Available Balance
                </Text>

                <Text style={styles.balanceAmount}>
                  $12.00
                </Text>
              </View>

              <View style={styles.walletIconContainer}>
                <Icon
                  name="wallet-outline"
                  size={30}
                  color="#fff"
                />
              </View>
            </View>

            <View style={styles.balanceBottomRow}>
              <View style={styles.balanceStatus}>
                <Icon
                  name="checkmark-circle"
                  size={16}
                  color="#fff"
                />

                <Text style={styles.balanceStatusText}>
                  Wallet active
                </Text>
              </View>

              <Text style={styles.currencyText}>
                USD
              </Text>
            </View>
          </View>

          {/* Wallet Actions */}
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Wallet Actions
          </Text>

          <View style={styles.actionContainer}>
            {/* Recharge */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                styles.primaryAction,
                {
                  backgroundColor: theme.primary,
                },
              ]}
              onPress={() =>
                navigation.navigate('PaymentMethod')
              }
            >
              <View style={styles.actionIconLight}>
                <Icon
                  name="add-circle-outline"
                  size={24}
                  color={theme.primary}
                />
              </View>

              <View style={styles.actionTextContainer}>
                <Text
                  style={[
                    styles.primaryActionTitle,
                    {
                      color:
                        theme.buttonText || '#fff',
                    },
                  ]}
                >
                  Recharge Wallet
                </Text>

                <Text
                  style={[
                    styles.primaryActionSubtitle,
                    {
                      color:
                        theme.buttonText
                          ? `${theme.buttonText}CC`
                          : '#CCFFFFFF',
                    },
                  ]}
                >
                  Add money to your wallet
                </Text>
              </View>

              <Icon
                name="chevron-forward"
                size={22}
                color={theme.buttonText || '#fff'}
              />
            </TouchableOpacity>

            {/* Voucher */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                styles.secondaryAction,
                {
                  borderColor: theme.primary,
                  backgroundColor:
                    theme.card || theme.background,
                },
              ]}
            >
              <View
                style={[
                  styles.secondaryIcon,
                  {
                    backgroundColor:
                      `${theme.primary}15`,
                  },
                ]}
              >
                <Icon
                  name="pricetag-outline"
                  size={23}
                  color={theme.primary}
                />
              </View>

              <View style={styles.actionTextContainer}>
                <Text
                  style={[
                    styles.secondaryActionTitle,
                    { color: theme.text },
                  ]}
                >
                  Have a Voucher?
                </Text>

                <Text
                  style={[
                    styles.secondaryActionSubtitle,
                    {
                      color:
                        theme.secondaryText || '#777',
                    },
                  ]}
                >
                  Apply a voucher to your wallet
                </Text>
              </View>

              <Icon
                name="chevron-forward"
                size={22}
                color={theme.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Transaction History */}
          <View style={styles.transactionHeader}>
            <View>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: theme.text },
                ]}
              >
                Transaction History
              </Text>

              <Text
                style={[
                  styles.transactionSubtitle,
                  {
                    color:
                      theme.secondaryText || '#777',
                  },
                ]}
              >
                Your recent wallet activity
              </Text>
            </View>

            <TouchableOpacity activeOpacity={0.7}>
              <Text
                style={[
                  styles.viewAll,
                  { color: theme.primary },
                ]}
              >
                View All
              </Text>
            </TouchableOpacity>
          </View>

          {/* Transactions */}
          <View style={styles.transactionList}>
            {transactions.map((transaction) => (
              <TouchableOpacity
                key={transaction.title}
                activeOpacity={0.8}
                style={[
                  styles.transactionCard,
                  {
                    backgroundColor:
                      theme.card || theme.background,
                    borderColor:
                      theme.border ||
                      'rgba(128,128,128,0.18)',
                  },
                ]}
              >
                <View
                  style={[
                    styles.transactionIcon,
                    {
                      backgroundColor:
                        transaction.type === 'credit'
                          ? `${theme.primary}15`
                          : 'rgba(255,80,80,0.10)',
                    },
                  ]}
                >
                  <Icon
                    name={transaction.icon}
                    size={22}
                    color={
                      transaction.type === 'credit'
                        ? theme.primary
                        : '#E05252'
                    }
                  />
                </View>

                <View style={styles.transactionInfo}>
                  <Text
                    style={[
                      styles.transactionTitle,
                      { color: theme.text },
                    ]}
                  >
                    {transaction.title}
                  </Text>

                  <Text
                    style={[
                      styles.transactionDescription,
                      {
                        color:
                          theme.secondaryText || '#777',
                      },
                    ]}
                  >
                    {transaction.subtitle}
                  </Text>
                </View>

                <View style={styles.transactionAmountContainer}>
                  <Text
                    style={[
                      styles.transactionAmount,
                      {
                        color:
                          transaction.type === 'credit'
                            ? theme.primary
                            : '#E05252',
                      },
                    ]}
                  >
                    {transaction.amount}
                  </Text>

                  <Icon
                    name="chevron-forward"
                    size={17}
                    color={
                      theme.secondaryText || '#999'
                    }
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Security Info */}
          <View
            style={[
              styles.securityBox,
              {
                backgroundColor: `${theme.primary}10`,
                borderColor: `${theme.primary}30`,
              },
            ]}
          >
            <View
              style={[
                styles.securityIcon,
                { backgroundColor: theme.primary },
              ]}
            >
              <Icon
                name="shield-checkmark-outline"
                size={20}
                color="#fff"
              />
            </View>

            <View style={styles.securityContent}>
              <Text
                style={[
                  styles.securityTitle,
                  { color: theme.text },
                ]}
              >
                Your wallet is secure
              </Text>

              <Text
                style={[
                  styles.securityText,
                  {
                    color:
                      theme.secondaryText || '#777',
                  },
                ]}
              >
                Your wallet information and transactions
                are protected.
              </Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
    marginBottom: 25,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },

  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  headerText: {
    fontSize: 22,
    fontWeight: '700',
  },

  headerSubtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },

  headerSpacer: {
    width: 46,
  },

  /* Balance Card */
  balanceCard: {
    minHeight: 175,
    borderRadius: 22,
    padding: 22,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },

  balanceTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  balanceLabel: {
    color: '#FFFFFFCC',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 7,
  },

  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  walletIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#FFFFFF22',
    alignItems: 'center',
    justifyContent: 'center',
  },

  balanceBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
  },

  balanceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  balanceStatusText: {
    color: '#FFFFFFDD',
    fontSize: 12,
    marginLeft: 6,
  },

  currencyText: {
    color: '#FFFFFFCC',
    fontSize: 12,
    fontWeight: '700',
  },

  /* Section */
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
  },

  actionContainer: {
    marginTop: 14,
    gap: 12,
  },

  /* Primary Action */
  primaryAction: {
    minHeight: 78,
    borderRadius: 17,
    paddingHorizontal: 15,

    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.10,
    shadowRadius: 7,
    elevation: 3,
  },

  actionIconLight: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionTextContainer: {
    flex: 1,
    marginLeft: 13,
  },

  primaryActionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },

  primaryActionSubtitle: {
    fontSize: 11.5,
    marginTop: 4,
  },

  /* Secondary Action */
  secondaryAction: {
    minHeight: 78,
    borderRadius: 17,
    borderWidth: 1,

    paddingHorizontal: 15,

    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  secondaryIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryActionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },

  secondaryActionSubtitle: {
    fontSize: 11.5,
    marginTop: 4,
  },

  /* Transactions */
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 14,
  },

  transactionSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },

  viewAll: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },

  transactionList: {
    gap: 12,
  },

  transactionCard: {
    minHeight: 76,
    borderRadius: 17,
    borderWidth: 1,

    paddingHorizontal: 14,
    paddingVertical: 12,

    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  transactionIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },

  transactionTitle: {
    fontSize: 15,
    fontWeight: '700',
  },

  transactionDescription: {
    fontSize: 11.5,
    marginTop: 4,
  },

  transactionAmountContainer: {
    alignItems: 'flex-end',
    gap: 5,
  },

  transactionAmount: {
    fontSize: 15,
    fontWeight: '700',
  },

  /* Security */
  securityBox: {
    flexDirection: 'row',
    alignItems: 'center',

    borderWidth: 1,
    borderRadius: 16,

    padding: 14,
    marginTop: 24,
  },

  securityIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 12,
  },

  securityContent: {
    flex: 1,
  },

  securityTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 3,
  },

  securityText: {
    fontSize: 11.5,
    lineHeight: 17,
  },
});

export default Wallet;
