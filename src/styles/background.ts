import { StyleSheet } from "react-native";

export const bg = StyleSheet.create({
    none: { backgroundImage: "none" },
    fixed: { backgroundAttachment: "fixed" },
    scroll: { backgroundAttachment: "scroll" },
    clip_border: { backgroundClip: "border-box" },
    clip_padding: { backgroundClip: "padding-box" },
    clip_content: { backgroundClip: "content-box" },
    clip_text: { backgroundClip: "text" },
    origin_border: { backgroundOrigin: "border-box" },
    origin_padding: { backgroundOrigin: "padding-box" },
    origin_content: { backgroundOrigin: "content-box" },
    left: { backgroundPosition: "left" },
    center: { backgroundPosition: "center" },
    right: { backgroundPosition: "right" },
    top: { backgroundPosition: "top" },
    bottom: { backgroundPosition: "bottom" },
    left_top: { backgroundPosition: "left top" },
    left_bottom: { backgroundPosition: "left bottom" },
    right_top: { backgroundPosition: "right top" },
    right_bottom: { backgroundPosition: "right bottom" },
    repeat: { backgroundRepeat: "repeat" },
    no_repeat: { backgroundRepeat: "no-repeat" },
    repeat_x: { backgroundRepeat: "repeat-x" },
    repeat_y: { backgroundRepeat: "repeat-y" },
    round: { backgroundRepeat: "round" },
    space: { backgroundRepeat: "space" },
    auto: { backgroundSize: "auto" },
    cover: { backgroundSize: "cover" },
    contain: { backgroundSize: "contain" },
    "50%": { backgroundSize: "50%" },
    "100%": { backgroundSize: "100%" },

})

export const bg_image = (url: string) => {
    return StyleSheet.create({
        url: {
            backgroundImage: `url(${url})`,
        }
    })
}
