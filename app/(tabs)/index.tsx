import { createHomeStyles } from "@/assets/styles/homes.styles";
import EmptyState from "@/components/EmptyState";
import Header from "@/components/Header";
import LoadingSpinner from "@/components/LoadingSpinner";
import TodoInput from "@/components/TodoInput";
import useTheme from "@/hooks/useTheme";
import { Todo, useTodos } from "@/hooks/useTodos";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Alert,
  FlatList,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { toggleDarkMode, colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const { todos, loading, toggleTodo, deleteTodo, editTodo } = useTodos();
  const [editText, setEditText] = useState<string>("");
  const [editingId, setEditingId] = useState<string>("");

  if (loading) {
    return <LoadingSpinner />;
  }

  const handleDeleteTodo = (id: string) => {
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteTodo(id);
        },
      },
    ]);
  };

  const handleEditTodo = (todo: Todo) => {
    setEditText(todo.title);
    setEditingId(todo._id || "");
  };

  const handleSaveTodo = () => {
    if (editingId != "") {
      editTodo(editingId || "", editText);
      setEditingId("");
    }
  };

  const handleCancelTodo = () => {
    setEditText("");
    setEditingId("");
  };

  const RenderTodoItem = ({ item }: { item: Todo }) => {
    const isEditing = editingId === item._id;
    return (
      <View style={homeStyles.todoItemWrapper}>
        <LinearGradient
          colors={colors.gradients.surface}
          style={homeStyles.todoItem}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableOpacity
            style={homeStyles.checkbox}
            activeOpacity={0.7}
            onPress={() => {
              toggleTodo(item?._id || "", item?.completed);
            }}
          >
            <LinearGradient
              colors={
                item.completed
                  ? colors.gradients.success
                  : colors.gradients.muted
              }
              style={[
                homeStyles.checkboxInner,
                {
                  borderColor: item.completed ? "transperant" : colors.border,
                },
              ]}
            >
              {item.completed && (
                <FontAwesome size={18} name="check" color="#fff" />
              )}
            </LinearGradient>
          </TouchableOpacity>

          {isEditing ? (
            <View style={homeStyles.editContainer}>
              <TextInput
                style={homeStyles.editInput}
                placeholder="Edit todo"
                value={editText}
                onChangeText={setEditText}
                autoFocus
                multiline
              />
              <View style={homeStyles.editButtons}>
                <TouchableOpacity onPress={handleSaveTodo} activeOpacity={0.8}>
                  <LinearGradient
                    colors={colors.gradients.success}
                    style={homeStyles.editButton}
                  >
                    <FontAwesome size={16} name="check" color="#fff" />
                    <Text style={homeStyles.editButtonText}>Save</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleCancelTodo}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={colors.gradients.muted}
                    style={homeStyles.editButton}
                  >
                    <FontAwesome size={16} name="close" color="#fff" />
                    <Text style={homeStyles.editButtonText}>Cancel</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
              {/* <TouchableOpacity
                onPress={handleCancelTodo}
                activeOpacity={0.8}
                style={homeStyles.editCancelButton}
              >
                <Text style={homeStyles.editCancelText}>Cancel</Text>
              </TouchableOpacity> */}
            </View>
          ) : (
            <View style={homeStyles.todoTextContainer}>
              <Text
                style={[
                  homeStyles.todoText,
                  item?.completed && {
                    textDecorationLine: "line-through",
                    color: colors.textMuted,
                    opacity: 0.6,
                  },
                ]}
              >
                {item.title}
              </Text>

              <View style={homeStyles.todoActions}>
                <TouchableOpacity
                  onPress={() => {
                    handleEditTodo(item);
                  }}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={colors.gradients.warning}
                    style={homeStyles.actionButton}
                  >
                    <FontAwesome name="pencil" size={14} color="#fff" />
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    handleDeleteTodo(item._id || "");
                  }}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={colors.gradients.danger}
                    style={homeStyles.actionButton}
                  >
                    <FontAwesome name="trash" size={14} color="#fff" />
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </LinearGradient>
      </View>
    );
  };

  return (
    <LinearGradient
      // Background Linear Gradient
      colors={colors.gradients.background}
      style={homeStyles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyles.safeArea}>
        <Header />
        <TodoInput />

        <FlatList
          data={todos}
          renderItem={RenderTodoItem}
          keyExtractor={(item, index) => item._id ?? index.toString()}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          extraData={todos}
          ListEmptyComponent={<EmptyState />}
          showsVerticalScrollIndicator={false}
        />

        {/* <TouchableOpacity onPress={toggleDarkMode}>
          <Text>Toggle Dark and Light Mode</Text>
        </TouchableOpacity> */}
      </SafeAreaView>
    </LinearGradient>
  );
}

// const createStyles = (colors: ColorScheme) => {
//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       justifyContent: "center",
//       alignItems: "center",
//       backgroundColor: colors.gradients.background[0],
//     },
//     content: {
//       color: colors.text,
//     },
//   });
//   return styles;
// };
