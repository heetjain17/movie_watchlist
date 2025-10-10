import netinfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";

export const useOnline = () => {
  const [isOnline, setIsOnline] = useState<boolean | null>();
  useEffect(() => {
    const unsubscribe = netinfo.addEventListener((state) => {
      if (typeof state.isInternetReachable === "boolean") {
        setIsOnline(state.isInternetReachable);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return isOnline;
};
