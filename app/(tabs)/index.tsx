import { View, Text } from "react-native";
import React from "react";

const Index = () => {
  return (
    <View className="flex-1 bg-card-light dark:bg-card-dark justify-center items-center">
      <Text className="text-foreground-light dark:text-foreground-dark text-2xl font-bold">
        Trending Movies
      </Text>
      <Text className="text-foreground-light dark:text-foreground-dark mt-2">
        Discover what's popular
      </Text>
    </View>
  );
};

export default Index;
