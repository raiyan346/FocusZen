import { create } from 'zustand';

const useTaskStore = create((set) => ({
  tasks: [],
  todaysTasks: [],
  isLoading: false,
  progress: 0,

  setTasks: (tasks) => set({ tasks }),
  setTodaysTasks: (tasks) => {
    const completed = tasks.filter((t) => t.completed).length;
    const total = tasks.length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    set({
      todaysTasks: tasks,
      progress,
    });
  },

  addTask: (task) => set((state) => ({
    tasks: [task, ...state.tasks],
    todaysTasks: [task, ...state.todaysTasks],
  })),

  updateTask: (taskId, updates) => set((state) => ({
    tasks: state.tasks.map((t) => (t._id === taskId ? { ...t, ...updates } : t)),
    todaysTasks: state.todaysTasks.map((t) =>
      t._id === taskId ? { ...t, ...updates } : t
    ),
  })),

  deleteTask: (taskId) => set((state) => ({
    tasks: state.tasks.filter((t) => t._id !== taskId),
    todaysTasks: state.todaysTasks.filter((t) => t._id !== taskId),
  })),

  setLoading: (isLoading) => set({ isLoading }),
}));

export default useTaskStore;
