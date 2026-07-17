import React from 'react';
import { Pressable, Text, StyleSheet, View, Image } from 'react-native';
import { TallyColors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';

type AuthProvider = 'email' | 'google' | 'apple';

interface AuthButtonProps {
  provider: AuthProvider;
  onPress: () => void;
}

export function AuthButton({ provider, onPress }: AuthButtonProps) {
  const isEmail = provider === 'email';
  const isGoogle = provider === 'google';
  const isApple = provider === 'apple';

  const buttonStyle = [
    styles.button,
    isEmail ? styles.buttonDark : styles.buttonLight,
  ];

  const textStyle = [
    styles.text,
    isEmail ? styles.textLight : styles.textDark,
  ];

  let title = '';
  if (isEmail) title = 'Continue with Email';
  if (isGoogle) title = 'Continue with Google';
  if (isApple) title = 'Continue with Apple';

  return (
    <Pressable style={buttonStyle} onPress={onPress}>
      <View style={styles.content}>
        {isGoogle && (
          <Image 
            source={require('@/assets/images/google.png')} 
            style={styles.iconImage} 
          />
        )}
        {isApple && (
          <Ionicons name="logo-apple" size={20} color="black" style={styles.icon} />
        )}
        <Text style={textStyle}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 30,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDark: {
    backgroundColor: TallyColors.black,
  },
  buttonLight: {
    backgroundColor: '#F7F7F7',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'SF Pro Rounded',
  },
  textLight: {
    color: TallyColors.white,
  },
  textDark: {
    color: TallyColors.black,
    fontFamily: 'SF Pro Rounded',
  },
  icon: {
    marginRight: 10,
  },
  iconImage: {
    width: 20,
    height: 20,
    marginRight: 10,
    resizeMode: 'contain',
  }
});
