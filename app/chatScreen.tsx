import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function ChatScreen() {
  const { user } = useLocalSearchParams();

  const parsedUser = user ? JSON.parse(user as string) : null;

  return (
    <View>
      <Text>Chat Screen</Text>
      <Text>{parsedUser?.name}</Text>
    </View>
  );
}