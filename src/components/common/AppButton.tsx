import { Button, useTheme } from 'react-native-paper';
import type { ComponentProps } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

type PaperButtonProps = ComponentProps<typeof Button>;

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';

type AppButtonProps = PaperButtonProps & {
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
};

export default function AppButton({
  variant = 'primary',
  style,
  children,
  ...props
}: AppButtonProps) {
  const { colors } = useTheme();

  const getButtonColor = () => {
    switch (variant) {
      case 'secondary':
        return colors.secondary;
      case 'danger':
        return colors.error;
      default:
        return colors.primary;
    }
  };

  return (
    <Button
      mode={variant === 'outline' ? 'outlined' : 'contained'}
      buttonColor={variant !== 'outline' ? getButtonColor() : undefined}
      textColor={variant === 'outline' ? colors.primary : colors.onPrimary}
      style={[{ borderRadius: 10 }, style]}
      contentStyle={{ height: 48 }}
      labelStyle={{ fontSize: 16, fontWeight: '600' }}
      {...props}
    >
      {children}
    </Button>
  );
}
