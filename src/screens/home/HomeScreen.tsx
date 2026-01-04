import { View } from 'react-native';
import { Text } from 'react-native-paper';
import BaseScreen from '../../components/layout/BaseScreen';

export default function HomeScreen() {
  return (
    <BaseScreen
      backgroundLottie={require('../../assets/lottie/test1.json')}
      lottieHeightPercent={15}
    >
      <Text variant="headlineMedium" style={{ color: '#fff' }}>
        Welcome Home 👋
      </Text>

      <Text style={{ color: '#fff', marginTop: 8 }}>
        This screen uses SafeArea + absolute image
      </Text>
    </BaseScreen>
  );
}
