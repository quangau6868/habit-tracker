import React from "react";
import { StyleSheet, View } from "react-native";
import { Surface, Text } from "react-native-paper";

export default function StreakCard({ title, current, best }: { title: string; current: number; best: number }) {
  return (
    <Surface style={styles.card} elevation={2}>
      <View style={{ padding: 12 }}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.row}>
          <Text>Current: {current}</Text>
          <Text>Best: {best}</Text>
        </View>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  title: { fontWeight: "700", marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between" }
});
