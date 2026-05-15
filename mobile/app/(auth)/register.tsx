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
import { registerSchema, type RegisterInput } from '@fixitag/shared';
import { Button, FormField } from '../../src/components/ui';
import { registerWithEmail, createUserDocument } from '../../src/services/auth';

export default function RegisterScreen() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useZodForm(registerSchema, {
    defaultValues: {
      displayName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true);
    try {
      const firebaseUser = await registerWithEmail(
        data.email,
        data.password,
        data.displayName
      );
      // Navigate to role selection; user doc created after role picked
      router.push({
        pathname: '/(auth)/role-select',
        params: {
          uid: firebaseUser.uid,
          email: data.email,
          displayName: data.displayName,
          phoneNumber: data.phoneNumber,
        },
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Registration failed. Please try again.';
      Alert.alert('Registration Failed', message);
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
        <View className="items-center mb-8">
          <Text className="text-2xl font-bold text-gray-900">Create Account</Text>
          <Text className="text-gray-500 mt-1 text-center">
            Join FIXITAG and find the right handyman
          </Text>
        </View>

        <FormField label="Full Name" error={errors.displayName?.message}>
          <TextInput
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
            placeholder="Juan Dela Cruz"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            {...register('displayName')}
          />
        </FormField>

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

        <FormField label="Phone Number" error={errors.phoneNumber?.message}>
          <TextInput
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
            placeholder="09123456789"
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
            {...register('phoneNumber')}
          />
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <TextInput
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
            placeholder="At least 8 characters"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            {...register('password')}
          />
        </FormField>

        <FormField label="Confirm Password" error={errors.confirmPassword?.message}>
          <TextInput
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900"
            placeholder="Re-enter your password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            {...register('confirmPassword')}
          />
        </FormField>

        <Button
          title="Create Account"
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          className="mt-4"
        />

        <Link href="/(auth)/login" asChild>
          <TouchableOpacity className="mt-6 items-center">
            <Text className="text-gray-500">
              Already have an account?{' '}
              <Text className="text-primary-600 font-semibold">Sign In</Text>
            </Text>
          </TouchableOpacity>
        </Link>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
