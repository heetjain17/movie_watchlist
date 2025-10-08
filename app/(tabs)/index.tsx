import { useTrendingData } from "@/api/useTmbd";
import MovieCard from "@/components/MovieCard";
import React from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

const Index = () => {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useTrendingData();

  if (isLoading) {
    return (
      <View className="flex-1 bg-card-light dark:bg-card-dark justify-center items-center">
        <ActivityIndicator className="my-8" size={"large"} />
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 bg-card-light dark:bg-card-dark justify-center items-center">
        <Text className="text-foreground-light dark:text-foreground-dark text-2xl font-bold">
          Failed to load movies.
        </Text>
        <Text className="text-foreground-light dark:text-foreground-dark text-2xl font-bold">
          Please try again
        </Text>
      </View>
    );
  }

  const movies = data?.pages.flatMap((page) => page.results) ?? [];
  return (
    <View className="flex-1 bg-card-light dark:bg-card-dark ">
      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard movie={item} />}
        keyExtractor={(item) => item.id.toString()}
        className=""
        onEndReached={() => {
          if (hasNextPage) fetchNextPage();
        }}
        ListFooterComponent={() => {
          if (isFetchingNextPage)
            return <ActivityIndicator className="my-8" size={"large"} />;

          if (!isFetchingNextPage && !hasNextPage)
            return (
              <Text className="my-8 text-center font-bold text-foreground-light dark:text-foreground-dark">
                You've seen it all!
              </Text>
            );

          return null;
        }}
        numColumns={2}
        onEndReachedThreshold={1}
      />
    </View>
  );
};

export default Index;
