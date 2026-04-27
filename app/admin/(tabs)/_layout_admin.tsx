import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import {
    createBottomTabNavigator,
    type BottomTabBarProps,
} from "@react-navigation/bottom-tabs";
import React, { useMemo, useState } from "react";
import {
    Modal,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import AdminExplorePlaceholder from "./explore";
import AdminHomePlaceholder from "./index";

const Tab = createBottomTabNavigator();

const COLORS = {
  PRIMARY: "#1A6B8A",
  PRIMARY_GLOW: "#5EC8FF",
  BG: "#F7F9FC",
  CARD: "#FFFFFF",
  TEXT: "#1C2B3A",
  MUTED: "#8A9BB0",
  BORDER: "#E8EDF2",
  SIDEBAR: "#142433",
  SIDEBAR_MUTED: "rgba(255,255,255,0.65)",
  DANGER: "#E74C3C",
};

type NavItem = {
  key: string;
  label: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  tab?: string;
  disabled?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  {
    key: "Dashboard",
    label: "Tableau de bord",
    icon: "view-dashboard-outline",
    tab: "Dashboard",
  },
  {
    key: "Comptes",
    label: "Comptes",
    icon: "account-group-outline",
    tab: "Comptes",
  },
  {
    key: "Validations",
    label: "Validations",
    icon: "account-check-outline",
    tab: "Validations",
  },
  {
    key: "Signalements",
    label: "Signalements",
    icon: "flag-outline",
    tab: "Signalements",
  },
  {
    key: "Hopitaux",
    label: "Hopitaux",
    icon: "hospital-building",
    disabled: true,
  },
  { key: "Audit", label: "Audit", icon: "file-search-outline", disabled: true },
  {
    key: "Transactions",
    label: "Transactions",
    icon: "credit-card-outline",
    tab: "Transactions",
  },
  {
    key: "Droits",
    label: "Droits d'acces",
    icon: "shield-check-outline",
    disabled: true,
  },
];

const MOBILE_TAB_NAMES = [
  "Dashboard",
  "Comptes",
  "Validations",
  "Signalements",
  "Transactions",
];

const ADMIN_NAME = "Super Admin";

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        <Tab.Navigator
          screenOptions={({ route, navigation }) => ({
            header: () => (
              <TopBar
                routeName={route.name}
                onOpenMenu={() => setMobileOpen(true)}
                onOpenNotifications={() => navigation.navigate("Dashboard")}
              />
            ),
          })}
          tabBar={(props) => <AdminBottomTabs {...props} />}
        >
          <Tab.Screen
            name="Dashboard"
            component={AdminHomePlaceholder}
            options={{ title: "Tableau de bord" }}
          />
          <Tab.Screen
            name="Comptes"
            component={AdminExplorePlaceholder}
            options={{ title: "Comptes" }}
          />
          <Tab.Screen
            name="Validations"
            component={AdminExplorePlaceholder}
            options={{ title: "Validations" }}
          />
          <Tab.Screen
            name="Signalements"
            component={AdminExplorePlaceholder}
            options={{ title: "Signalements" }}
          />
          <Tab.Screen
            name="Transactions"
            component={AdminExplorePlaceholder}
            options={{ title: "Transactions" }}
          />
        </Tab.Navigator>

        <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </View>
    </SafeAreaView>
  );
}

function TopBar({
  routeName,
  onOpenMenu,
  onOpenNotifications,
}: {
  routeName: string;
  onOpenMenu: () => void;
  onOpenNotifications: () => void;
}) {
  const title = useMemo(() => {
    if (routeName === "Dashboard") return "Tableau de bord";
    if (routeName === "Comptes") return "Comptes";
    if (routeName === "Validations") return "Validations";
    if (routeName === "Signalements") return "Signalements";
    if (routeName === "Transactions") return "Transactions";
    return "Espace Administrateur";
  }, [routeName]);

  return (
    <View style={styles.topBar}>
      <View style={styles.leftTop}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoCross}>+</Text>
        </View>
        <View>
          <Text style={styles.brandTitle}>MediCare BJ</Text>
          <Text style={styles.brandSub}>{title}</Text>
        </View>
      </View>

      <View style={styles.rightTop}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onOpenNotifications}
        >
          <MaterialCommunityIcons
            name="bell-outline"
            size={20}
            color={COLORS.TEXT}
          />
          <View style={styles.dot} />
        </TouchableOpacity>

        <View style={styles.adminChip}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>SA</Text>
          </View>
          <Text style={styles.adminName}>{ADMIN_NAME}</Text>
        </View>

        <TouchableOpacity style={styles.menuButton} onPress={onOpenMenu}>
          <MaterialCommunityIcons name="menu" size={20} color={COLORS.TEXT} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.drawerOverlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={styles.drawerPanel}>
          <View style={styles.drawerHeader}>
            <View style={styles.drawerAdminRow}>
              <View style={styles.avatarDark}>
                <Text style={styles.avatarText}>SA</Text>
              </View>
              <View>
                <Text style={styles.drawerAdminName}>{ADMIN_NAME}</Text>
                <Text style={styles.drawerAdminRole}>Administrateur</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <MaterialCommunityIcons name="close" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {NAV_ITEMS.map((item) => (
              <View key={item.key} style={styles.drawerItem}>
                <View style={styles.drawerItemLeft}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={18}
                    color={item.disabled ? "rgba(255,255,255,0.45)" : "#FFFFFF"}
                  />
                  <Text
                    style={[
                      styles.drawerLabel,
                      item.disabled && styles.drawerLabelDisabled,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>
                {item.disabled && (
                  <Text style={styles.drawerSoon}>Bientot</Text>
                )}
              </View>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.logoutBtn} onPress={onClose}>
            <MaterialCommunityIcons
              name="logout"
              size={18}
              color={COLORS.DANGER}
            />
            <Text style={styles.logoutText}>Se deconnecter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function AdminBottomTabs({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  return (
    <View style={styles.bottomWrap}>
      <View style={styles.bottomBar}>
        {state.routes
          .filter((route) => MOBILE_TAB_NAMES.includes(route.name))
          .map((route, visibleIndex, visibleRoutes) => {
            const index = state.routes.findIndex((r) => r.key === route.key);
            const isFocused = state.index === index;
            const options = descriptors[route.key].options;
            const label =
              typeof options.tabBarLabel === "string"
                ? options.tabBarLabel
                : typeof options.title === "string"
                  ? options.title
                  : route.name;

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const iconMap: Record<
              string,
              React.ComponentProps<typeof MaterialCommunityIcons>["name"]
            > = {
              Dashboard: "view-dashboard-outline",
              Comptes: "account-group-outline",
              Validations: "account-check-outline",
              Signalements: "flag-outline",
              Transactions: "credit-card-outline",
            };

            return (
              <TouchableOpacity
                key={route.key}
                style={[
                  styles.tabItem,
                  visibleIndex === visibleRoutes.length - 1 && {
                    borderRightWidth: 0,
                  },
                ]}
                onPress={onPress}
              >
                <MaterialCommunityIcons
                  name={iconMap[route.name]}
                  size={20}
                  color={isFocused ? COLORS.PRIMARY : COLORS.MUTED}
                />
                <Text
                  style={[styles.tabLabel, isFocused && styles.tabLabelActive]}
                >
                  {String(label).split(" ")[0]}
                </Text>
              </TouchableOpacity>
            );
          })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  root: {
    flex: 1,
  },
  topBar: {
    backgroundColor: COLORS.CARD,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
  },
  logoCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#E8F4FC",
    alignItems: "center",
    justifyContent: "center",
  },
  logoCross: {
    color: COLORS.PRIMARY,
    fontWeight: "800",
    fontSize: 15,
    marginTop: -1,
  },
  brandTitle: {
    color: COLORS.PRIMARY,
    fontSize: 14,
    fontWeight: "700",
  },
  brandSub: {
    color: COLORS.MUTED,
    fontSize: 12,
  },
  rightTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.DANGER,
    position: "absolute",
    right: 8,
    top: 8,
  },
  adminChip: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 7,
    gap: 6,
    maxWidth: 132,
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "700",
  },
  adminName: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: "600",
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.42)",
  },
  drawerPanel: {
    width: 292,
    backgroundColor: COLORS.SIDEBAR,
    paddingTop: 12,
    paddingHorizontal: 12,
    paddingBottom: 18,
  },
  drawerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  drawerAdminRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatarDark: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  drawerAdminName: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
  drawerAdminRole: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 11,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  drawerItem: {
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 10,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  drawerItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  drawerLabel: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 13,
  },
  drawerLabelDisabled: {
    color: COLORS.SIDEBAR_MUTED,
  },
  drawerSoon: {
    color: COLORS.PRIMARY_GLOW,
    fontSize: 10,
    fontWeight: "700",
  },
  logoutBtn: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "rgba(231,76,60,0.45)",
    borderRadius: 12,
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    backgroundColor: "rgba(231,76,60,0.08)",
  },
  logoutText: {
    color: COLORS.DANGER,
    fontWeight: "700",
    fontSize: 13,
  },
  bottomWrap: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 4,
    backgroundColor: "transparent",
  },
  bottomBar: {
    flexDirection: "row",
    backgroundColor: COLORS.CARD,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    overflow: "hidden",
  },
  tabItem: {
    flex: 1,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    borderRightWidth: 1,
    borderRightColor: COLORS.BORDER,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.MUTED,
  },
  tabLabelActive: {
    color: COLORS.PRIMARY,
  },
});
