
import React, { memo, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TextInputProps,
} from "react-native";
import { Address, StorePayload } from "../../types/store.types";

export type StoreField =
  | keyof StorePayload
  | `address.${keyof Address}`;
  
type FormFieldProps = {
  label: string;
  value: string;
  field: StoreField;
  error?: string;
  placeholder?: string;
  required?: boolean;
  onChange: (field: StoreField, value: string) => void;
} & Pick<
  TextInputProps,
  "keyboardType" | "multiline" | "autoCapitalize"
>;

const FormField = memo(({
  label,
  value,
  field,
  error,
  placeholder,
  required = false,
  onChange,
  keyboardType = "default",
  multiline = false,
  autoCapitalize = "sentences",
}: FormFieldProps) => {

  const handleChange = useCallback(
    (text: string) => {
      onChange(field, text);
    },
    [field, onChange]
  );

  return (
    <View className="mb-4">
      <Text className="text-gray-700 text-sm font-semibold mb-2">
        {label}
        {required && <Text className="text-red-500"> *</Text>}
      </Text>

      <TextInput
        value={value}
        onChangeText={handleChange}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        placeholderTextColor="#9CA3AF"
        keyboardType={keyboardType}
        multiline={multiline}
        autoCapitalize={autoCapitalize}
        textAlignVertical={multiline ? "top" : "center"}
        className={`bg-gray-50 border rounded-xl px-4 py-3.5 text-gray-900 text-sm ${
          error ? "border-red-400" : "border-gray-200"
        } ${multiline ? "h-24" : ""}`}
      />

      {error ? (
        <Text className="text-red-500 text-xs mt-1">
          {error}
        </Text>
      ) : null}
    </View>
  );
});

export default FormField;
