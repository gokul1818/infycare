import LottieView from 'lottie-react-native';

type AppLottieProps = {
  source: any;
  size?: number;
  loop?: boolean;
  autoPlay?: boolean;
};

export default function AppLottie({
  source,
  size = 200,
  loop = true,
  autoPlay = true,
}: AppLottieProps) {
  return (
    <LottieView
      source={source}
      autoPlay={autoPlay}
      loop={loop}
      style={{ width: size, height: size }}
    />
  );
}
