import { Stack } from "expo-router";
import { TasksProvider } from "@/features/task/context/TasksContext";

export default function RootLayout() {
  return (
    <TasksProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Task List" }} />
        <Stack.Screen name="task/[id]" options={{ title: "Task Detail" }} />
      </Stack>
    </TasksProvider>
  );
}
