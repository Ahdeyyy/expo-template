import { Notification03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { Href, useRouter } from "expo-router";
import { NavigationOptions } from "expo-router/build/global-state/routing";
import { CustomPressableProps, PressableScale } from "pressto";
import { Text } from "react-native";
import { twMerge } from "tailwind-merge";
import { tv } from "tailwind-variants";
import { withUniwind } from "uniwind";

export type IconSvgObject = typeof Notification03Icon;

const StyledHugeiconsIcon = withUniwind(HugeiconsIcon, {
  color: {
    fromClassName: "colorClassName",
    styleProperty: "color",
  },
  size: {
    fromClassName: "sizeClassName",
    styleProperty: "width", // size applies to both width and height
  },
});

const StyledPressableScale = withUniwind(PressableScale);

export const buttonVariants = tv({
  base: "rounded-lg px-4 py-2 flex flex-row items-center justify-center space-x-2",
  variants: {
    color: {
      default: "bg-primary text-white",
      secondary: "bg-gray-500 text-white",
      danger: "bg-red-500 text-white",
      ghost: "bg-background-muted/40 shadow-xs active:bg-background-muted",
      outline: "border border-primary",
    },
    size: {
      sm: "h-8",
      md: " h-10",
      lg: "h-12",
      icon: "size-8 p-2",
    },
  },
  compoundVariants: [
    {
      color: "default",
      size: "lg",
      class: "bg-blue-600",
    },
  ],
  defaultVariants: {
    color: "default",
    size: "md",
  },
});

export const buttonTextVariants = tv({
  base: "font-semibold",
  variants: {
    color: {
      default: "text-white",
      secondary: "text-white",
      danger: "text-white",
      ghost: "text-foreground",
      outline: "text-blue-500",
    },
    size: {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      icon: "text-base",
    },
  },
  defaultVariants: {
    color: "default",
    size: "md",
  },
});

export interface ButtonProps extends CustomPressableProps {
  children?: React.ReactNode;
  variant?: "default" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  icon?: IconSvgObject;
  iconLeft?: IconSvgObject;
  iconRight?: IconSvgObject;
  onPress?: () => void;
  className?: string;
  route?: { href: Href; options?: NavigationOptions };
}

export function Button({
  children,
  onPress,
  icon,
  iconLeft,
  iconRight,
  style,
  variant = "default",
  size = "md",
  route,
  className,
  ...props
}: ButtonProps) {
  const router = useRouter();

  return (
    <StyledPressableScale
      className={twMerge(buttonVariants({ color: variant, size }), className)}
      style={style}
      {...props}
      onPress={() => {
        if (onPress) onPress();
        if (route) router.push(route.href, route.options);
      }}
    >
      {iconLeft && (
        <StyledHugeiconsIcon
          colorClassName={buttonTextVariants({ color: variant, size })}
          icon={iconLeft}
          sizeClassName="size-6"
        />
      )}
      {icon && children === undefined && (
        <StyledHugeiconsIcon
          colorClassName={buttonTextVariants({ color: variant, size })}
          icon={icon}
          sizeClassName="size-6"
        />
      )}

      {
        <Text
          className={
            buttonTextVariants({ color: variant, size }) +
            (iconLeft ? " ml-3" : "") +
            (iconRight ? " mr-3" : "")
          }
        >
          {children}
        </Text>
      }
      {iconRight && (
        <StyledHugeiconsIcon
          colorClassName={buttonTextVariants({ color: variant, size })}
          icon={iconRight}
          sizeClassName="size-6"
        />
      )}
    </StyledPressableScale>
  );
}
