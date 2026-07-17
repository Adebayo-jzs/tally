import React from 'react';
import { useRouter } from 'expo-router';
import { OnboardingScreen } from '@/components/onboarding-screen';

export default function Step2() {
  const router = useRouter();

  return (
    <OnboardingScreen
      imageSource={require('@/assets/images/bank-cards.png')}
      headline="A calmer way to money."
      subtext="No judgment, no spreadsheets — just a clear view of where things stand and where they're headed"
      onContinue={() => router.push('/onboarding/step3')}
      signInHref="/(tabs)"
    />
  );
}
