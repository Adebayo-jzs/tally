import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { TallyColors } from '@/constants/theme';

interface ActivityRowProps {
  title: string;
  status: string;
  amount: string;
  time: string;
  iconSource?: ImageSourcePropType;
  isPositive?: boolean;
}

export function ActivityRow({ title, status, amount, time, iconSource, isPositive }: ActivityRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.leftContent}>
        <View style={[styles.iconContainer, iconSource ? { backgroundColor: 'transparent' } : null]}>
          {iconSource ? (
            <Image source={iconSource} style={styles.icon} />
          ) : (
            <View style={styles.placeholderIcon} />
          )}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          <Text style={[styles.status, status.toLowerCase() === 'successful' && styles.statusSuccess]}>
            {status}
          </Text>
        </View>
      </View>
      
      <View style={styles.rightContent}>
        <Text style={[styles.amount, isPositive ? styles.amountPositive : styles.amountNegative]}>
          {amount}
        </Text>
        <Text style={styles.time}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: 'cover',
  },
  placeholderIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: TallyColors.gradientMidBlue,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '500',
    color: TallyColors.textPrimary,
    marginBottom: 4,
  },
  status: {
    fontSize: 12,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textSecondary,
  },
  statusSuccess: {
    color: TallyColors.successGreen,
  },
  rightContent: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '600',
    marginBottom: 4,
  },
  amountPositive: {
    color: TallyColors.successGreen,
    fontFamily: 'SF Pro Rounded',
  },
  amountNegative: {
    color: TallyColors.textPrimary,
  },
  time: {
    fontSize: 12,
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textSecondary,
  },
});
