import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import {
    createBottomTabNavigator,
    type BottomTabBarProps,
    type BottomTabNavigationOptions,
} from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useMemo, useRef, useState } from "react";
import {
    Alert,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import NotificationsScreen from "../../../src/screens/patient/NotificationsScreen";
import AppointmentScreen from "./appointment_screen";
import DashboardScreen from "./dashboard_screen";
import DossierScreen from "./dossier_screen";
import PatientMessagesScreen from "./messages_screen";
import PaiementsScreen from "./payment_screen";
import ProfilScreen from "./profil_screen";
import QRCodeScreen from "./qrcode_screen";

const Tab = createBottomTabNavigator();

const COLORS = {
  PRIMARY: "#1A6B8A",
  PRIMARY_SOFT: "#EAF4F7",
  BG: "#F7F9FC",
  CARD: "#FFFFFF",
  TEXT: "#1C2B3A",
  MUTED: "#8A9BB0",
  BORDER: "#E8EDF2",
  DANGER: "#E74C3C",
};

type NavItem = {
  key: string;
  label: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  disabled?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { key: "Home", label: "Tableau de bord", icon: "view-dashboard-outline" },
  { key: "Dossier", label: "Mon dossier", icon: "file-document-outline" },
  { key: "QR", label: "Code QR", icon: "qrcode-scan" },
  { key: "Appointment", label: "Rendez-vous", icon: "calendar-month-outline" },
  { key: "Paiements", label: "Paiements", icon: "credit-card-outline" },
  { key: "Messages", label: "Messagerie", icon: "message-outline" },
  { key: "Notifications", label: "Notifications", icon: "bell-outline" },
  { key: "Profil", label: "Profil", icon: "account-outline" },
];

const VISIBLE_TAB_ROUTES = ["Home", "Dossier", "QR", "Messages", "Profil"];

const UNREAD_NOTIFICATIONS = 3;
const UNREAD_MESSAGES = 2;
const PATIENT_NAME = "Jean Dossou";

export default function PatientLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const tabNavigationRef = useRef<any>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        <Tab.Navigator
          screenOptions={({
            route,
            navigation,
          }): BottomTabNavigationOptions => {
            tabNavigationRef.current = navigation;

            return {
              header: () => (
                <TopBar
                  routeName={route.name}
                  onOpenMenu={() => setMobileOpen(true)}
                  onOpenMessages={() => navigation.navigate("Messages")}
                  onOpenNotifications={() =>
                    navigation.navigate("Notifications")
                  }
                />
              ),
            };
          }}
          tabBar={(props) => <MobileBottomTabs {...props} />}
        >
          <Tab.Screen
            name="Home"
            component={DashboardScreen}
            options={{ title: "Tableau de bord" }}
          />
          <Tab.Screen
            name="Dossier"
            component={DossierScreen}
            options={{ title: "Mon dossier" }}
          />
          <Tab.Screen
            name="QR"
            component={QRCodeScreen}
            options={{ title: "Code QR" }}
          />
          <Tab.Screen
            name="Messages"
            component={PatientMessagesScreen}
            options={{ title: "Messagerie" }}
          />
          <Tab.Screen
            name="Appointment"
            component={AppointmentScreen}
            options={{ title: "Rendez-vous", tabBarButton: () => null }}
          />
          <Tab.Screen
            name="Paiements"
            component={PaiementsScreen}
            options={{ title: "Paiements", tabBarButton: () => null }}
          />
          <Tab.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{ title: "Notifications", tabBarButton: () => null }}
          />
          <Tab.Screen
            name="Profil"
            component={ProfilScreen}
            options={{ title: "Profil" }}
          />
        </Tab.Navigator>

        <MobileDrawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          navigationRef={tabNavigationRef}
        />
      </View>
    </SafeAreaView>
  );
}

function TopBar({
  routeName,
  onOpenMenu,
  onOpenMessages,
  onOpenNotifications,
}: {
  routeName: string;
  onOpenMenu: () => void;
  onOpenMessages: () => void;
  onOpenNotifications: () => void;
}) {
  const label = useMemo(() => {
    if (routeName === "Home") return "Tableau de bord";
    if (routeName === "Dossier") return "Mon dossier";
    if (routeName === "QR") return "Code QR";
    if (routeName === "Messages") return "Messagerie";
    if (routeName === "Profil") return "Profil";
    return "MediCare BJ";
  }, [routeName]);

  return (
    <View style={styles.topBar}>
      <View style={styles.brandRow}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoCross}>+</Text>
        </View>
        <View>
          <Text style={styles.brandTitle}>MediCare BJ</Text>
          <Text style={styles.brandSub}>{label}</Text>
        </View>
      </View>

      <View style={styles.topActions}>
        <IconButton
          name="message-outline"
          onPress={onOpenMessages}
          badge={UNREAD_MESSAGES}
        />
        <IconButton
          name="bell-outline"
          onPress={onOpenNotifications}
          badge={UNREAD_NOTIFICATIONS}
        />
        <TouchableOpacity style={styles.menuButton} onPress={onOpenMenu}>
          <MaterialCommunityIcons name="menu" size={20} color={COLORS.TEXT} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function IconButton({
  name,
  onPress,
  badge,
}: {
  name: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  onPress: () => void;
  badge?: number;
}) {
  return (
    <TouchableOpacity style={styles.iconButton} onPress={onPress}>
      <MaterialCommunityIcons name={name} size={20} color={COLORS.TEXT} />
      {!!badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

function MobileDrawer({
  open,
  onClose,
  navigationRef,
}: {
  open: boolean;
  onClose: () => void;
  navigationRef: React.RefObject<any>;
}) {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const routeTargets: Record<string, string> = {
    Home: "Home",
    Dossier: "Dossier",
    QR: "QR",
    Appointment: "Appointment",
    Paiements: "Paiements",
    Messages: "Messages",
    Notifications: "Notifications",
    Profil: "Profil",
  };

  const goToRoute = (routeKey: string) => {
    const target = routeTargets[routeKey];

    if (!target) {
      onClose();
      return;
    }

    const tabNavigation = navigationRef.current;
    if (typeof tabNavigation?.navigate === "function") {
      tabNavigation.navigate(target);
    }

    onClose();
  };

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
            <View style={styles.drawerProfileRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>JD</Text>
              </View>
              <View>
                <Text style={styles.profileName}>{PATIENT_NAME}</Text>
                <Text style={styles.profileRole}>Patient</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <MaterialCommunityIcons
                name="close"
                size={20}
                color={COLORS.TEXT}
              />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {NAV_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={styles.drawerItem}
                onPress={() => {
                  if (!item.disabled) {
                    goToRoute(item.key);
                    return;
                  }
                  onClose();
                }}
              >
                <View style={styles.drawerItemLeft}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={18}
                    color={item.disabled ? COLORS.MUTED : COLORS.TEXT}
                  />
                  <Text style={[styles.drawerItemLabel]}>{item.label}</Text>
                </View>

                {item.key === "Notifications" && UNREAD_NOTIFICATIONS > 0 && (
                  <View style={styles.drawerBadge}>
                    <Text style={styles.badgeText}>{UNREAD_NOTIFICATIONS}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => {
              Alert.alert("Déconnexion", "Voulez-vous vous déconnecter ?", [
                { text: "Annuler", style: "cancel" },
                {
                  text: "Se déconnecter",
                  style: "destructive",
                  onPress: () => {
                    onClose();
                    navigation.navigate("Auth", { screen: "Login" });
                  },
                },
              ]);
            }}
          >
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

function MobileBottomTabs({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const visibleRoutes = state.routes.filter((route) =>
    VISIBLE_TAB_ROUTES.includes(route.name),
  );

  return (
    <View style={styles.bottomBarWrap}>
      <View style={styles.bottomBar}>
        {visibleRoutes.map((route) => {
          const index = state.routes.findIndex(
            (item) => item.key === route.key,
          );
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

          const iconName: Record<
            string,
            React.ComponentProps<typeof MaterialCommunityIcons>["name"]
          > = {
            Home: "view-dashboard-outline",
            Dossier: "file-document-outline",
            QR: "qrcode-scan",
            Messages: "message-outline",
            Profil: "account-outline",
          };

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tabItem}
              onPress={onPress}
            >
              <View style={styles.tabIconWrap}>
                <MaterialCommunityIcons
                  name={iconName[route.name]}
                  size={20}
                  color={isFocused ? COLORS.PRIMARY : COLORS.MUTED}
                />
                {route.name === "Messages" && UNREAD_MESSAGES > 0 && (
                  <View style={styles.tabBadge}>
                    <Text style={styles.tabBadgeText}>{UNREAD_MESSAGES}</Text>
                  </View>
                )}
              </View>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.CARD,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
  },
  logoCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.PRIMARY_SOFT,
    alignItems: "center",
    justifyContent: "center",
  },
  logoCross: {
    color: COLORS.PRIMARY,
    fontWeight: "800",
    fontSize: 16,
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
  topActions: {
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
    backgroundColor: COLORS.CARD,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.CARD,
  },
  badge: {
    position: "absolute",
    right: -3,
    top: -3,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "700",
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  drawerPanel: {
    width: 290,
    backgroundColor: COLORS.CARD,
    paddingTop: 10,
    paddingHorizontal: 12,
    paddingBottom: 18,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.BORDER,
  },
  drawerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  drawerProfileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
  profileName: {
    color: COLORS.TEXT,
    fontWeight: "700",
    fontSize: 14,
  },
  profileRole: {
    color: COLORS.MUTED,
    fontSize: 11,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  drawerItem: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  drawerItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
  },
  drawerItemLabel: {
    color: COLORS.TEXT,
    fontWeight: "600",
    fontSize: 13,
  },
  drawerItemLabelDisabled: {
    color: COLORS.MUTED,
  },
  drawerBadge: {
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
    marginRight: 6,
  },
  soonTag: {
    color: COLORS.MUTED,
    fontSize: 10,
    fontWeight: "700",
  },
  logoutBtn: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#F6D9D6",
    borderRadius: 12,
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FFF6F5",
  },
  logoutText: {
    color: COLORS.DANGER,
    fontWeight: "700",
    fontSize: 13,
  },
  bottomBarWrap: {
    backgroundColor: "transparent",
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 4,
  },
  bottomBar: {
    flexDirection: "row",
    backgroundColor: COLORS.CARD,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    paddingVertical: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  tabIconWrap: {
    position: "relative",
  },
  tabLabel: {
    color: COLORS.MUTED,
    fontSize: 10,
    fontWeight: "600",
  },
  tabLabelActive: {
    color: COLORS.PRIMARY,
  },
  tabBadge: {
    position: "absolute",
    right: -8,
    top: -5,
    minWidth: 14,
    height: 14,
    borderRadius: 7,
    paddingHorizontal: 3,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  tabBadgeText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "700",
  },
});
