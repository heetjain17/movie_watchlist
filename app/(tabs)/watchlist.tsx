import { Movie } from "@/api/tmbdTypes";
import MovieCard from "@/components/MovieCard";
import { useOnline } from "@/hooks/useOnline";
import { useTheme } from "@/hooks/useTheme";
import { useGetWatchlistMovies } from "@/hooks/useTmbd";
import { useWatchlistStore } from "@/store/watchlistStore";
import React, { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";

const watchlist = () => {
  const { watchlist } = useWatchlistStore();
  const { theme } = useTheme();
  const {
    data: movies,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useGetWatchlistMovies(watchlist);
  const isOnline = useOnline();

  type MovieOrPlaceholder = Movie | { id: number; placeholder: boolean };
  let data: MovieOrPlaceholder[] = movies ? [...movies] : [];

  if (movies && movies.length % 2 !== 0) {
    data = [...movies, { id: -1, placeholder: true }];
  }

  const renderMovieCard = useCallback(
    ({ item }: { item: MovieOrPlaceholder }) => {
      // placeholder empty area
      if ("placeholder" in item && item.placeholder) {
        return <View className="flex-1 m-2" />;
      }

      // movie card
      return <MovieCard movie={item as Movie} />;
    },
    []
  );

  if (watchlist.length === 0) {
    return (
      <View className="flex-1 bg-card-light dark:bg-card-dark justify-center items-center">
        <Text className="text-foreground-light text-center dark:text-foreground-dark text-2xl font-bold">
          Your watchlist is empty. Add some movies to see them here!
        </Text>
      </View>
    );
  }

  if (isOnline === false) {
    return (
      <View className="flex-1 bg-card-light dark:bg-card-dark justify-center items-center">
        <Text className="text-foreground-light dark:text-foreground-dark text-2xl font-bold">
          You are currently offline.
        </Text>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View className="flex-1 bg-card-light dark:bg-card-dark justify-center items-center">
        <ActivityIndicator className="my-8" size={70} />
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 bg-card-light dark:bg-card-dark justify-center items-center">
        <Text className="text-foreground-light dark:text-foreground-dark text-2xl font-bold">
          Failed to load movies.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-card-light dark:bg-card-dark ">
      <FlatList
        data={data}
        renderItem={renderMovieCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={theme === "dark" ? "white" : "black"}
          />
        }
      />
    </View>
  );
};

export default watchlist;
