import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import clsx from 'clsx';

export function LoadingScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <ActivityIndicator size="large" color="#2563EB" />
      <Text className="mt-4 text-gray-500 text-base">Loading...</Text>
    </View>
  );
}

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  className,
}: ButtonProps) {
  const baseClass =
    'py-4 px-6 rounded-xl items-center justify-center';
  const variantClass = {
    primary: 'bg-primary-600 active:bg-primary-700',
    secondary: 'bg-gray-100 active:bg-gray-200',
    outline: 'border-2 border-primary-600 active:bg-primary-50',
  }[variant];
  const textClass = {
    primary: 'text-white font-semibold',
    secondary: 'text-gray-700 font-medium',
    outline: 'text-primary-600 font-semibold',
  }[variant];

  return (
    <View
      className={clsx(baseClass, variantClass, disabled && 'opacity-50', className)}
      onTouchEnd={disabled || loading ? undefined : onPress}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : '#2563EB'} />
      ) : (
        <Text className={clsx('text-base', textClass)}>{title}</Text>
      )}
    </View>
  );
}

interface FormFieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <View className="mb-4">
      <Text className="text-sm font-medium text-gray-700 mb-1.5">{label}</Text>
      {children}
      {error && <Text className="text-red-500 text-xs mt-1">{error}</Text>}
    </View>
  );
}
