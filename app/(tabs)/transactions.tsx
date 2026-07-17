import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, StatusBar, Pressable, Modal } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { TallyColors } from '@/constants/theme';
import { useFocusEffect } from 'expo-router';
import { ActivityRow } from '@/components/activity-row';
import { Feather } from '@expo/vector-icons';

const TRANSACTIONS_DATA = [
  { id: '1', dateGroup: 'Today', title: 'Contra', status: 'Successful', amount: '-$29.10', time: '12:34 PM', isPositive: false, iconSource: require('@/assets/images/contra.png') },
  { id: '2', dateGroup: 'Today', title: 'Data to 08123456789', status: 'Successful', amount: '₦4,000.00', time: '10:15 AM', isPositive: false, iconSource: require('@/assets/images/mtn.png') },
  { id: '3', dateGroup: 'Today', title: 'Card Funding', status: 'Successful', amount: '+$147.00', time: '09:30 AM', isPositive: true, iconSource: require('@/assets/images/card-funding.png') },
  { id: '4', dateGroup: 'Today', title: '9908373108 - Olawale', status: 'Failed', amount: '₦40,000.00', time: '08:45 AM', isPositive: false, iconSource: require('@/assets/images/ekedc.png') },
  { id: '5', dateGroup: 'Yesterday', title: 'Spotify Subscription', status: 'Successful', amount: '-$10.99', time: '08:00 PM', isPositive: false, iconSource: require('@/assets/images/contra.png') },
  { id: '6', dateGroup: 'Yesterday', title: 'Airtime to 08123456789', status: 'Failed', amount: '₦2,000.00', time: '05:30 PM', isPositive: false, iconSource: require('@/assets/images/mtn.png') },
  { id: '7', dateGroup: 'Yesterday', title: '90012345762 Emmanuel', status: 'Successful', amount: '-$32,822.10', time: '02:15 PM', isPositive: false, iconSource: require('@/assets/images/dstv.png') },
  { id: '8', dateGroup: 'Yesterday', title: 'Salary Deposit', status: 'Successful', amount: '+$4,500.00', time: '09:00 AM', isPositive: true, iconSource: require('@/assets/images/card-funding.png') },
  { id: '9', dateGroup: 'Yesterday', title: '9908373108 - Cynthia', status: 'Successful', amount: '₦15,000.00', time: '07:45 AM', isPositive: false, iconSource: require('@/assets/images/dstv.png') },
];

export default function TransactionsScreen() {
  const [animKey, setAnimKey] = useState(0);
  const [isFilterVisible, setFilterVisible] = useState(false);
  
  // Draft states for the modal
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  
  // Active applied states for filtering the list
  const [appliedType, setAppliedType] = useState('All');
  const [appliedStatus, setAppliedStatus] = useState('All');

  // Computed filtered list
  const filteredTransactions = TRANSACTIONS_DATA.filter(tx => {
    const typeMatches = appliedType === 'All' || (appliedType === 'Credits' && tx.isPositive) || (appliedType === 'Debits' && !tx.isPositive);
    const statusMatches = appliedStatus === 'All' || tx.status === appliedStatus;
    return typeMatches && statusMatches;
  });

  const todayTransactions = filteredTransactions.filter(tx => tx.dateGroup === 'Today');
  const yesterdayTransactions = filteredTransactions.filter(tx => tx.dateGroup === 'Yesterday');

  useFocusEffect(
    useCallback(() => {
      setAnimKey(prev => prev + 1);
    }, [])
  );

  return (
    <Animated.View key={animKey} entering={FadeIn.duration(300)} style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <StatusBar barStyle="dark-content" />
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Transactions</Text>
          <Pressable style={styles.filterButton} onPress={() => {
            setSelectedType(appliedType);
            setSelectedStatus(appliedStatus);
            setFilterVisible(true);
          }}>
            <Feather name="filter" size={20} color={TallyColors.black} />
          </Pressable>
        </View>

        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
          {todayTransactions.length > 0 && (
            <Animated.View entering={FadeInUp.duration(400).delay(100)}>
              <Text style={styles.dateHeader}>Today</Text>
              <View style={styles.activityList}>
                {todayTransactions.map(tx => (
                  <ActivityRow
                    key={tx.id}
                    title={tx.title}
                    status={tx.status}
                    amount={tx.amount}
                    time={tx.time}
                    isPositive={tx.isPositive}
                    iconSource={tx.iconSource}
                  />
                ))}
              </View>
            </Animated.View>
          )}

          {yesterdayTransactions.length > 0 && (
            <Animated.View entering={FadeInUp.duration(400).delay(200)} style={{ marginTop: todayTransactions.length > 0 ? 24 : 0 }}>
              <Text style={styles.dateHeader}>Yesterday</Text>
              <View style={styles.activityList}>
                {yesterdayTransactions.map(tx => (
                  <ActivityRow
                    key={tx.id}
                    title={tx.title}
                    status={tx.status}
                    amount={tx.amount}
                    time={tx.time}
                    isPositive={tx.isPositive}
                    iconSource={tx.iconSource}
                  />
                ))}
              </View>
            </Animated.View>
          )}

          {filteredTransactions.length === 0 && (
            <Animated.View entering={FadeInUp.duration(400)} style={styles.emptyState}>
              <Feather name="inbox" size={48} color="#D0D5DD" />
              <Text style={styles.emptyStateTitle}>No transactions found</Text>
              <Text style={styles.emptyStateDesc}>Try adjusting your filters to see more results.</Text>
            </Animated.View>
          )}
        </ScrollView>
      </SafeAreaView>

      {/* Filter Modal */}
      <Modal visible={isFilterVisible} transparent animationType="slide" onRequestClose={() => setFilterVisible(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setFilterVisible(false)}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalDragHandle} />
            <Text style={styles.modalTitle}>Filter Transactions</Text>
            
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Transaction Type</Text>
              <View style={styles.filterOptionsContainer}>
                {['All', 'Credits', 'Debits'].map(type => (
                  <Pressable 
                    key={type} 
                    style={[styles.filterOption, selectedType === type && styles.filterOptionActive]}
                    onPress={() => setSelectedType(type)}
                  >
                    <Text style={[styles.filterOptionText, selectedType === type && styles.filterOptionTextActive]}>{type}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Status</Text>
              <View style={styles.filterOptionsContainer}>
                {['All', 'Successful', 'Failed'].map(status => (
                  <Pressable 
                    key={status} 
                    style={[styles.filterOption, selectedStatus === status && styles.filterOptionActive]}
                    onPress={() => setSelectedStatus(status)}
                  >
                    <Text style={[styles.filterOptionText, selectedStatus === status && styles.filterOptionTextActive]}>{status}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <Pressable style={styles.primaryModalButton} onPress={() => {
              setAppliedType(selectedType);
              setAppliedStatus(selectedStatus);
              setFilterVisible(false);
            }}>
              <Text style={styles.primaryModalButtonText}>Apply Filters</Text>
            </Pressable>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
  },
  filterButton: {
    padding: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  dateHeader: {
    fontSize: 16,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '600',
    color: TallyColors.textSecondary,
    marginBottom: 16,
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
    marginBottom: 32,
    textAlign: 'center',
  },
  filterSection: {
    marginBottom: 32,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '600',
    color: TallyColors.textPrimary,
    marginBottom: 16,
  },
  filterOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  filterOption: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: TallyColors.white,
  },
  filterOptionActive: {
    borderColor: TallyColors.black,
    backgroundColor: TallyColors.black,
  },
  filterOptionText: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '500',
    color: TallyColors.textSecondary,
  },
  filterOptionTextActive: {
    color: TallyColors.white,
  },
  primaryModalButton: {
    backgroundColor: TallyColors.black,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 16,
  },
  primaryModalButtonText: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontFamily: 'SF Pro Rounded',
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateDesc: {
    fontSize: 15,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textSecondary,
    textAlign: 'center',
  },
});
