import { View, KeyboardAvoidingView, Platform } from 'react-native';
import { Text } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';

import AppButton from '../../components/common/AppButton';
import FormInput from '../../components/common/AppInput';
import FormDropdown from '../../components/common/AppDropdown';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { login } from '../../store/slices/auth.slice';

/* ---------------- TYPES ---------------- */

type LoginForm = {
  email: string;
  password: string;
  role: string;
};

/* ---------------- VALIDATION ---------------- */

const loginSchema = yup.object({
  email: yup
    .string()
    .email('Enter a valid email')
    .required('Email is required'),

  password: yup
    .string()
    .min(6, 'Minimum 6 characters')
    .required('Password is required'),

  role: yup
    .string()
    .required('Role is required'),
});

/* ---------------- SCREEN ---------------- */

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(state => state.auth.loading);

  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: yupResolver(loginSchema),
    mode: 'onSubmit',
    defaultValues: {
      email: '',
      password: '',
      role: '',
    },
  });

  /* ---------------- DROPDOWN STATE (MANDATORY) ---------------- */

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    { label: 'Admin', value: 'admin' },
    { label: 'User', value: 'user' },
  ]);

  const onSubmit = (data: LoginForm) => {
    console.log('LOGIN DATA:', data);
    dispatch(login());
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>

        <Text variant="headlineMedium" style={{ marginBottom: 24 }}>
          Welcome Back
        </Text>

        {/* EMAIL */}
        <FormInput<LoginForm>
          control={control}
          name="email"
          label="Email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* PASSWORD */}
        <FormInput<LoginForm>
          control={control}
          name="password"
          label="Password"
          secureTextEntry
        />

        {/* ROLE DROPDOWN */}
        <FormDropdown<LoginForm, string>
          control={control}
          name="role"
          open={open}
          setOpen={setOpen}
          items={items}
          setItems={setItems}
          placeholder="Select Role"
          zIndex={3000}          // 🔥 REQUIRED for Android
          zIndexInverse={1000}
        />

        {/* LOGIN BUTTON */}
        <AppButton
          loading={loading}
          disabled={loading}
          onPress={handleSubmit(onSubmit)}
          style={{ marginTop: 16 }}
        >
          Login
        </AppButton>

      </View>
    </KeyboardAvoidingView>
  );
}
