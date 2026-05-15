import { View, Text, ScrollView, Alert } from 'react-native';
import { useCurrentUser } from '../../../src/hooks/useAuth';
import { Button } from '../../../src/components/ui';
import { logoutUser } from '../../../src/services/auth';
import { useAuthStore } from '../../../src/stores/authStore';

export default function HandymanProfileScreen() {
  const { user } = useCurrentUser();
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logoutUser();
          logout();
        },
      },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="px-4 pt-4 pb-8">
      <View className="items-center mb-6">
        <View className="w-24 h-24 bg-accent-100 rounded-full items-center justify-center mb-3">
          <Text className="text-accent-600 text-3xl font-bold">
            {user?.displayName?.charAt(0)?.toUpperCase() ?? '?'}
          </Text>
        </View>
        <Text className="text-xl font-bold text-gray-900">{user?.displayName ?? 'User'}</Text>
        <Text className="text-gray-500">{user?.email ?? 'No email'}</Text>
        <Text className="text-gray-400 text-sm mt-1">{user?.phoneNumber ?? 'No phone'}</Text>
      </View>

      {/* Stats */}
      <View className="flex-row gap-3 mb-4">
        <View className="flex-1 bg-accent-50 rounded-xl p-4 items-center">
          <Text className="text-2xl font-bold text-accent-600">0</Text>
          <Text className="text-xs text-gray-500 mt-1">Jobs Done</Text>
        </View>
        <View className="flex-1 bg-green-50 rounded-xl p-4 items-center">
          <Text className="text-2xl font-bold text-green-600">0.0</Text>
          <Text className="text-xs text-gray-500 mt-1">Rating</Text>
        </View>
        <View className="flex-1 bg-blue-50 rounded-xl p-4 items-center">
          <Text className="text-2xl font-bold text-blue-600">₱0</Text>
          <Text className="text-xs text-gray-500 mt-1">Earnings</Text>
        </View>
      </View>

      <View className="bg-gray-50 rounded-xl p-4 mb-4">
        <Text className="text-sm font-medium text-gray-500 mb-2">Account Type</Text>
        <Text className="text-base font-semibold text-gray-900 capitalize">{user?.role ?? 'Unknown'}</Text>
      </View>

      <View className="bg-gray-50 rounded-xl p-4 mb-4">
        <Text className="text-sm font-medium text-gray-500 mb-2">Verification Status</Text>
        <Text className="text-base font-semibold text-yellow-600">Pending</Text>
      </View>

      <Button title="Logout" onPress={handleLogout} variant="outline" className="mt-6" />
    </ScrollView>
  );
}
