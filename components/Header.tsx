import { createHomeStyles } from "@/assets/styles/homes.styles";
import useTheme from "@/hooks/useTheme";
import { useTodos } from "@/hooks/useTodos";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, View } from "react-native";

const Header = () => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const { todos } = useTodos();
  console.log("Our todos : ", todos);

  const completedTodos = todos
    ? todos.filter((todo) => todo.completed).length
    : 0;
  const totalCount = todos ? todos.length : 0;

  const progressPercentage =
    totalCount > 0 ? (completedTodos / totalCount) * 100 : 0;
  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          style={homeStyles.iconContainer}
        >
          <FontAwesome size={28} name="copyright" color="#fff" />
          {/* <Ionicons name="flash-outline" size={28} color="#fff" /> */}
        </LinearGradient>

        <View style={homeStyles.titleTextContainer}>
          <Text style={homeStyles.title}>Todo App</Text>
          <Text style={homeStyles.subtitle}>
            {completedTodos} of {totalCount} completed
          </Text>
        </View>
      </View>

      <View style={homeStyles.progressContainer}>
        <View style={homeStyles.progressBarContainer}>
          <View style={homeStyles.progressBar}>
            <LinearGradient
              colors={colors.gradients.success}
              style={[
                homeStyles.progressFill,
                { width: `${progressPercentage}%` },
              ]}
            />
          </View>
          <Text style={homeStyles.progressText}>
            {Math.round(progressPercentage)}%
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
