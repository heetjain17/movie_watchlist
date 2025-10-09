import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getMovieDetails, getTrendingMovies } from "./tmbdApi";

export const useTrendingData = () => {
  return useInfiniteQuery({
    queryKey: ["trendingMovies"],
    queryFn: ({ pageParam }) => getTrendingMovies("week", pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      } else return undefined;
    },
  });
};

export const useMovieDetails = (movieId: number) => {
  return useQuery({
    queryKey: [movieId, "movieDetails"],
    queryFn: () => getMovieDetails(movieId),
    enabled: true,
  });
};
