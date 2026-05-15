import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Link, router } from 'expo-router';
import { useZodForm } from '../../src/hooks/useZodForm';
import { loginSchema, type LoginInput } from '@fixitag/shared';
import { Button, FormField } from '../../src/components/ui';
import { loginWithEmail } from '../../src/services/auth';

export default function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useZodForm(loginSchema, {
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true);
    try {
      await loginWithEmail(data.email, data.password);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Login failed. Please try again.';
      Alert.alert('Login Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerClassName="flex-grow justify-center px-6 pb-10"
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center mb-10">
          <View className="w-20 h-20 bg-primary-600 rounded-2xl items-center justify-center mb-4">
            <Text className="text-white text-2xl font-bold">FT</Text>
          </View>
          <Text className="text-2xl font-bold text-gray-900">Welcome Back</Text>
          <Text className="text-gray-500 mt-1 text-center">
            Sign in to your FIXITAG account
          </Text>
        </View>

        <FormField label="Email" error={errors.email?.message}>
          <TextInput
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
            placeholder="you@email.com"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            {...register('email')}
          />
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <TextInput
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
            placeholder="Enter your password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            {...register('password')}
          />
        </FormField>

        <Button
          title="Sign In"
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          className="mt-4"
        />

        <Link href="/(auth)/register" asChild>
          <TouchableOpacity className="mt-6 items-center">
            <Text className="text-gray-500">
              Don't have an account?{' '}
              <Text className="text-primary-600 font-semibold">Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </Link>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
