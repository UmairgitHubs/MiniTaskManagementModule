<template>
  <div class="tasks-container">
    <div class="header">
      <h1>Task Management</h1>
      <button @click="handleLogout" class="logout-btn">Logout</button>
    </div>

    <div class="task-form">
      <input
        v-model="newTaskTitle"
        type="text"
        placeholder="Enter new task title"
        @keyup.enter="handleAddTask"
      />
      <button @click="handleAddTask" :disabled="!newTaskTitle.trim() || loading">
        Add Task
      </button>
    </div>

    <div class="filters">
      <button
        :class="{ active: taskStore.filter === 'all' }"
        @click="taskStore.setFilter('all')"
      >
        All
      </button>
      <button
        :class="{ active: taskStore.filter === 'pending' }"
        @click="taskStore.setFilter('pending')"
      >
        Pending
      </button>
      <button
        :class="{ active: taskStore.filter === 'completed' }"
        @click="taskStore.setFilter('completed')"
      >
        Completed
      </button>
    </div>

    <div v-if="error" class="error-message">
      {{ error }}
    </div>

    <div v-if="loading && taskStore.tasks.length === 0" class="loading">
      Loading tasks...
    </div>

    <ul v-else class="task-list">
      <li v-for="task in taskStore.filteredTasks" :key="task.id" class="task-item">
        <input
          type="checkbox"
          :checked="task.completed"
          @change="handleToggleTask(task.id)"
        />
        <span :class="{ completed: task.completed }">{{ task.title }}</span>
        <button @click="handleDeleteTask(task.id)" class="delete-btn">Delete</button>
      </li>
      <li v-if="taskStore.filteredTasks.length === 0" class="no-tasks">
        No tasks found
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const taskStore = useTaskStore()
const authStore = useAuthStore()
const router = useRouter()

const newTaskTitle = ref('')
const loading = ref(false)
const error = ref('')

// Fetch tasks on mount
onMounted(async () => {
  await loadTasks()
})

// Watch for authentication changes
watch(() => authStore.isAuthenticated, (isAuth) => {
  if (!isAuth) {
    router.push('/login')
  }
})

const loadTasks = async (): Promise<void> => {
  loading.value = true
  error.value = ''
  try {
    await taskStore.fetchTasks()
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message
    } else {
      error.value = 'Failed to load tasks'
    }
  } finally {
    loading.value = false
  }
}

const handleAddTask = async (): Promise<void> => {
  if (!newTaskTitle.value.trim()) return

  const title = newTaskTitle.value.trim()
  newTaskTitle.value = ''
  error.value = ''
  loading.value = true

  try {
    await taskStore.addTask(title)
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message
    } else {
      error.value = 'Failed to create task'
    }
  } finally {
    loading.value = false
  }
}

const handleToggleTask = async (id: number): Promise<void> => {
  error.value = ''
  try {
    await taskStore.toggleTask(id)
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message
    } else {
      error.value = 'Failed to toggle task'
    }
  }
}

const handleDeleteTask = async (id: number): Promise<void> => {
  error.value = ''
  try {
    await taskStore.deleteTask(id)
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message
    } else {
      error.value = 'Failed to delete task'
    }
  }
}

const handleLogout = (): void => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.tasks-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

h1 {
  margin: 0;
}

.logout-btn {
  padding: 8px 16px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.logout-btn:hover {
  background-color: #c82333;
}

.task-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.task-form input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.task-form button {
  padding: 8px 16px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.task-form button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.task-form button:hover:not(:disabled) {
  background-color: #218838;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.filters button {
  padding: 8px 16px;
  background-color: #f8f9fa;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.filters button.active {
  background-color: #007bff;
  color: white;
}

.filters button:hover {
  background-color: #e9ecef;
}

.filters button.active:hover {
  background-color: #0056b3;
}

.task-list {
  list-style: none;
  padding: 0;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 10px;
}

.task-item span {
  flex: 1;
}

.task-item span.completed {
  text-decoration: line-through;
  color: #6c757d;
}

.delete-btn {
  padding: 6px 12px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #c82333;
}

.no-tasks {
  text-align: center;
  padding: 20px;
  color: #6c757d;
}

.error-message {
  color: red;
  margin-bottom: 10px;
  padding: 8px;
  background-color: #ffe6e6;
  border-radius: 4px;
}

.loading {
  text-align: center;
  padding: 20px;
  color: #6c757d;
}
</style>

