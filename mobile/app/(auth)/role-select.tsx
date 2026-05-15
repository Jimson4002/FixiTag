import React, { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import type { UserRole } from '@fixitag/shared';
import { USER_ROLES } from '@fixitag/shared';
import { Button } from '../../src/components/ui';
import { createUserDocument } from '../../src/services/auth';

export default function RoleSelectScreen() {
  const params = useLocalSearchParams<{
    uid: string;
    email: string;
    displayName: string;
    phoneNumber: string;
  }>();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = async () => {
    if (!selectedRole || !params.uid) return;

    setIsLoading(true);
    try {
      await createUserDocument(
        params.uid,
        params.email,
        params.displayName,
        selectedRole,
        params.phoneNumber
      );
      // Auth state listener in root layout will redirect automatically
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Failed to set up account.';
      Alert.alert('Error', message);
    } finally {
      setIsLoading(false);
    }
  };

  const roleCards: { role: UserRole; title: string; description: string; icon: string }[] = [
    {
      role: USER_ROLES.CLIENT,
      title: 'Client',
      description: 'I need to find and hire handymen for repairs and services.',
      icon: 'person',
    },
    {
      role: USER_ROLES.HANDYMAN,
      title: 'Handyman',
      description: 'I provide repair and maintenance services to clients.',
      icon: 'build',
    },
  ];

  return (
    <ScrollView contentContainerClassName="flex-grow justify-center px-6 bg-white">
      <View className="items-center mb-10">
        <Text className="text-2xl font-bold text-gray-900">Choose Your Role</Text>
        <Text className="text-gray-500 mt-1 text-center">
          Select how you want to use FIXITAG
        </Text>
      </View>

      {roleCards.map((card) => (
        <View key={card.role} className="mb-3">
          <View
            className={`p-5 rounded-xl border-2 ${
              selectedRole === card.role
                ? 'border-primary-600 bg-primary-50'
                : 'border-gray-200 bg-gray-50'
            }`}
            onTouchEnd={() => setSelectedRole(card.role)}
          >
            <Text className="text-lg font-semibold text-gray-900 mb-1">
              I am a {card.title}
            </Text>
            <Text className="text-gray-500 text-sm">{card.description}</Text>
          </View>
        </View>
      ))}

      <Button
        title="Continue"
        onPress={handleContinue}
        loading={isLoading}
        disabled={!selectedRole}
        className="mt-6"
      />
    </ScrollView>
  );
}
