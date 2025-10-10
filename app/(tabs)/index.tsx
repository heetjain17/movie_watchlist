import { Movie } from "@/api/tmbdTypes";
import MovieCard from "@/components/MovieCard";
import { useOnline } from "@/hooks/useOnline";
import { useTheme } from "@/hooks/useTheme";
import { useTrendingData } from "@/hooks/useTmbd";
import React, { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";

const Index = () => {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useTrendingData();

  const { theme } = useTheme();
  const isOnline = useOnline();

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

  const movies = data?.pages.flatMap((page) => page.results) ?? [];

  const renderMovieCard = useCallback(
    ({ item }: { item: Movie }) => <MovieCard movie={item} />,
    []
  );

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);
  return (
    <View className="flex-1 bg-card-light dark:bg-card-dark ">
      <FlatList
        data={movies}
        renderItem={renderMovieCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        onEndReachedThreshold={0.8}
        onEndReached={loadMore}
        ListFooterComponent={() => {
          if (!hasNextPage) {
            return (
              <Text className="my-8 text-center font-bold text-card-foreground-light dark:text-foreground-dark">
                You've seen it all!
              </Text>
            );
          }
          if (isFetchingNextPage) {
            return <ActivityIndicator className="my-8" size="large" />;
          }
          return null;
        }}
        ListEmptyComponent={() => (
          <View className="flex-1 items-center justify-center">
            <Text className="text-lg text-foreground-light data:text-foreground-dark">
              No trending movies found.
            </Text>
          </View>
        )}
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

export default Index;
