import { Task } from "@/features/task/types/task";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Alert } from "react-native";

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string, description: string) => boolean;
  toggleTaskStatus: (id: string) => void;
  deleteTask: (id: string) => void;
  getTaskById: (id: string) => Task | undefined;
};

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Learn React Native",
      description: "Read Expo and React Native basics.",
      status: false,
    },
    {
      id: "2",
      title: "Build Todo App",
      description: "Implement task list and detail pages.",
      status: true,
    },
  ]);

  const addTask = (title: string, description: string) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      Alert.alert("Notice", "Task title is required.");
      return false;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: trimmedTitle,
      description: description.trim(),
      status: false,
    };

    setTasks((prev) => [newTask, ...prev]);

    return true;
  };

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: !task.status } : task,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const getTaskById = (id: string) => tasks.find((task) => task.id === id);

  const value = {
    tasks,
    addTask,
    toggleTaskStatus,
    deleteTask,
    getTaskById,
  };

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks must be used within a TasksProvider");
  }
  return context;
}
