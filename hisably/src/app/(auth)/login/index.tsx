import { Link, router } from "expo-router";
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

const LoginScreen = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const { login, isLoading, error, setError, user } = useAuthStore();

  const handleLogin = async () => {
    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email.trim())) {
        setError("Please enter a valid email address");
        return;
      }

      if (password.trim() === "") {
        setError("Please enter valid password");
        return;
      }

      const success = await login(email, password);

      if (success) {
        router.replace("/(protected)/(tabs)/dashboard");
      }
    } catch (error) {
      console.log("Error in login handler", error);
    }
  };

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
            <Text className="text-3xl font-bold text-gray-800 text-center">Welcome Back!</Text>
            <Text className="text-base text-gray-500 text-center">
              Sign in to your account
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
            <Text className="text-lg text-gray-600 font-medium mb-1">Email</Text>
            <TextInput
              onChangeText={(text) => setEmail(text)}
              className="px-3 py-4 text-gray-800 bg-white border border-border rounded-xl focus:border-primary-500 placeholder:text-gray-400"
              placeholder="name@company.com"
            />
          </View>
          <View className="mb-8">
            <Text className="text-lg text-gray-600 font-medium mb-1">Password</Text>
            <TextInput
              onChangeText={(text) => setPassword(text)}
              secureTextEntry={!showPassword}
              className="px-3 py-4 text-gray-800 bg-white border border-border rounded-xl focus:border-primary-500 placeholder:text-gray-400"
              placeholder="••••••••"
            />
            <TouchableOpacity
              className="absolute right-4 top-1/2"
              style={{ transform: [{ translateY: -10 }] }}
              onPress={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <EyeOff size={24} color="black" />
              ) : (
                <Eye size={24} color="black" />
              )}
            </TouchableOpacity>
            <View className="flex items-end">
              <Text className="text-sm mt-1 text-primary-500">
                <Link href="/forgot-password">Forgot password</Link>
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleLogin}
            disabled={isLoading}
            className="mb-8 py-3 px-3 rounded-xl items-center bg-primary-600 disabled:opacity-50"
            activeOpacity={0.7}
          >
            <Text className="text-lg text-white font-medium">
              {isLoading ? "Logging in..." : "Login"}
            </Text>
          </TouchableOpacity>

          <View className="flex-row justify-center mt-10">
            <Text className="text-gray-500">Don&apos;t have an account? </Text>
            <Link href="/register">
              <Text className="text-primary-600 font-semibold">Sign Up</Text>
            </Link>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
