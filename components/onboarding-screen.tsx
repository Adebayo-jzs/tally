import React from 'react';
import { View, Text, StyleSheet, Pressable, ImageSourcePropType, Image, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { TallyColors } from '@/constants/theme';
import { TallyLogo } from './tally-logo';

interface OnboardingScreenProps {
  imageSource: ImageSourcePropType;
  headline: string;
  subtext: string;
  onContinue: () => void;
  signInHref?: string;
}

export function OnboardingScreen({
  imageSource,
  headline,
  subtext,
  onContinue,
  signInHref = '/onboarding/step1', // Fallback for now
}: OnboardingScreenProps) {
  return (
    <ImageBackground 
      source={require('@/assets/images/gradientbg.png')} 
      style={styles.container}
    >
      <View style={styles.topContent}>
        <View style={styles.logoContainer}>
          <TallyLogo width={40} height={40} />
        </View>

        <View style={styles.imageContainer}>
          <Image source={imageSource} style={styles.image} />
        </View>
      </View>

      <LinearGradient 
        colors={['transparent', 'rgba(255,255,255,0.6)', '#ffffff', '#ffffff']} 
        locations={[0, 0.4, 0.7, 1]}
        style={styles.bottomOverlay}
      >
        <View style={styles.textContainer}>
          <Text style={styles.headline}>{headline}</Text>
          <Text style={styles.subtext}>{subtext}</Text>
        </View>

        <View style={styles.footer}>
          <Pressable style={styles.button} onPress={onContinue}>
            <Text style={styles.buttonText}>Continue</Text>
          </Pressable>

          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>Already have an account? </Text>
            <Link href={signInHref as any} asChild>
              <Pressable>
                <Text style={styles.signInLink}>Sign In</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    resizeMode: 'cover',
  },
  topContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
  bottomOverlay: {
    paddingHorizontal: 24,
    paddingTop: 160,
    paddingBottom: 40,
    marginTop: -120,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headline: {
    fontSize: 40,
    fontWeight: 'bold',
    fontFamily: 'SF Pro Rounded',
    color: TallyColors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtext: {
    fontSize: 16,
    fontFamily: 'SF Pro Rounded',
    color: '#5A5A5A',
    textAlign: 'center',
    lineHeight: 19,
    paddingHorizontal: 10,
  },
  footer: {
    width: '100%',
  },
  button: {
    backgroundColor: TallyColors.black,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: TallyColors.white,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'SF Pro Rounded',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signInText: {
    color: TallyColors.textSecondary,
    fontSize: 14,
    fontFamily: 'SF Pro Rounded',
  },
  signInLink: {
    color: TallyColors.signInBlue,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'SF Pro Rounded',
  },
});
