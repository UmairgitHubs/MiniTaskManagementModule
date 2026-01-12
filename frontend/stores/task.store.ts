import { defineStore } from 'pinia'

export interface Task {
  id: number
  title: string
  completed: boolean
}

interface CreateTaskRequest {
  title: string
}

interface CreateTaskResponse {
  id: number
  title: string
  completed: boolean
}

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([])
  const filter = ref<'all' | 'completed' | 'pending'>('all')

  const filteredTasks = computed(() => {
    if (filter.value === 'completed') {
      return tasks.value.filter(task => task.completed)
    }
    if (filter.value === 'pending') {
      return tasks.value.filter(task => !task.completed)
    }
    return tasks.value
  })

  const fetchTasks = async (): Promise<void> => {
    const { apiCall } = useApi()
    
    try {
      const response = await apiCall<Task[]>('/tasks', {
        method: 'GET',
      })
      
      tasks.value = response
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('Failed to fetch tasks')
    }
  }

  const addTask = async (title: string): Promise<void> => {
    const { apiCall } = useApi()
    
    try {
      const response = await apiCall<CreateTaskResponse>('/tasks', {
        method: 'POST',
        body: JSON.stringify({ title } as CreateTaskRequest),
      })
      
      tasks.value.push(response)
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('Failed to create task')
    }
  }

  const toggleTask = async (id: number): Promise<void> => {
    const { apiCall } = useApi()
    const task = tasks.value.find(t => t.id === id)
    
    if (!task) {
      throw new Error('Task not found')
    }

    try {
      const response = await apiCall<Task>(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ completed: !task.completed }),
      })
      
      const index = tasks.value.findIndex(t => t.id === id)
      if (index !== -1) {
        tasks.value[index] = response
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('Failed to toggle task')
    }
  }

  const deleteTask = async (id: number): Promise<void> => {
    const { apiCall } = useApi()
    
    try {
      await apiCall(`/tasks/${id}`, {
        method: 'DELETE',
      })
      
      tasks.value = tasks.value.filter(t => t.id !== id)
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('Failed to delete task')
    }
  }

  const setFilter = (newFilter: 'all' | 'completed' | 'pending'): void => {
    filter.value = newFilter
  }

  return {
    tasks,
    filter,
    filteredTasks,
    fetchTasks,
    addTask,
    toggleTask,
    deleteTask,
    setFilter,
  }
})

