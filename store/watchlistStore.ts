import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface WatchlistState {
  watchlist: number[];
  addToWatchlist: (movieId: number) => void;
  removeFromWatchlist: (movieId: number) => void;
  isOnWatchlist: (movieId: number) => boolean;
}

export const useWatchlistStore = create(
  persist<WatchlistState>(
    (set, get) => ({
      watchlist: [],

      addToWatchlist: (movieId) => {
        if (!get().isOnWatchlist(movieId)) {
          set((state) => ({
            watchlist: [...state.watchlist, movieId],
          }));
        }
      },
      removeFromWatchlist: (movieId) => {
        set((state) => ({
          watchlist: state.watchlist.filter((watchId) => watchId !== movieId),
        }));
      },
      isOnWatchlist: (movieId) =>
        get().watchlist.some((watchId) => watchId === movieId),
    }),
    {
      name: "watchlist-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
