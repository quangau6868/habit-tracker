import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { generateMockHabits, Habit } from "../../constants/habitsData";

export default function Streaks() {
  const [habits, setHabits] = useState<Habit[]>([]);

  useEffect(() => {
    const list = generateMockHabits(6);
    setHabits(list);
  }, []);

  // Top 3 theo streak cao nhất
  const top3 = [...habits]
    .sort((a, b) => b.streak_count - a.streak_count)
    .slice(0, 3);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Tiêu đề */}
          <Text variant="headlineSmall" style={styles.title}>
            Habit Streaks
          </Text>

          {/* Top Streaks */}
          <Card style={styles.topCard}>
            <Text variant="titleMedium" style={{ marginBottom: 10 }}>
              🏅 Top Streaks
            </Text>
            {top3.map((h, i) => (
              <View key={h.id} style={styles.topItem}>
                <Text style={styles.rank}>{i + 1}</Text>
                <Text style={styles.topTitle}>{h.title}</Text>
                <Text style={styles.topCount}>{h.streak_count}</Text>
              </View>
            ))}
          </Card>

          {/* Danh sách chi tiết */}
          {habits.map((h) => (
            <Card key={h.id} style={styles.card}>
              <Text variant="titleMedium" style={styles.habitTitle}>
                {h.title}
              </Text>
              <Text style={styles.habitDesc}>{h.description}</Text>

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <MaterialCommunityIcons
                    name="fire"
                    color="#f97316"
                    size={20}
                  />
                  <Text style={styles.statText}>
                    Current: {h.streak_count}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <MaterialCommunityIcons
                    name="trophy"
                    color="#facc15"
                    size={20}
                  />
                  <Text style={styles.statText}>
                    Best: {h.streak_count + Math.floor(Math.random() * 3)}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <MaterialCommunityIcons
                    name="check-circle"
                    color="#22c55e"
                    size={20}
                  />
                  <Text style={styles.statText}>
                    Total: {h.streak_count + 1}
                  </Text>
                </View>
              </View>
            </Card>
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  title: {
    textAlign: "center",
    marginBottom: 16,
    fontWeight: "600",
  },
  topCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  topItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  rank: {
    width: 24,
    fontWeight: "bold",
    color: "#6b7280",
  },
  topTitle: {
    flex: 1,
    color: "#111827",
  },
  topCount: {
    color: "#6b7280",
  },
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    backgroundColor: "#fff",
    elevation: 2,
  },
  habitTitle: {
    fontWeight: "600",
    marginBottom: 4,
  },
  habitDesc: {
    color: "#6b7280",
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statText: {
    fontSize: 13,
  },
});
