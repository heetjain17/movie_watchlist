import { Movie } from "@/api/tmbdTypes";
import { Link } from "expo-router";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

interface MovieCardProps {
  movie: Movie;
}
const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link href={`/movie/${movie.id}`} asChild>
      <Pressable className="flex-1 rounded-lg  bg-card overflow-hidden m-4">
        <Image
          className="aspect-[2/3] w-full rounded-lg"
          source={{
            uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
          }}
          resizeMode="cover"
        />
        <View className="p-2">
          <Text
            className="text-base font-bold text-foreground-light dark:text-foreground-dark"
            numberOfLines={2}
          >
            {movie.title}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
};

export default React.memo(MovieCard);
