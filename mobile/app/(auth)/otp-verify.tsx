import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Alert, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '../../src/components/ui';

export default function OtpVerifyScreen() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the complete 6-digit code.');
      return;
    }
    setIsLoading(true);
    try {
      // TODO: Replace with actual OTP verification via Firebase Phone Auth
      Alert.alert('Verified', 'OTP verification successful.');
      router.replace('/');
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Verification failed.';
      Alert.alert('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerClassName="flex-grow justify-center px-6 bg-white">
      <View className="items-center mb-10">
        <Text className="text-2xl font-bold text-gray-900">Verify Phone</Text>
        <Text className="text-gray-500 mt-1 text-center">
          Enter the 6-digit code sent to your phone
        </Text>
      </View>

      <View className="flex-row justify-center gap-3 mb-8">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            className="w-12 h-14 bg-gray-50 border border-gray-200 rounded-xl text-center text-xl font-bold text-gray-900"
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(value) => handleOtpChange(value, index)}
          />
        ))}
      </View>

      <Button
        title="Verify OTP"
        onPress={handleVerify}
        loading={isLoading}
      />

      <View className="mt-6 items-center">
        <Text className="text-gray-500 text-sm">
          Didn't receive the code?{' '}
          <Text className="text-primary-600 font-semibold">Resend</Text>
        </Text>
      </View>
    </ScrollView>
  );
}
