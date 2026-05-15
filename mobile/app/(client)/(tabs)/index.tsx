import { View, Text, ScrollView } from 'react-native';
import { useCurrentUser } from '../../../src/hooks/useAuth';

export default function ClientHomeScreen() {
  const { user } = useCurrentUser();

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="px-4 pt-4 pb-8">
      <Text className="text-2xl font-bold text-gray-900 mb-1">
        Welcome{user?.displayName ? `, ${user.displayName.split(' ')[0]}` : ''}
      </Text>
      <Text className="text-gray-500 mb-6">Find the right handyman for your needs.</Text>

      {/* Quick Actions */}
      <View className="bg-primary-600 rounded-2xl p-6 mb-6">
        <Text className="text-white text-lg font-bold mb-2">Need help now?</Text>
        <Text className="text-primary-100 text-sm mb-4">
          Get immediate assistance with our urgent request feature.
        </Text>
        <View
          className="bg-white rounded-xl py-3 px-6 self-start"
          onTouchEnd={() => {}}
        >
          <Text className="text-primary-600 font-semibold">Request Service</Text>
        </View>
      </View>

      {/* Categories placeholder */}
      <Text className="text-lg font-bold text-gray-900 mb-3">Services</Text>
      <View className="bg-gray-50 rounded-xl p-6 items-center mb-4">
        <Text className="text-gray-400">Loading services...</Text>
      </View>
    </ScrollView>
  );
}
