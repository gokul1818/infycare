import { View, Text } from 'react-native';
import AppButton from '../../components/common/AppButton';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/auth.slice';

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.auth.user);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Welcome {user?.name}</Text>
      <AppButton onPress={() => dispatch(logout())}>Logout</AppButton>
    </View>
  );
}
