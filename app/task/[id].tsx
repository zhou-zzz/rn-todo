import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTasks } from "@/features/task/context/TasksContext";

export default function TaskDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTaskById } = useTasks();
  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Task not found</Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back to List</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <Text style={styles.value}>{task.title}</Text>

        <Text style={styles.label}>Status</Text>
        <Text style={[styles.value, task.status ? styles.done : styles.notDone]}>
          {task.status ? "Done" : "Not Done"}
        </Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{task.description || "No description"}</Text>
      </View>

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back to List</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f8",
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e8e8e8",
    padding: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 10,
    marginBottom: 4,
    fontWeight: "600",
  },
  value: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "500",
  },
  done: {
    color: "#0b6e4f",
  },
  notDone: {
    color: "#9f1239",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  backButton: {
    backgroundColor: "#2563eb",
    borderRadius: 8,
    alignItems: "center",
    paddingVertical: 12,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
