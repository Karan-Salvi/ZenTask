import { createSettingsStyles } from "@/assets/styles/settings.styles";
import useTheme from "@/hooks/useTheme";
import { useTodos } from "@/hooks/useTodos";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import React from "react";
import { Text, View } from "react-native";

const ProgressStats = () => {
  const { colors } = useTheme();
  const settingStyles = createSettingsStyles(colors);
  const { todos, loading, toggleTodo, deleteTodo, editTodo } = useTodos();

  const completedTodos = todos
    ? todos.filter((todo) => todo.completed).length
    : 0;
  const totalCount = todos ? todos.length : 0;

  const activeTodos = totalCount - completedTodos;
  return (
    <LinearGradient
      colors={colors.gradients.surface}
      style={settingStyles.section}
    >
      <Text style={settingStyles.sectionTitle}> Progress stats</Text>
      <View style={settingStyles.statsContainer}>
        <LinearGradient
          colors={colors.gradients.background}
          style={[
            settingStyles.statCard,
            {
              borderLeftColor: colors.primary,
            },
          ]}
        >
          <View style={settingStyles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={settingStyles.statIcon}
            >
              <FontAwesome name="list" size={20} color="#fff" />
            </LinearGradient>
          </View>

          <View>
            <Text style={settingStyles.statNumber}>{totalCount}</Text>
            <Text style={settingStyles.statLabel}>Total Todos</Text>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={colors.gradients.background}
          style={[settingStyles.statCard, { borderLeftColor: colors.success }]}
        >
          <View style={settingStyles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.success}
              style={settingStyles.statIcon}
            >
              <FontAwesome name="check-circle" size={20} color="#fff" />
            </LinearGradient>
          </View>

          <View>
            <Text style={settingStyles.statNumber}>{completedTodos}</Text>
            <Text style={settingStyles.statLabel}>Completed</Text>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={colors.gradients.background}
          style={[settingStyles.statCard, { borderLeftColor: colors.warning }]}
        >
          <View style={settingStyles.statIconContainer}>
            <LinearGradient
              colors={colors.gradients.warning}
              style={settingStyles.statIcon}
            >
              <FontAwesome name="close" size={20} color="#fff" />
            </LinearGradient>
          </View>

          <View>
            <Text style={settingStyles.statNumber}>{activeTodos}</Text>
            <Text style={settingStyles.statLabel}>Active</Text>
          </View>
        </LinearGradient>
      </View>
    </LinearGradient>
  );
};

export default ProgressStats;
