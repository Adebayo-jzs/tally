import React from 'react';
import { useRouter } from 'expo-router';
import { OnboardingScreen } from '@/components/onboarding-screen';

export default function Step1() {
  const router = useRouter();

  return (
    <OnboardingScreen
      imageSource={require('@/assets/images/money-flying.png')}
      headline="Money, minus the guesswork"
      subtext="See what you have, owe, and earn — all in one calm place."
      onContinue={() => router.push('/onboarding/step2')}
      signInHref="/(tabs)"
    />
  );
}
