import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeOut, ZoomIn, Layout } from 'react-native-reanimated';
import { useRouter, Link } from 'expo-router';
import { TallyColors } from '@/constants/theme';
import { TallyLogo } from '@/components/tally-logo';
import { AuthButton } from '@/components/auth-button';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

function Step1({ onContinue }: { onContinue: () => void }) {
  return (
    <Animated.View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <View style={sharedStyles.topContent}>
        <View style={sharedStyles.logoPlaceholder} />
        <Animated.View entering={ZoomIn.duration(500).delay(200)} exiting={FadeOut.duration(200)} style={sharedStyles.imageContainer}>
          <Image source={require('@/assets/images/money-flying.png')} style={sharedStyles.image} contentFit="contain" />
        </Animated.View>
      </View>

      <AnimatedLinearGradient 
        entering={FadeIn.duration(600).delay(300)} 
        exiting={FadeOut.duration(200)}
        colors={['transparent', 'rgba(255,255,255,0.6)', '#ffffff', '#ffffff']} 
        locations={[0, 0.4, 0.7, 1]}
        style={sharedStyles.bottomOverlay}
      >
        <View style={sharedStyles.textContainer}>
          <Text style={sharedStyles.headline}>Money, minus the guesswork</Text>
          <Text style={sharedStyles.subtext}>See what you have, owe, and earn — all in one calm place.</Text>
        </View>

        <View style={sharedStyles.footer}>
          <Pressable style={sharedStyles.button} onPress={onContinue}>
            <Text style={sharedStyles.buttonText}>Continue</Text>
          </Pressable>

          <View style={sharedStyles.signInContainer}>
            <Text style={sharedStyles.signInText}>Already have an account? </Text>
            <Link href="/(tabs)" asChild>
              <Pressable>
                <Text style={sharedStyles.signInLink}>Sign In</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </AnimatedLinearGradient>
    </Animated.View>
  );
}

function Step2({ onContinue }: { onContinue: () => void }) {
  return (
    <Animated.View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <View style={sharedStyles.topContent}>
        <View style={sharedStyles.logoPlaceholder} />
        <Animated.View entering={ZoomIn.duration(500)} exiting={FadeOut.duration(200)} style={sharedStyles.imageContainer}>
          <Image source={require('@/assets/images/bank-cards.png')} style={sharedStyles.image} contentFit="contain" />
        </Animated.View>
      </View>

      <AnimatedLinearGradient 
        entering={FadeIn.duration(400)} 
        exiting={FadeOut.duration(200)}
        colors={['transparent', 'rgba(255,255,255,0.6)', '#ffffff', '#ffffff']} 
        locations={[0, 0.4, 0.7, 1]}
        style={sharedStyles.bottomOverlay}
      >
        <View style={sharedStyles.textContainer}>
          <Text style={sharedStyles.headline}>A calmer way to money.</Text>
          <Text style={sharedStyles.subtext}>No judgment, no spreadsheets — just a clear view of where things stand and where they're headed</Text>
        </View>

        <View style={sharedStyles.footer}>
          <Pressable style={sharedStyles.button} onPress={onContinue}>
            <Text style={sharedStyles.buttonText}>Continue</Text>
          </Pressable>

          <View style={sharedStyles.signInContainer}>
            <Text style={sharedStyles.signInText}>Already have an account? </Text>
            <Link href="/(tabs)" asChild>
              <Pressable>
                <Text style={sharedStyles.signInLink}>Sign In</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </AnimatedLinearGradient>
    </Animated.View>
  );
}

function Step3({ onContinue }: { onContinue: () => void }) {
  return (
    <Animated.View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <View style={sharedStyles.topContent}>
        <View style={sharedStyles.logoPlaceholder} />
        <Animated.View entering={ZoomIn.duration(500)} exiting={FadeOut.duration(200)} style={step3Styles.imageContainer}>
          <Image source={require('@/assets/images/phone-security.png')} style={step3Styles.image} contentFit="contain" />
        </Animated.View>
      </View>

      <AnimatedLinearGradient 
        entering={FadeIn.duration(400)} 
        colors={['transparent', 'rgba(255,255,255,0.6)', '#ffffff', '#ffffff']} 
        locations={[0, 0.4, 0.7, 1]}
        style={step3Styles.bottomOverlay}
      >
        <View style={step3Styles.textContainer}>
          <Text style={step3Styles.headline}>Know where your{'\n'}money stands.</Text>
          <Text style={step3Styles.subtext}>
            Tally tracks the day-to-day, so you're never doing the math at midnight.
          </Text>
        </View>

        <View style={step3Styles.footer}>
          <AuthButton provider="email" onPress={onContinue} />
          <AuthButton provider="google" onPress={onContinue} />
          <AuthButton provider="apple" onPress={onContinue} />

          <View style={step3Styles.signInContainer}>
            <Text style={step3Styles.signInText}>Already have an account? </Text>
            <Link href="/(tabs)" asChild>
              <Pressable>
                <Text style={step3Styles.signInLink}>Sign In</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </AnimatedLinearGradient>
    </Animated.View>
  );
}

export default function UnifiedWelcomeScreen() {
  const [step, setStep] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => {
        setStep(1);
      }, 3000); // 3 seconds splash
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/gradientbg.png')}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        cachePolicy="memory-disk"
      />
      
      {/* Shared Static Logo Layer */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Animated.View layout={Layout.springify().mass(0.8)} style={[styles.logoContainer, step === 0 ? styles.logoCenter : styles.logoTop]}>
          <View style={styles.logoRow}>
            <TallyLogo width={step === 0 ? 64 : 40} height={step === 0 ? 64 : 40} />
            {step === 0 && (
              <Animated.Text entering={FadeIn.delay(200)} exiting={FadeOut.duration(200)} style={styles.logoText}>
                Tally
              </Animated.Text>
            )}
          </View>
        </Animated.View>
      </View>

      {/* Step Components Layer */}
      {step === 1 && <Step1 onContinue={() => setStep(2)} />}
      {step === 2 && <Step2 onContinue={() => setStep(3)} />}
      {step === 3 && <Step3 onContinue={() => router.replace('/(tabs)')} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  logoContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCenter: {
    top: '40%',
  },
  logoTop: {
    top: 60,
  },
  logoText: {
    fontSize: 48,
    color: TallyColors.white,
    fontWeight: 'bold',
    marginLeft: 12,
    fontFamily: 'SF Pro Rounded',
  },
});

const sharedStyles = StyleSheet.create({
  topContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  logoPlaceholder: {
    height: 60, // approximate space for the absolute logo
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

const step3Styles = StyleSheet.create({
  ...sharedStyles,
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '81%',
    aspectRatio: 1,
    height: 'auto',
  },
  bottomOverlay: {
    paddingHorizontal: 24,
    paddingTop: 120,
    paddingBottom: 40,
    marginTop: -80,
  },
  headline: {
    fontSize: 40,
    fontWeight: 'bold',
    color: TallyColors.white,
    textAlign: 'center',
    fontFamily: 'SF Pro Rounded',
    marginBottom: 12,
  },
  subtext: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
    fontFamily: 'SF Pro Rounded',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
});
