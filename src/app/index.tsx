import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { MailIcon, PaypalIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as SQLite from "expo-sqlite";
import { Uniwind } from "uniwind";
import { Button } from "../components/ui/Button";
import { CheckboxInput, Input, PasswordInput, Select } from "../components/ui/Input";
import { ScreenView } from "../components/ui/ScreenView";

const expo = SQLite.openDatabaseSync("db.db");

const db = drizzle(expo);

function ThemeSwitcher() {
  type ThemeType = "light" | "dark" | "amoled";
  const themes = ["light", "dark", "amoled"] as const;
  const [theme, setTheme] = useState<ThemeType>(Uniwind.currentTheme);
  function toggleTheme() {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    Uniwind.setTheme(themes[nextIndex]);
    setTheme(themes[nextIndex]);
  }

  return (
    <Pressable
      onPress={toggleTheme}
      className="px-5 py-3 rounded-lg bg-primary mt-4"
    >
      <Text className="text-white font-semibold">Current Theme {theme}</Text>
    </Pressable>
  );
}

export default function Index() {
  // const { success, error } = useMigrations(db, migrations);
  // const [items, setItems] = useState<(typeof usersTable.$inferSelect)[] | null>(
  //   null,
  // );
  const items = [
    { label: "banana", value: "banana" },
    { label: "apple", value: "apple" },
    { label: "pineapple", value: "pineapple" },
    { label: "orange", value: "orange" },
    { label: "grape", value: "grape" },
  ];

  return (
    <ScreenView>
      <ScrollView>

        <View className="flex-1 justify-center items-center gap-4">
          <Button iconRight={ViewOffIcon} size="md">
            Press Me
          </Button>
          <Button variant="ghost" icon={PaypalIcon} size="icon" />

          <Input
            label="Email"
            iconRight={MailIcon}
            placeholder="Enter your email"
          />
          <PasswordInput label="Password" placeholder="Enter your password" />
          <Select placeholder="select fruit" items={items} />
          <CheckboxInput label="I agree to the terms and conditions" />
          <ThemeSwitcher />
        </View>
      </ScrollView>
    </ScreenView>
  );
}
