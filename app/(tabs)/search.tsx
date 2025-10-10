import { Movie } from "@/api/tmbdTypes";
import MovieCard from "@/components/MovieCard";
import { useDebounce, useSearchMovies } from "@/hooks/useTmbd";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const search = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const debouncedSearchTerm = useDebounce(searchQuery, 500);

  const {
    data,
    isLoading,
    isError,
    isSuccess,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useSearchMovies(debouncedSearchTerm);

  const movies = data?.pages.flatMap((page) => page.results) ?? [];

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderMovieCard = useCallback(
    ({ item }: { item: Movie }) => <MovieCard movie={item} />,
    []
  );

  const renderContent = () => {
    if (isLoading) return <ActivityIndicator className="mt-16" size={70} />;

    if (isError) {
      return (
        <Text className="mt-16 text-center text-lg text-foreground-light dark:text-foreground-dark">
          Error fetching movies. Please try again.
        </Text>
      );
    }

    return (
      <FlatList
        data={movies}
        renderItem={renderMovieCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        onEndReachedThreshold={0.8}
        onEndReached={loadMore}
        ListFooterComponent={() => {
          if (isFetchingNextPage) {
            return <ActivityIndicator className="my-8" size="large" />;
          }

          if (isSuccess && !hasNextPage) {
            return (
              <Text className="my-8 text-center font-bold text-card-foreground-light dark:text-foreground-dark">
                You've seen it all!
              </Text>
            );
          }

          return null;
        }}
        ListEmptyComponent={() => {
          if (debouncedSearchTerm === "") {
            return (
              <Text className=" text-center mt-20 text-lg text-foreground-light dark:text-foreground-dark">
                Start typing to search for a movie or TV show.
              </Text>
            );
          }
          return (
            <Text className="mt-25 text-center text-lg text-foreground-light dark:text-foreground-dark">
              No results found for "{debouncedSearchTerm}"
            </Text>
          );
        }}
      />
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-card-light dark:bg-card-dark">
      <View className="p-4">
        {/* Input Bar */}
        <TextInput
          className="rounded-lg border border-foreground-light dark:border-foreground-dark bg-card p-4 text-lg text-foreground-light dark:text-foreground-dark"
          placeholder="Search for a movie..."
          placeholderTextColor="#9ca3af"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {renderContent()}
    </SafeAreaView>
  );
};

export default search;
