# React Native Assignment - Simple Task App

A simple Todo app built with React Native + Expo (Expo Router), including task list and task detail screens.

## Features

- View task list with title and status (`Done` / `Not Done`)
- Add new task
- Toggle task status
- Delete task
- Tap a task to view detail
- Detail page shows title, status, and description

## Tech Stack

- React Native
- Expo
- Expo Router (stack navigation)
- TypeScript

## Run the Project

1. Install dependencies:

```bash
npm install
```

2. Start Expo:

```bash
npm run start
```

3. Run on device/emulator:

- Press `i` for iOS simulator
- Press `a` for Android emulator
- Or scan QR code with Expo Go

## Project Structure

```text
app/
  _layout.tsx          # Stack configuration and provider wrapper
  index.tsx            # Task list screen
  task/[id].tsx        # Task detail screen
features/
  task/
    components/
      TaskItem.tsx     # Reusable task item component
    context/
      TasksContext.tsx # In-memory task state and actions
    types/
      task.ts          # Task type definition
```

## Data Handling

- Tasks are stored in memory using `useState` (no backend).
- Task fields:
  - `id`
  - `title`
  - `description`
  - `status`
