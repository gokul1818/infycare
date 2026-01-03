import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { TextInput, HelperText } from 'react-native-paper';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

/* ---------- Types ---------- */

type PaperInputProps = ComponentProps<typeof TextInput>;

type FormInputProps<T extends FieldValues> = PaperInputProps & {
  control?: Control<T>;   // optional
  name?: Path<T>;         // optional
  errorText?: string;
};

/* ---------- Component ---------- */

export default function FormInput<T extends FieldValues>({
  control,
  name,
  errorText,
  ...props
}: FormInputProps<T>) {

  // 🟢 CASE 1: Used WITH react-hook-form
  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <View style={{ marginBottom: 8 }}>
            <TextInput
              {...props}
              mode="outlined"
              value={value}
              onChangeText={onChange}
              error={!!error}
            />

            {!!error && (
              <HelperText type="error" visible>
                {error.message}
              </HelperText>
            )}
          </View>
        )}
      />
    );
  }

  // 🟢 CASE 2: Used WITHOUT react-hook-form (normal input)
  return (
    <View style={{ marginBottom: 8 }}>
      <TextInput
        {...props}
        mode="outlined"
        error={!!errorText}
      />

      {!!errorText && (
        <HelperText type="error" visible>
          {errorText}
        </HelperText>
      )}
    </View>
  );
}
