import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Dimensions, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  return (
    <SafeAreaView edges={["bottom"]} className="bg-white">
      <View className="flex-row border-t border-gray-200 h-20 items-center justify-around px-4">
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            home: "home-outline",
            chat: "chatbubble-ellipses-outline",
            requests: "document-text-outline",
            profile: "person-circle-outline",
          };

          const iconName = iconMap[route.name] || "ellipse-outline";

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              className="items-center justify-center gap-1"
            >
              <View
                className={`w-10 h-10 rounded-2xl items-center justify-center ${
                  isFocused ? "bg-[#004B23]" : "bg-gray-100"
                }`}
              >
                <Ionicons
                  name={iconName}
                  size={20}
                  color={isFocused ? "#fff" : "#4B5563"}
                />
              </View>
              <Text
                className={`text-xs ${
                  isFocused ? "text-[#004B23]" : "text-gray-500"
                }`}
              >
                {label?.toString()}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
