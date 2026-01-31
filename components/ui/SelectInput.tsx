import { Feather } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { LayoutRectangle, Pressable, Text, View } from "react-native";

interface Option {
  label: string;
  value: string;
}

export default function SelectInput({
  label,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (val: string) => void;
  error?: string;
}) {
  const [open, setOpen] = useState(false);
  const [inputLayout, setInputLayout] = useState<LayoutRectangle | null>(null);
  const containerRef = useRef<View>(null);

  return (
    <View className="mb-4 relative" ref={containerRef}>
      <Text className="text-sm text-gray-700 mb-1">{label}</Text>

      <Pressable
        onPress={() => setOpen(!open)}
        onLayout={(e) => setInputLayout(e.nativeEvent.layout)}
        className="border border-gray-300 rounded-lg px-4 py-3 flex-row justify-between items-center bg-white"
      >
        <Text className="text-gray-800">
          {options.find((o) => o.value === value)?.label || "Select"}
        </Text>
        <Feather name="chevron-down" size={20} color="gray" />
      </Pressable>

      {open && inputLayout && (
        <View
          className="absolute z-50 border border-gray-200 rounded-md bg-white shadow"
          style={{
            top: inputLayout.height + 24,
            left: 0,
            right: 0,
          }}
        >
          {options.map((item) => (
            <Pressable
              key={item.value}
              onPress={() => {
                onChange(item.value);
                setOpen(false);
              }}
              className="px-4 py-3 border-b border-gray-100 last:border-b-0"
            >
              <Text className="text-gray-800">{item.label}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {error && <Text className="text-red-500 text-xs mt-1">{error}</Text>}
    </View>
  );
}
