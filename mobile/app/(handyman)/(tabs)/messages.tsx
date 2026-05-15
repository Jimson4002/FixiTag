import { View, Text, ScrollView } from 'react-native';

export default function HandymanMessagesScreen() {
  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="px-4 pt-4 pb-8">
      <Text className="text-xl font-bold text-gray-900 mb-4">Messages</Text>
      <View className="bg-gray-50 rounded-xl p-6 items-center">
        <Text className="text-gray-400">No messages yet.</Text>
        <Text className="text-gray-400 text-sm mt-1">
          Conversations with clients will appear here.
        </Text>
      </View>
    </ScrollView>
  );
}
