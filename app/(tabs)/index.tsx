import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, SafeAreaView, Modal, TouchableWithoutFeedback, LayoutAnimation, StatusBar } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut, Layout, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { AntDesign, Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, Link } from 'expo-router';
import { ActivityRow } from '@/components/activity-row';
import { TallyColors } from '@/constants/theme';

const CURRENCIES = [
  { code: 'USD', symbol: '$', flagUrl: 'https://flagcdn.com/w40/us.png', rate: 1 },
  { code: 'NGN', symbol: '₦', flagUrl: 'https://flagcdn.com/w40/ng.png', rate: 1381.03 },
  { code: 'GBP', symbol: '£', flagUrl: 'https://flagcdn.com/w40/gb.png', rate: 0.74 },
  { code: 'EUR', symbol: '€', flagUrl: 'https://flagcdn.com/w40/eu.png', rate: 0.87 },
];

export default function HomeScreen() {
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [isCurrencyModalVisible, setIsCurrencyModalVisible] = useState(false);

  const currentCurrency = CURRENCIES.find(c => c.code === selectedCurrency) || CURRENCIES[0];
  const baseBalance = 100000; // in USD
  const targetBalance = baseBalance * currentCurrency.rate;

  const [displayBalance, setDisplayBalance] = useState(0);

  useEffect(() => {
    let startTime = Date.now();
    const duration = 1000; // 1 second animation
    
    // Animate from 0 to targetBalance on currency change
    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutExpo
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayBalance(targetBalance * easeOut);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [targetBalance]);

  const [main, cents] = displayBalance.toFixed(2).split('.');
  const formattedMain = parseInt(main, 10).toLocaleString();

  const toggleVisibility = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsBalanceHidden(!isBalanceHidden);
  };

  const [animKey, setAnimKey] = useState(0);
  useFocusEffect(
    useCallback(() => {
      setAnimKey(prev => prev + 1);
    }, [])
  );

  return (
    <Animated.View key={animKey} entering={FadeIn.duration(300)} style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
          
          {/* Header */}
          <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Image source={{uri: 'https://cdn.byteship.cloud/f/p_lZZewfvv/image.png'}} style={styles.avatar} />
              </View>
              <View>
                <Text style={styles.welcomeText}>Welcome back</Text>
                <Text style={styles.userName}>Bayo</Text>
              </View>
            </View>
            <View style={styles.notificationContainer}>
              <Ionicons name="notifications" size={24} color={TallyColors.black} />
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          </Animated.View>

          {/* Currency Selector */}
          <Animated.View entering={ZoomIn.duration(400).delay(100)} style={{ alignSelf: 'center' }}>
            <Pressable style={styles.currencySelector} onPress={() => setIsCurrencyModalVisible(true)}>
              <Image source={{ uri: currentCurrency.flagUrl }} style={styles.flagCircleImage} />
              <Text style={styles.currencyText}>{currentCurrency.code}</Text>
              <Feather name="chevron-down" size={16} color={TallyColors.black} />
            </Pressable>
          </Animated.View>

          {/* Balance Section */}
          <Animated.View entering={FadeInUp.duration(400).delay(200)} style={styles.balanceSection}>
            <Pressable style={styles.balanceHeader} onPress={toggleVisibility}>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Ionicons name={isBalanceHidden ? "eye-outline" : "eye-off-outline"} size={16} color={TallyColors.textSecondary} style={{marginLeft: 8}} />
            </Pressable>
            <Animated.View layout={Layout.springify()} style={styles.amountContainer}>
              <Text style={styles.amountSymbol}>{currentCurrency.symbol}</Text>
              
              {isBalanceHidden ? (
                <Animated.Text entering={FadeIn.duration(400)} exiting={FadeOut.duration(200)} style={styles.amountMain}>
                  ****
                </Animated.Text>
              ) : (
                <Animated.View entering={FadeIn.duration(400)} exiting={FadeOut.duration(200)} style={{ flexDirection: 'row' }}>
                  <Text style={styles.amountMain}>{formattedMain}</Text>
                  <Text style={styles.amountCents}>.<Text style={{color:'#98A2B3'}}>{cents}</Text></Text>
                </Animated.View>
              )}
            </Animated.View>
          </Animated.View>

          {/* Actions Row */}
          <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.actionsRow}>
            <Pressable style={styles.actionButtonOutline}>
              <AntDesign name="plus" size={16} color={TallyColors.black} />
              <Text style={styles.actionButtonOutlineText}>Add money</Text>
            </Pressable>
            <Pressable style={styles.actionButtonFilled}>
              <Feather name="send" size={16} color={TallyColors.white} />
              <Text style={styles.actionButtonFilledText}>Transfer</Text>
            </Pressable>
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View entering={FadeInUp.duration(400).delay(400)}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Quick actions</Text>
              <Link href="/(tabs)/transactions" asChild>
                <Pressable hitSlop={10}>
                  <Text style={styles.seeAllText}>See all</Text>
                </Pressable>
              </Link>
            </View>
            <View style={styles.quickActionsRow}>
              <View style={styles.quickActionCard}>
                <Image source={require('@/assets/images/wifi.png')} style={styles.quickActionImage} />
                <Text style={styles.quickActionText}>Data</Text>
              </View>
              <View style={styles.quickActionCard}>
                <Image source={require('@/assets/images/phone.png')} style={styles.quickActionImage} />
                <Text style={styles.quickActionText}>Airtime</Text>
              </View>
            </View>
          </Animated.View>

          {/* Budget Banner */}
          <Animated.View entering={FadeInUp.duration(400).delay(500)}>
            <LinearGradient
              colors={['#1F6EFA', '#0B75E7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.budgetBanner}
            >
              <View style={styles.budgetBannerContent}>
                <Text style={styles.budgetBannerTitle}>Set your first{'\n'}budget in a minute.</Text>
                <Text style={styles.budgetBannerText}>
                  Pick a category, choose a gentle limit,{'\n'}and we'll track the rest.
                </Text>
              </View>
              <View style={styles.budgetBannerImageContainer}>
                 <Image source={require('@/assets/images/coinstack.png')} style={styles.budgetBannerImage} />
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Recent Activity */}
          <Animated.View entering={FadeInUp.duration(400).delay(600)}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent activity</Text>
              <Link href="/(tabs)/transactions" asChild>
                <Pressable hitSlop={10}>
                  <Text style={styles.seeAllText}>See all</Text>
                </Pressable>
              </Link>
            </View>
            <View style={styles.activityList}>
              <ActivityRow
                title="Data to 08123456789"
                status="Successful"
                amount="₦40,000"
                time="12:34 PM"
                isPositive={false}
                iconSource={require('@/assets/images/mtn.png')}
              />
              <ActivityRow
                title="9908373108 - Olawale"
                status="Successful"
                amount="₦40,000"
                time="12:34 PM"
                isPositive={false}
                 iconSource={require('@/assets/images/ekedc.png')}
              />
              <ActivityRow
                title="9908373108 - Cynthia"
                status="Successful"
                amount="₦40,000"
                time="12:34 PM"
                isPositive={false}
                iconSource={require('@/assets/images/dstv.png')}
              />
            </View>
          </Animated.View>

        </ScrollView>

        {/* Currency Selector Modal */}
        <Modal visible={isCurrencyModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setIsCurrencyModalVisible(false)}>
            <View style={styles.modalOverlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Select Currency</Text>
                  {CURRENCIES.map(c => (
                    <Pressable 
                      key={c.code} 
                      style={styles.currencyOption} 
                      onPress={() => { setSelectedCurrency(c.code); setIsCurrencyModalVisible(false); }}
                    >
                      <Image source={{ uri: c.flagUrl }} style={styles.flagCircleImage} />
                      <Text style={styles.currencyOptionText}>{c.code}</Text>
                      {selectedCurrency === c.code && <Feather name="check" size={16} color="#0B75E7" />}
                    </Pressable>
                  ))}
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F7F8',
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 12,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  welcomeText: {
    fontSize: 18,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
  },
  userName: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textSecondary,
  },
  notificationContainer: {
    position: 'relative',
    padding: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: TallyColors.dangerRed,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: TallyColors.white,
  },
  badgeText: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 10,
    fontWeight: 'bold',
  },
  currencySelector: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TallyColors.cardSurface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  flagCircleImage: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 6,
    resizeMode: 'cover',
  },
  currencyText: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '500',
    marginRight: 4,
  },
  balanceSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textSecondary,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  amountSymbol: {
    fontSize: 24,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
    marginTop: 4,
  },
  amountMain: {
    fontSize: 48,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
  },
  amountCents: {
    fontSize: 24,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
    position: 'absolute',
    bottom: 5,
    right:-35,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    gap: 16,
  },
  actionButtonOutline: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    borderRadius: 30,
    // borderWidth: 1,
    // borderColor: '#E0E0E0',
    backgroundColor: '#fff',
  },
  actionButtonOutlineText: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '600',
    color: TallyColors.textPrimary,
  },
  actionButtonFilled: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    borderRadius: 30,
    backgroundColor: '#0B75E7',
  },
  actionButtonFilledText: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '600',
    color: TallyColors.white,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    color: '#0066FF',
    fontWeight: '500',
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    // borderWidth: 1,
    // borderColor: '#F0F0F0',
  },
  quickActionImage: {
    width: 32,
    height: 32,
    marginBottom: 12,
    resizeMode: 'contain',
  },
  quickActionText: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '600',
    color: TallyColors.textPrimary,
  },
  budgetBanner: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    overflow: 'hidden',
  },
  budgetBannerContent: {
    flex: 2,
    zIndex: 2,
  },
  budgetBannerTitle: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  budgetBannerText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'SF Pro Rounded',
    fontSize: 13,
    lineHeight: 18,
  },
  budgetBannerImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  budgetBannerImage: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    position: 'absolute',
    right: -15,
    bottom: -26,
  },
  activityList: {
    gap: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: TallyColors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  currencyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  currencyOptionText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textPrimary,
  },
});
