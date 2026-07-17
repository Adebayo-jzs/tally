import { TallyColors } from '@/constants/theme';
import { FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image as RNImage, StyleSheet, Text, View } from 'react-native';
import { TallyLogo } from './tally-logo';

interface VirtualCardProps {
  balance: string;
  cardNumber: string;
  cardHolder: string;
}

const noiseBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzhhYWGMYAEYB8RmROaABADeOQ8CXl/xfgAAAABJRU5ErkJggg==';

export function VirtualCard({ balance, cardNumber, cardHolder }: VirtualCardProps) {
  return (
    <LinearGradient
      colors={['#0077FF', '#003ECC']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.cardContainer}
    >
      <RNImage
        source={{ uri: noiseBase64 }}
        style={[StyleSheet.absoluteFill, { borderRadius: 20, opacity: 0.15 }]}
        resizeMode="repeat"
      />
      
      <View style={styles.topRow}>
        <View style={styles.logoRow}>
          <TallyLogo width={18} height={18} />
          <Text style={styles.logoText}>Tally</Text>
        </View>
      </View>

      <View style={styles.balanceContainer}>
        <AnimatedBalance balance={balance} />
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.cardInfoCol}>
          <Text style={styles.cardNumber}>{cardNumber}</Text>
          <Text style={styles.cardHolder}>{cardHolder}</Text>
        </View>
        <RNImage 
          source={require('@/assets/images/visa.png')} 
          style={{ width: 50, height: 16 }} 
          resizeMode="contain"
        />

      </View>
    </LinearGradient>
  );
}

function AnimatedBalance({ balance }: { balance: string }) {
  const targetValue = parseFloat(balance.replace(/[^0-9.-]+/g, ""));
  const [currentValue, setCurrentValue] = React.useState(0);

  React.useEffect(() => {
    let start = Date.now();
    const duration = 1500;
    let animationFrameId: number;
    
    const tick = () => {
      const now = Date.now();
      const progress = Math.min((now - start) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCurrentValue(targetValue * ease);
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };
    animationFrameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animationFrameId);
  }, [targetValue]);

  const formatted = currentValue.toFixed(2);
  const [main, cents] = formatted.split('.');
  const formattedMain = `$${parseInt(main).toLocaleString('en-US')}`;

  return (
    <Text style={styles.balance}>
      {formattedMain}
      <Text style={styles.balanceCents}>.{cents}</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    padding: 24,
    justifyContent: 'space-between',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontWeight: '400',
    fontSize: 18,
    marginLeft: 6,
  },
  balanceContainer: {
    marginVertical: 4,
    zIndex: 1,
  },
  balance: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -1.5,
    includeFontPadding: false,
  },
  balanceCents: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: -0.5,
    fontFamily: 'SF Pro Rounded',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    zIndex: 1,
  },
  cardInfoCol: {
    justifyContent: 'flex-end',
  },
  cardNumber: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 12,
    letterSpacing: 3,
    marginBottom: 4,
    fontWeight: '500',
    includeFontPadding: false,
  },
  cardHolder: {
    color: TallyColors.white,
    fontFamily: 'SF Pro Rounded',
    fontSize: 18,
    fontWeight: '400',
    includeFontPadding: false,
  },
});
