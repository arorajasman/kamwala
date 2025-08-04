import { FOREST_COLORS } from "@/constants/colors";
import { ActivityIndicator, View } from "react-native";

/**
 * Loader component displays a loading indicator.
 * It can be used to indicate that data is being fetched or processed.
 *
 * @param {Object} props - The properties passed to the component.
 * @param {string} [props.size="large"] - The size of the loader, default is "large".
 */
export default function Loader({
  size = "large",
}: {
  size: number | "large" | "small" | undefined;
}) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: FOREST_COLORS.background,
      }}
    >
      <ActivityIndicator size={size} color={FOREST_COLORS.primary} />
    </View>
  );
}
