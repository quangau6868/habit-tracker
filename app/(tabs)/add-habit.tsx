import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Button, SegmentedButtons, Text, TextInput } from "react-native-paper";

const FREQUENCIES = ["daily", "weekly", "monthly"] as const;

export default function AddHabitScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState<typeof FREQUENCIES[number]>("daily");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = () => {
    if (!title || !description) {
      setError("Please fill in fields");
      return;
    }
    // mock: just go back to list — in real app you'd persist
    router.back();
  };

  return (
    <View style={styles.container}>
      <TextInput label="Title" mode="outlined" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput label="Description" mode="outlined" value={description} onChangeText={setDescription} style={styles.input} />
      <View style={{ marginBottom: 16 }}>
        <SegmentedButtons
          value={frequency}
          onValueChange={(v) => setFrequency(v as typeof FREQUENCIES[number])}
          buttons={FREQUENCIES.map((f) => ({ value: f, label: f.charAt(0).toUpperCase() + f.slice(1) }))}
        />
      </View>
      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}
      <Button mode="contained" onPress={handleSubmit} disabled={!title || !description}>
        Add Habit
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5", justifyContent: "center" },
  input: { marginBottom: 12 }
});
