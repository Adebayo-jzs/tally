import React from 'react';
import { Image, ImageStyle, StyleProp } from 'react-native';

interface TallyLogoProps {
  style?: StyleProp<ImageStyle>;
  width?: number;
  height?: number;
}

export function TallyLogo({ style, width = 48, height = 48 }: TallyLogoProps) {
  return (
    <Image
      source={require('@/assets/images/logo.png')}
      style={[{ width, height, resizeMode: 'contain' }, style]}
    />
  );
}
