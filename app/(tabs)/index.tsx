import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import HabitCard from "../../components/HabitCard";
import { generateMockHabits, Habit } from "../../constants/habitsData";
import { useAuth } from "../../lib/auth-context";

export default function Index() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const { user, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setHabits(generateMockHabits(5));
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View >
          <View style={styles.header}>
            <Text variant="headlineSmall">Today's Habits</Text>
            <Button mode="text" onPress={async () => { await signOut(); router.replace("/auth"); }}>
              Sign Out
            </Button>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {habits.map((h) => (
              <HabitCard key={h.id} habit={h} />
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }
});
