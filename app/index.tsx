import Header from "@/components/Header";
import TodoInput from "@/components/TodoInput";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const About = () => {
  return (
    <>
      <Header />
      <TodoInput />
      <View style={styles.container}>
        <Text style={styles.content}>This is the Index Screen</Text>

        <Link href={"/about"}>Go to About Page</Link>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  content: {
    color: "red",
    fontSize: 24,
    fontWeight: "bold",
  },
});

export default About;
