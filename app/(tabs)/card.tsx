import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, SafeAreaView, Modal, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';
import { Feather, AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import { VirtualCard } from '@/components/virtual-card';
import { ActivityRow } from '@/components/activity-row';
import { TallyColors } from '@/constants/theme';
import { useRouter, useFocusEffect } from 'expo-router';

export default function CardScreen() {
  const router = useRouter();

  const [animKey, setAnimKey] = useState(0);
  const [isDetailsVisible, setDetailsVisible] = useState(false);
  const [isFreezeVisible, setFreezeVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setAnimKey(prev => prev + 1);
    }, [])
  );

  return (
    <Animated.View key={animKey} entering={FadeIn.duration(300)} style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        
        {/* Header */}
        <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Feather name="chevron-left" size={24} color={TallyColors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Virtual Card</Text>
          <View style={{ width: 24 }} />
          {/* Spacer to balance back button */}
        </Animated.View>

        {/* Card Component */}
        <Animated.View entering={ZoomIn.duration(500).delay(100)} style={styles.cardSection}>
          <VirtualCard
            balance="$19,000.00"
            cardNumber="**** **** **** 5712"
            cardHolder="Bayo Adedeji"
          />
        </Animated.View>

        {/* Add Money Button */}
        <Animated.View entering={FadeInUp.duration(400).delay(200)}>
          <Pressable style={styles.addMoneyButton}>
            <AntDesign name="plus" size={16} color={TallyColors.white} />
            <Text style={styles.addMoneyButtonText}>Add money</Text>
          </Pressable>
        </Animated.View>

        {/* Action Tabs */}
        <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.actionTabs}>
          <Pressable style={styles.tabButton} onPress={() => setDetailsVisible(true)}>
            <Feather name="alert-circle" size={18} color={TallyColors.textPrimary} style={styles.tabIcon} />
            <Text style={styles.tabText}>Details</Text>
          </Pressable>
          <Pressable style={styles.tabButton} onPress={() => setFreezeVisible(true)}>
            <MaterialCommunityIcons name="snowflake" size={18} color={TallyColors.textPrimary} style={styles.tabIcon} />
            <Text style={styles.tabText}>Freeze</Text>
          </Pressable>
        </Animated.View>

        {/* Recent Activity */}
        <Animated.View entering={FadeInUp.duration(400).delay(400)}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent activity</Text>
            <Text style={styles.seeAllText}>See all</Text>
          </View>
          <View style={styles.activityList}>
          <ActivityRow
            title="Contra"
            status="Successful"
            amount="-$29.10"
            time="12:34 PM"
            isPositive={false}
            iconSource={require('@/assets/images/contra.png')}
          />
          <ActivityRow
            title="Data to 08123456789"
            status="Successful"
            amount="-$2000.10"
            time="12:34 PM"
            isPositive={false}
            iconSource={require('@/assets/images/mtn.png')}
          />
          <ActivityRow
            title="Card Funding"
            status="Successful"
            amount="+$147.00"
            time="12:34 PM"
            isPositive={true}
            iconSource={require('@/assets/images/card-funding.png')}
          />
          <ActivityRow
            title="90012345762 Emmanuel.."
            status="Successful"
            amount="-$32,822.10"
            time="12:34 PM"
            isPositive={false}
            iconSource={require('@/assets/images/dstv.png')}
          />
          <ActivityRow
            title="Card Withdrawal"
            status="Successful"
            amount="-$61.00"
            time="12:34 PM"
            isPositive={false}
            iconSource={require('@/assets/images/card-funding.png')}
          />
          </View>
        </Animated.View>

        </ScrollView>
      </SafeAreaView>

      {/* Details Modal */}
      <Modal visible={isDetailsVisible} transparent animationType="slide" onRequestClose={() => setDetailsVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setDetailsVisible(false)}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalDragHandle} />
            <Text style={styles.modalTitle}>Card Details</Text>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Card Number</Text>
              <Text style={styles.detailValue}>**** **** **** 5712</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Expiry Date</Text>
              <Text style={styles.detailValue}>12/28</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>CVV</Text>
              <Text style={styles.detailValue}>123</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Billing Address</Text>
              <Text style={styles.detailValue}>123 Main St, Lagos, Nigeria</Text>
            </View>

            <TouchableOpacity style={styles.primaryModalButton} onPress={() => setDetailsVisible(false)}>
              <Text style={styles.primaryModalButtonText}>Copy Details</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Freeze Modal */}
      <Modal visible={isFreezeVisible} transparent animationType="slide" onRequestClose={() => setFreezeVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setFreezeVisible(false)}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalDragHandle} />
            <Text style={styles.modalTitle}>Freeze Card</Text>
            
            <Text style={styles.modalDescription}>
              Are you sure you want to freeze this card? You will not be able to make any transactions until you unfreeze it.
            </Text>

            <TouchableOpacity style={[styles.primaryModalButton, { backgroundColor: '#FF3B30' }]} onPress={() => setFreezeVisible(false)}>
              <Text style={styles.primaryModalButtonText}>Freeze Card</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.secondaryModalButton} onPress={() => setFreezeVisible(false)}>
              <Text style={styles.secondaryModalButtonText}>Cancel</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: TallyColors.white,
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
    marginBottom: 24,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
  },
  cardSection: {
    marginBottom: 24,
  },
  addMoneyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: TallyColors.black,
    paddingVertical: 16,
    borderRadius: 30,
    marginBottom: 24,
  },
  addMoneyButtonText: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  actionTabs: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: TallyColors.white,
  },
  tabIcon: {
    marginRight: 8,
  },
  tabText: {
    fontSize: 16,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '500',
    color: TallyColors.textPrimary,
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
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalDragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
    marginBottom: 24,
    textAlign: 'center',
  },
  modalDescription: {
    fontSize: 15,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  detailLabel: {
    fontSize: 15,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textSecondary,
  },
  detailValue: {
    fontSize: 15,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textPrimary,
    fontWeight: '600',
  },
  primaryModalButton: {
    backgroundColor: TallyColors.black,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 32,
  },
  primaryModalButtonText: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryModalButton: {
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryModalButtonText: {
    color: TallyColors.textPrimary,
    fontFamily: 'SF Pro Rounded',
    fontSize: 16,
    fontWeight: '600',
  },
});
