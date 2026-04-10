import { Stack, useRouter } from "expo-router";
import React, { useEffect } from "react";

const SetUp = () => {
    const router = useRouter()

    useEffect(()=> {
        router.replace("/(auth)/signup")
    })
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
};

export default SetUp;
