import { Link } from "expo-router";
import { useState } from "react";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Eye, EyeOff } from "lucide-react-native";
import { useAuthStore } from "../../../../store/auth.store";

const RegisterScreen = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const { login, isLoading, error, setError, user } = useAuthStore();

  const handleRegister = () => {};

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
    >
      <View className="justify-center px-6 flex-1 bg-[#F7FBF8]">
        <View className="flex justify-center items-center mb-8">
          <Image
            source={require("@/assets/images/logo.png")}
            className="w-40 h-40"
            resizeMode="contain"
          />
          <View className="mt-4">
            <Text className="text-3xl font-bold text-gray-800 text-center">
              Create Account
            </Text>
            <Text className="text-base text-gray-500 text-center">
              Start managing your business today
            </Text>
          </View>
        </View>
        <View className="">
          {error && (
            <View className="mb-4">
              <Text className="text-red-500">{error}</Text>
            </View>
          )}

          {/* Input fields  */}
          <View className="mb-4">
            <Text className="text-lg text-gray-600 font-medium mb-1">Name</Text>
            <TextInput
              onChangeText={(text) => setEmail(text)}
              className="px-3 py-4 text-gray-800 bg-white border border-border rounded-xl focus:border-primary-500 placeholder:text-gray-400"
              placeholder="John Due"
            />
          </View>
          <View className="mb-4">
            <Text className="text-lg text-gray-600 font-medium mb-1">Email</Text>
            <TextInput
              onChangeText={(text) => setEmail(text)}
              className="px-3 py-4 text-gray-800 bg-white border border-border rounded-xl focus:border-primary-500 placeholder:text-gray-400"
              placeholder="name@company.com"
            />
          </View>
          <View className="mb-4">
            <Text className="text-lg text-gray-600 font-medium mb-1">Password</Text>
            <TextInput
              onChangeText={(text) => setPassword(text)}
              secureTextEntry={!showPassword}
              className="px-3 py-4 text-gray-800 bg-white border border-border rounded-xl focus:border-primary-500 placeholder:text-gray-400"
              placeholder="••••••••"
            />
            <TouchableOpacity
              className="absolute right-4 top-1/2"
              style={{ transform: [{ translateY: 1/2 }] }}
              onPress={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <EyeOff size={24} color="black" />
              ) : (
                <Eye size={24} color="black" />
              )}
            </TouchableOpacity>
          </View>
          <View className="mb-8">
            <Text className="text-lg text-gray-600 font-medium mb-1">Confirm Password</Text>
            <TextInput
              onChangeText={(text) => setPassword(text)}
              secureTextEntry={!showPassword}
              className="px-3 py-4 text-gray-800 bg-white border border-border rounded-xl focus:border-primary-500 placeholder:text-gray-400"
              placeholder="••••••••"
            />
            <TouchableOpacity
              className="absolute right-4 top-1/2"
              style={{ transform: [{ translateY: 1/2 }] }}
              onPress={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <EyeOff size={24} color="black" />
              ) : (
                <Eye size={24} color="black" />
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={handleRegister}
            disabled={isLoading}
            className="mb-8 py-3 px-3 rounded-xl items-center bg-primary-600 shadow-xl shadow-primary-600/20 disabled:opacity-50"
            activeOpacity={0.7}
          >
            <Text className="text-lg text-white font-medium">
              {isLoading ? "Registering..." : "Create Account"}
            </Text>
          </TouchableOpacity>

          <View className="flex-row justify-center mt-10">
            <Text className="text-gray-500">Already have an account? </Text>
            <Link href="/login">
              <Text className="text-primary-600 font-semibold">Login</Text>
            </Link>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;
