import { AuthButton } from '@/components/auth-button';
import { TallyLogo } from '@/components/tally-logo';
import { TallyColors } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';

export default function Step3() {
  const router = useRouter();

  const handleAuth = () => {
    // Just navigate to the main app for now (mock flow)
    router.replace('/(tabs)');
  };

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
          <Image
            source={require('@/assets/images/phone-security.png')}
            style={styles.image}
          />
        </View>
      </View>

      <LinearGradient 
        colors={['transparent', 'rgba(255,255,255,0.6)', '#ffffff', '#ffffff']} 
        locations={[0, 0.4, 0.7, 1]}
        style={styles.bottomOverlay}
      >
        <View style={styles.textContainer}>
          <Text style={styles.headline}>Know where your{'\n'}money stands.</Text>
          <Text style={styles.subtext}>
            Tally tracks the day-to-day, so you're never doing the math at midnight.
          </Text>
        </View>

        <View style={styles.footer}>
          <AuthButton provider="email" onPress={handleAuth} />
          <AuthButton provider="google" onPress={handleAuth} />
          <AuthButton provider="apple" onPress={handleAuth} />

          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>Already have an account? </Text>
            <Link href="/(tabs)" asChild>
              <Text style={styles.signInLink}>Sign In</Text>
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
    padding: 0,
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
    width: '81%',
    aspectRatio: 1,
    height: 'auto',
    resizeMode: 'contain',
  },
  bottomOverlay: {
    paddingHorizontal: 24,
    paddingTop: 120,
    paddingBottom: 40,
    marginTop: -80,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headline: {
    fontSize: 40,
    fontWeight: 'bold',
    color: TallyColors.textPrimary,
    textAlign: 'center',
    fontFamily: 'SF Pro Rounded',
    marginBottom: 12,
  },
  subtext: {
    fontSize: 16,
    color: '#5A5A5A',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
    fontFamily: 'SF Pro Rounded',
  },
  footer: {
    width: '100%',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  signInText: {
    color: '#5A5A5A',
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
