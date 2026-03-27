import { Task } from "@/features/task/types/task";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TaskItemProps = {
  task: Task;
  onPress: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
};

export function TaskItem({
  task,
  onPress,
  onToggleStatus,
  onDelete,
}: TaskItemProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Pressable onPress={onPress} style={styles.titlePressArea}>
          <Text style={[styles.title, task.status && styles.titleDone]}>
            {task.title}
          </Text>
        </Pressable>
        <Text
          style={[styles.status, task.status ? styles.done : styles.notDone]}
        >
          {task.status ? "Done" : "Not Done"}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={[styles.button, styles.toggleButton]}
          onPress={onToggleStatus}
        >
          <Text style={styles.buttonText}>
            {task.status ? "Mark Not Done" : "Mark Done"}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.button, styles.deleteButton]}
          onPress={onDelete}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e8e8e8",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },
  titleDone: {
    textDecorationLine: "line-through",
    color: "#6b7280",
  },
  titlePressArea: {
    flex: 1,
  },
  status: {
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  done: {
    color: "#0b6e4f",
    backgroundColor: "#dff6ec",
  },
  notDone: {
    color: "#9f1239",
    backgroundColor: "#ffe4e6",
  },
  actions: {
    marginTop: 12,
    flexDirection: "row",
    gap: 8,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  toggleButton: {
    backgroundColor: "#2563eb",
  },
  deleteButton: {
    backgroundColor: "#dc2626",
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
