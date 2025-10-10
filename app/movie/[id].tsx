import { Colors } from "@/constants/Colors";
import { useTheme } from "@/hooks/useTheme";
import { useMovieDetails } from "@/hooks/useTmbd";
import { useWatchlistStore } from "@/store/watchlistStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Stack, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MovieDetailScreen = () => {
  const { id } = useLocalSearchParams();
  const movieId = Number(id);
  const { data: movie, isLoading, isError } = useMovieDetails(movieId);
  const { theme } = useTheme();
  const { watchlist, addToWatchlist, removeFromWatchlist, isOnWatchlist } =
    useWatchlistStore();

  let isMovieOnWatchlist = useWatchlistStore((state) =>
    state.isOnWatchlist(movieId)
  );
  const themeColors = Colors[theme];
  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isError || !movie) {
    return (
      <View className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark p-4">
        <Text className="text-center text-lg font-bold text-foreground-light dark:text-foreground-dark">
          Failed to load movie details.
        </Text>
      </View>
    );
  }

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
  const runtime = movie.runtime ? `${movie.runtime} min` : "N/A";

  const handleWatchlistToggle = () => {
    isMovieOnWatchlist ? removeFromWatchlist(movieId) : addToWatchlist(movieId);
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <Stack.Screen
        options={{
          headerTitle: "",
          headerTintColor: themeColors.foreground,
        }}
      />

      <ScrollView contentContainerClassName="pb-12">
        {/* Backdrop Image */}
        <View className="w-full">
          {movie.backdrop_path && (
            <Image
              className="h-96 w-full"
              source={{
                uri: `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`,
              }}
              resizeMode="cover"
            />
          )}
          {/* Gradient overlay */}
          <View className="absolute bottom-0 h-48 w-full bg-gradient-to-t from-background-light via-background-light/80 to-transparent dark:from-background-dark dark:via-background-dark/80" />
        </View>

        {/* Main Content */}
        <View className="-mt-32 p-4">
          <View className="flex-row items-end">
            {/* Poster Image */}
            {movie.poster_path && (
              <Image
                className="h-48 w-32 rounded-lg border-2 border-border-light dark:border-border-dark"
                source={{
                  uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                }}
                resizeMode="cover"
              />
            )}

            {/* Title */}
            <Text className="ml-4 flex-1 text-3xl font-bold text-foreground-light dark:text-foreground-dark">
              {movie.title}
            </Text>
          </View>
          <View className="flex gap-2">
            {/* Metadata Row */}
            <View className="my-4 flex-row items-center gap-4 space-x-4">
              <Text className="text-base text-card-foreground-light dark:text-card-foreground-dark">
                {releaseYear}
              </Text>
              <Text className="text-base text-card-foreground-light dark:text-card-foreground-dark">
                {runtime}
              </Text>
              <View className="flex-row items-center">
                <Ionicons name="star" size={16} color="#f5c518" />
                <Text className="ml-1 text-base font-bold text-card-foreground-light dark:text-card-foreground-dark">
                  {rating}
                </Text>
              </View>
            </View>

            {/* Watchlist Btn */}
            <Pressable
              onPress={handleWatchlistToggle}
              className="mb-6 rounded-lg flex-row gap-5 justify-center items-center bg-primary-light dark:bg-primary-dark p-4 active:opacity-80"
            >
              <Ionicons
                size={24}
                color={themeColors["primary-foreground"]}
                name={isMovieOnWatchlist ? "bookmark" : "bookmark-outline"}
              />
              <Text className="text-center text-lg font-bold text-primary-foreground-light dark:text-primary-foreground-dark">
                {isMovieOnWatchlist
                  ? "Remove from watchlist"
                  : "Add to Watchlist"}
              </Text>
            </Pressable>

            {/* Tagline */}
            {movie.tagline && (
              <Text className="mb-4 text-lg italic text-card-foreground-light dark:text-card-foreground-dark">
                "{movie.tagline}"
              </Text>
            )}

            {/* Overview */}
            <Text className="mb-2 text-xl font-bold text-foreground-light dark:text-foreground-dark">
              Overview
            </Text>
            <Text className="text-base leading-6 text-card-foreground-light dark:text-card-foreground-dark">
              {movie.overview}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MovieDetailScreen;
