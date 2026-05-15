import { View, Text, ScrollView } from 'react-native';
import { useCurrentUser } from '../../../src/hooks/useAuth';

export default function HandymanDashboardScreen() {
  const { user } = useCurrentUser();

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="px-4 pt-4 pb-8">
      <Text className="text-2xl font-bold text-gray-900 mb-1">
        {user?.displayName?.split(' ')[0] ?? 'Handyman'}
      </Text>
      <Text className="text-gray-500 mb-6">Find jobs that match your skills.</Text>

      {/* Status Card */}
      <View className="bg-accent-500 rounded-2xl p-6 mb-6">
        <Text className="text-white text-lg font-bold mb-2">You're online</Text>
        <Text className="text-orange-100 text-sm mb-4">
          Stay active to receive new job requests.
        </Text>
        <View
          className="bg-white rounded-xl py-3 px-6 self-start"
          onTouchEnd={() => {}}
        >
          <Text className="text-accent-600 font-semibold">Go Offline</Text>
        </View>
      </View>

      {/* Available Jobs placeholder */}
      <Text className="text-lg font-bold text-gray-900 mb-3">Nearby Requests</Text>
      <View className="bg-gray-50 rounded-xl p-6 items-center">
        <Text className="text-gray-400">No nearby requests yet.</Text>
        <Text className="text-gray-400 text-sm mt-1">
          New service requests will appear here.
        </Text>
      </View>
    </ScrollView>
  );
}
