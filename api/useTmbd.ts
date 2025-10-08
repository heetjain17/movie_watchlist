import { useInfiniteQuery } from "@tanstack/react-query";
import { getTrendingMoives } from "./tmbd";

export const useTrendingData = () => {
  return useInfiniteQuery({
    queryKey: ["trendingMovies"],
    queryFn: ({ pageParam }) => getTrendingMoives("week", pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      } else return undefined;
    },
  });
};
