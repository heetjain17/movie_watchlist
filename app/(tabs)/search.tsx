import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { getTrendingMoives } from "@/api/tmbd";

const search = () => {
  useEffect(() => {
    getTrendingMoives().then((a) => console.log(a));
  }, []);
  return (
    <View>
      <Text>search</Text>
    </View>
  );
};

export default search;
