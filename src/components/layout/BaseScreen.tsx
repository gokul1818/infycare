import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ReactNode } from 'react';
import LottieView from 'lottie-react-native';

type BaseScreenProps = {
  children: ReactNode;
  backgroundLottie?: any; // require(...)
  lottieHeightPercent?: number; // default 30%
};

export default function BaseScreen({
  children,
  backgroundLottie,
  lottieHeightPercent = 30,
}: BaseScreenProps) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Absolute Lottie Background */}
      {backgroundLottie && (
        <LottieView
          source={backgroundLottie}
          autoPlay
          loop
          resizeMode="cover"
          style={[
            styles.backgroundLottie,
            { height: `${lottieHeightPercent}%` },
          ]}
        />
      )}

      {/* Content */}
      <View style={styles.container}>
        <View style={styles.content}>
          {children}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: 'rgba(245, 243, 243, 1)',
  },
  container: {
    flex: 1,
  },
  backgroundLottie: {
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: -1, // 👈 keeps content on top
  },
  content: {
    flex: 1,
    padding: 16,
  },
});
