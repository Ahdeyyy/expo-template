import { ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { Picker, PickerProps } from "@react-native-picker/picker";
import { Checkbox, CheckboxProps } from "expo-checkbox";
import { useState } from "react";
import { type TextInputProps, Text, TextInput, View } from "react-native";
import { twMerge } from "tailwind-merge";
import { withUniwind } from "uniwind";
import { Button } from "./Button";

const StyledPicker = withUniwind(Picker) as any;
const StyledPickerItem = withUniwind(Picker.Item);
const StyledCheckbox = withUniwind(Checkbox);

// TODO: merge user className props with default styles

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
}
export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <View className="w-full">
      {label && <Text className="text-foreground mb-2 text-sm ">{label}</Text>}
      <TextInput
        className={twMerge(`w-full bg-background text-md font-normal border-solid border-border rounded-sm border-2 px-2 py-3`, className)}
        placeholderTextColorClassName="accent-foreground-muted"
        onBlur={(e) => {
          if (props.onBlur) props.onBlur(e);
        }}
        onFocus={(e) => {
          if (props.onFocus) props.onFocus(e);
        }}
        {...props}
      />
      {error && <Text className="mt-2 text-sm text-error">{error}</Text>}
    </View>
  );
}

export type SelectProps = {
  items: { label: string; value: string }[];
} & PickerProps<string>;
export function Select({ items, ...props }: SelectProps) {
  return (
    <StyledPicker<string>
      dropdownIconColorClassName="accent-foreground"
      selectionColorClassName="accent-primary"

      className="w-full rounded-sm text-foreground bg-background-muted border-2 border-primary px-8"
      mode="dropdown"
      {...props}
    >
      {items.map((item, idx) => (
        <StyledPickerItem
          className="text-md text-foreground bg-background-muted"
          key={item.value + item.label + idx}
          label={item.label}
          value={item.value}
        />
      ))}
    </StyledPicker>
  );
}

// PasswordInput uses same props as Input but controls secureTextEntry internally
export type PasswordInputProps = Omit<InputProps, "secureTextEntry">;

export function PasswordInput({
  label,
  error,
  style,
  className,
  ...props
}: PasswordInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <View className="w-full">
      {label && <Text className="mb-2 text-sm text-foreground">{label}</Text>}
      <View className="w-full relative flex-row items-center">
        <TextInput
          secureTextEntry={!isPasswordVisible}
          className={twMerge("w-full text-foreground bg-background text-md font-regular border-2 border-primary-active border-solid rounded-md px-2 py-3 pr-12", className)}
          onBlur={(e) => {
            if (props.onBlur) props.onBlur(e);
          }}
          onFocus={(e) => {
            if (props.onFocus) props.onFocus(e);
          }}
          placeholderTextColorClassName="accent-foreground-muted"
          {...props}
        />
        <Button
          onPress={togglePasswordVisibility}
          size="icon"
          icon={isPasswordVisible ? ViewIcon : ViewOffIcon}
          variant="ghost"
          className="absolute right-4 p-4  z-10 justify-center items-center"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        />
      </View>
      {error && <Text className="mt-2 text-sm text-destructive">{error}</Text>}
    </View>
  );
}

export interface CheckboxInputProps extends CheckboxProps {
  label: string;
  className?: string;
}

export function CheckboxInput({ label, className, ...props }: CheckboxInputProps) {
  const [isChecked, setChecked] = useState(false);

  return (
    <View className="flex flex-row">
      <StyledCheckbox
        onValueChange={(v) => {
          setChecked(v);
          console.log("Checkbox value changed to:", v);
          if (props.onValueChange) props.onValueChange(v);
        }}
        colorClassName={isChecked ? "accent-primary" : undefined}
        value={isChecked}
        className="border-primary"
        {...props}
      />
      <Text className="ml-2 text-foreground">{label}</Text>
    </View>
  );
}
