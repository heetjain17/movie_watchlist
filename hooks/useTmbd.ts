import { useOnline } from "@/hooks/useOnline";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  fetchMoviesByIds,
  getMovieDetails,
  getTrendingMovies,
  searchMovies,
} from "../api/tmbdApi";

export const useTrendingData = () => {
  const isOnline = useOnline();

  return useInfiniteQuery({
    queryKey: ["trendingMovies"],
    queryFn: ({ pageParam }) => getTrendingMovies("week", pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) return lastPage.page + 1;
      else return undefined;
    },
    enabled: !!isOnline,
  });
};

export const useSearchMovies = (query: string) => {
  const isOnline = useOnline();

  return useInfiniteQuery({
    queryKey: [query, "search"],
    queryFn: ({ pageParam }) => searchMovies(query, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastpage) => {
      if (lastpage.page < lastpage.total_pages) return lastpage.page + 1;
      else return undefined;
    },
    enabled: query.length > 0 && !!isOnline,
  });
};

export const useMovieDetails = (movieId: number) => {
  const isOnline = useOnline();

  return useQuery({
    queryKey: [movieId, "movieDetails"],
    queryFn: () => getMovieDetails(movieId),
    enabled: !!movieId && !!isOnline,
  });
};

export const useGetWatchlistMovies = (movieIds: number[]) => {
  const isOnline = useOnline();

  return useQuery({
    queryKey: [movieIds, "watchlistMovies"],
    queryFn: () => fetchMoviesByIds(movieIds),
    enabled: movieIds.length > 0 && !!isOnline,
  });
};

export const useDebounce = (value: string, delay: number = 500) => {
  const [debouncedValue, setDebouncedValue] = useState<string>("");

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timeoutId);
  }, [value, delay]);

  return debouncedValue;
};
