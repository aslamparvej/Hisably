import React, { useCallback, useState } from "react";
import { View, Text, TextInput, Pressable, Image } from "react-native";
import {
  Store,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  ChevronDown,
  ImagePlus,
  X,
} from "lucide-react-native";

import FormField, { StoreField } from "../ui/FormField";
import { Address, StorePayload } from "../../types/store.types";
import { BUSINESS_TYPES } from "../../constant/store";


type Props = {
  initialValues?: Partial<StorePayload>;
  onSubmit: (data: StorePayload) => void;
  onPickLogo?: () => void;
  loading?: boolean;
};

const EMPTY_FORM: StorePayload = {
  name: "",
  phone: "",
  email: "",
  address: {
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  },
  businessType: "",
  gst: "",
  logo: "",
};

export default function StoreForm({
  initialValues,
  onSubmit,
  onPickLogo,
  loading = false,
}: Props) {
  const [form, setForm] = useState<StorePayload>({
    ...EMPTY_FORM,
    ...initialValues,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showBusinessTypes, setShowBusinessTypes] = useState(false);

const updateField = (field: StoreField, value: string) => {
  if (field.startsWith("address.")) {
    const addressField = field.split(".")[1] as keyof Address;

    setForm((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [addressField]: value,
      },
    }));
    return;
  }

  setForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};
  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      nextErrors.name = "Business name is required";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!form.businessType) {
      nextErrors.businessType = "Select a business type";
    }

    if (!form.address.street.trim()) {
      nextErrors.street = "Business address is required";
    }

    if (!form.address.city.trim()) {
      nextErrors.city = "City is required";
    }

    if (!form.address.state.trim()) {
      nextErrors.state = "State is required";
    }

    if (!/^\d{6}$/.test(form.address.postalCode.trim())) {
      nextErrors.pincode = "Enter a valid 6-digit PIN code";
    }

    if (
      form.gst?.trim() &&
      !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(
        form.gst.trim().toUpperCase(),
      )
    ) {
      nextErrors.gstNumber = "Enter a valid GSTIN";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = () => {
    console.log("Before Validation");
    if (!validate()) return;
    console.log("After Validation");

    onSubmit({
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      gst: form.gst?.trim().toUpperCase(),
      address: form.address,
    });
  };

  interface FieldProps {
    label: string;
    field: keyof StorePayload | keyof Address;
    value: string;
    required?: boolean;
    multiline?: boolean;
  }

  return (
    <View className="gap-5">
      {/* Store Logo */}
      <View className="bg-white rounded-2xl p-4 border border-gray-100">
        <View className="flex-row items-center mb-4">
          <Store size={20} color="#3B82F6" />
          <Text className="text-gray-900 font-bold text-base ml-2">
            Store Logo
          </Text>
        </View>

        <View className="items-center">
          <View className="w-28 h-28 rounded-2xl bg-primary-100 items-center justify-center overflow-hidden">
            {form.logo ? (
              <Image
                source={{ uri: form.logo }}
                className="w-full h-full"
                resizeMode="cover"
              />
            ) : (
              <Store size={42} color="#3B82F6" />
            )}
          </View>

          <View className="flex-row items-center mt-4">
            <Pressable
              onPress={onPickLogo}
              className="bg-primary-100 rounded-xl px-4 py-2.5 flex-row items-center"
            >
              <ImagePlus size={17} color="#3B82F6" />
              <Text className="text-primary-500 font-semibold text-sm ml-2">
                Upload Logo
              </Text>
            </Pressable>

            {form.logo ? (
              <Pressable
                onPress={() => updateField("logo", "")}
                className="ml-2 w-10 h-10 bg-red-50 rounded-xl items-center justify-center"
              >
                <X size={18} color="#DC2626" />
              </Pressable>
            ) : null}
          </View>

          <Text className="text-gray-400 text-xs mt-2">
            Optional · PNG, JPG
          </Text>
        </View>
      </View>

      {/* Basic Information */}
      <View className="bg-white rounded-2xl p-4 border border-gray-100">
        <View className="flex-row items-center mb-5">
          <Store size={20} color="#3B82F6" />
          <Text className="text-gray-900 font-bold text-base ml-2">
            Business Information
          </Text>
        </View>

        <FormField
          label="Business Name"
          field="name"
          value={form.name}
          error={errors.name}
          onChange={updateField}
          required
        />

        <Text className="text-gray-700 text-sm font-semibold mb-2">
          Business Type <Text className="text-red-500">*</Text>
        </Text>

        <Pressable
          onPress={() => setShowBusinessTypes(!showBusinessTypes)}
          className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 flex-row items-center justify-between mb-2"
        >
          <Text
            className={form.businessType ? "text-gray-900" : "text-gray-400"}
          >
            {form.businessType || "Select business type"}
          </Text>
          <ChevronDown size={18} color="#6B7280" />
        </Pressable>

        {errors.businessType && (
          <Text className="text-red-500 text-xs mb-2">
            {errors.businessType}
          </Text>
        )}

        {showBusinessTypes && (
          <View className="border border-gray-200 rounded-xl mb-4 overflow-hidden">
            {BUSINESS_TYPES.map((type) => (
              <Pressable
                key={type.value}
                onPress={() => {
                  updateField("businessType", type.value);
                  setShowBusinessTypes(false);
                }}
                className="px-4 py-3 border-b border-gray-100"
              >
                <Text className="text-gray-700">{type.label}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>

      {/* Contact Information */}
      <View className="bg-white rounded-2xl p-4 border border-gray-100">
        <View className="flex-row items-center mb-5">
          <User size={20} color="#3B82F6" />
          <Text className="text-gray-900 font-bold text-base ml-2">
            Contact Information
          </Text>
        </View>

        <FormField
          label="Phone Number"
          field="phone"
          value={form.phone}
          keyboardType="phone-pad"
          required
          onChange={updateField}
          placeholder="10-digit mobile number"
        />
        <FormField
          label="Email Address"
          field="email"
          value={form.email}
          keyboardType="email-address"
          autoCapitalize="none"
          onChange={updateField}
        />
      </View>

      {/* Address */}
      <View className="bg-white rounded-2xl p-4 border border-gray-100">
        <View className="flex-row items-center mb-5">
          <MapPin size={20} color="#3B82F6" />
          <Text className="text-gray-900 font-bold text-base ml-2">
            Business Address
          </Text>
        </View>

        <FormField
          label="Street"
          field="address.street"
          value={form.address.street}
          required
          multiline
          onChange={updateField}
        />

        <FormField label="City" field="address.city" value={form.address.city} onChange={updateField} required />

        <FormField
          label="State"
          field="address.state"
          value={form.address.state}
          required
          onChange={updateField}
        />

        <FormField
          label="PIN Code"
          field="address.postalCode"
          value={form.address.postalCode}
          keyboardType="numeric"
          onChange={updateField}
          required
        />
      </View>

      {/* Tax Information */}
      <View className="bg-white rounded-2xl p-4 border border-gray-100">
        <View className="flex-row items-center mb-5">
          <FileText size={20} color="#3B82F6" />
          <Text className="text-gray-900 font-bold text-base ml-2">
            Tax Information
          </Text>
        </View>

        <FormField
          label="GSTIN"
          field="gst"
          value={form.gst || ""}
          placeholder="Enter 15-digit GSTIN (optional)"
          autoCapitalize="characters"
          onChange={updateField}
        />

        <Text className="text-gray-400 text-xs leading-5">
          Leave blank if your business is not registered for GST.
        </Text>
      </View>

      {/* Submit */}
      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        className={`rounded-2xl py-4 items-center justify-center ${
          loading ? "bg-gray-400" : "bg-primary-500"
        }`}
      >
        <Text className="text-white font-bold text-base">
          {loading ? "Creating Store..." : "Create My Store"}
        </Text>
      </Pressable>

      <Text className="text-gray-400 text-xs text-center">
        Fields marked with * are required.
      </Text>
    </View>
  );
}
