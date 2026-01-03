import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import DropDownPicker, {
  DropDownPickerProps,
} from 'react-native-dropdown-picker';
import { View } from 'react-native';
import { HelperText, useTheme } from 'react-native-paper';

type FormDropdownProps<T extends FieldValues, V> =
  DropDownPickerProps<V> & {
    control: Control<T>;
    name: Path<T>;
    errorText?: string;
  };

export default function FormDropdown<
  T extends FieldValues,
  V
>({
  control,
  name,
  errorText,
  ...props
}: FormDropdownProps<T, V>) {
  const { colors } = useTheme();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const hasError = !!error || !!errorText;

        return (
          <View style={{ marginBottom: 8 }}>
            <DropDownPicker
              {...props}
              value={value}
              setValue={cb => {
                const nextValue =
                  typeof cb === 'function' ? cb(value) : cb;
                onChange(nextValue);
              }}
              style={[
                {
                  borderRadius: 8,
                  minHeight: 50,
                  borderWidth: hasError ? 2:1,
                  borderColor: hasError
                    ? colors.error
                    : colors.outline,
                },
                props.style,
              ]}
              dropDownContainerStyle={[
                {
                  borderRadius: 10,
                  borderColor: hasError
                    ? colors.error
                    : colors.outline,
                },
                props.dropDownContainerStyle,
              ]}
            />

            {hasError && (
              <HelperText type="error" visible>
                {error?.message || errorText}
              </HelperText>
            )}
          </View>
        );
      }}
    />
  );
}
