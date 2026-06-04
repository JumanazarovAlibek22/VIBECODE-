import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
  completedLessons: number[];
  theme: 'dark' | 'light';
  currentLessonId: number;
  toggleLessonCompleted: (id: number) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setCurrentLessonId: (id: number) => void;
  resetProgress: () => void;
}

export const useStore = create<ProgressState>()(
  persist(
    (set) => ({
      completedLessons: [],
      theme: 'dark',
      currentLessonId: 1,
      toggleLessonCompleted: (id) => set((state) => ({
        completedLessons: state.completedLessons.includes(id)
          ? state.completedLessons.filter((lId) => lId !== id)
          : [...state.completedLessons, id]
      })),
      setTheme: (theme) => set({ theme }),
      setCurrentLessonId: (currentLessonId) => set({ currentLessonId }),
      resetProgress: () => set({ completedLessons: [] }),
    }),
    {
      name: 'vibecode-academy-progress',
    }
  )
);
