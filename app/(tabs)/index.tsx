import useTheme from "@/hooks/useTheme";
import { Text, TouchableOpacity, View } from "react-native";

export default function Tab() {
  const { toggleDarkMode, colors } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 15,
        backgroundColor: colors.gradients.background[0],
      }}
    >
      <Text style={{ color: colors.text }}>Tab Home</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text style={{ color: colors.text }}>Toggle Dark and Light Mode</Text>
      </TouchableOpacity>
    </View>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: colors.gradients.background[0],
//   },
// });
