import { useNavigation, useRoute } from "@react-navigation/native";
import { useEffect } from "react";
import {
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";


export default function NotFoundScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      route.name,
    );
  }, [route.name]);

  const goHome = () => {
    navigation.navigate("Login");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <Text style={styles.code}>404</Text>
        <Text style={styles.message}>Oops! Page not found</Text>

        <TouchableOpacity onPress={goHome} activeOpacity={0.85}>
          <Text style={styles.link}>Return to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F4F7FA",
    paddingHorizontal: 20,
  },
  content: {
    alignItems: "center",
  },
  code: {
    marginBottom: 14,
    fontSize: 42,
    fontWeight: "800",
    color: "#1C2B3A",
  },
  message: {
    marginBottom: 14,
    fontSize: 20,
    color: "#8A9BB0",
    textAlign: "center",
  },
  link: {
    color: "#1A6B8A",
    textDecorationLine: "underline",
    fontWeight: "600",
    fontSize: 15,
  },
});
