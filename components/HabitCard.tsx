import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Surface, Text } from "react-native-paper";
import colors from "../constants/colors";
import { Habit } from "../constants/habitsData";

export default function HabitCard({ habit, completed }: { habit: Habit; completed?: boolean }) {
  return (
    <Surface style={[styles.card, completed && styles.cardCompleted]} elevation={2}>
      <View style={styles.content}>
        <Text style={styles.title}>{habit.title}</Text>
        <Text style={styles.desc}>{habit.description}</Text>

        <View style={styles.row}>
          <View style={styles.streak}>
            <MaterialCommunityIcons name="fire" size={16} color="#ff9800" />
            <Text style={styles.streakText}> {habit.streak_count} day streak</Text>
          </View>
          <Text style={styles.freqText}>
            {habit.frequency.charAt(0).toUpperCase() + habit.frequency.slice(1)}
          </Text>
        </View>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  cardCompleted: { opacity: 0.6 },
  content: { padding: 16 },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  desc: { color: "#666", marginBottom: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  streak: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff3e0", padding: 6, borderRadius: 8 },
  streakText: { marginLeft: 6, color: "#ff9800", fontWeight: "700" },
  freqText: { color: colors.primary, fontWeight: "700" }
});
