import { create } from 'zustand';

const useFocusStore = create((set) => ({
  sessions: [],
  todayStats: null,
  isLoading: false,
  timerActive: false,
  timeRemaining: 1500, // 25 minutes in seconds
  sessionsCompletedToday: 0,

  setSessions: (sessions) => set({ sessions }),
  setTodayStats: (stats) => set({ todayStats: stats }),
  addSession: (session) => set((state) => ({
    sessions: [session, ...state.sessions],
    sessionsCompletedToday: state.sessionsCompletedToday + 1,
  })),

  setTimerActive: (isActive) => set({ timerActive: isActive }),
  setTimeRemaining: (time) => set({ timeRemaining: time }),
  resetTimer: () => set({ timeRemaining: 1500, timerActive: false }),

  setLoading: (isLoading) => set({ isLoading }),
}));

export default useFocusStore;
