import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import {
    createBottomTabNavigator,
    type BottomTabBarProps,
    type BottomTabNavigationOptions,
} from "@react-navigation/bottom-tabs";
import React, { useRef, useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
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

export default function PatientTabsLayout() {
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
            name="Appointment"
            component={AppointmentScreen}
            options={{ title: "Rendez-vous" }}
          />
          <Tab.Screen
            name="Paiements"
            component={PaiementsScreen}
            options={{ title: "Paiements" }}
          />
          <Tab.Screen
            name="Messages"
            component={PatientMessagesScreen}
            options={{ title: "Messagerie" }}
          />
          <Tab.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{ title: "Notifications" }}
          />
          <Tab.Screen
            name="Profil"
            component={ProfilScreen}
            options={{ title: "Profil" }}
          />
        </Tab.Navigator>

        <NavMenu
          visible={mobileOpen}
          onClose={() => setMobileOpen(false)}
          items={NAV_ITEMS}
          onNavigate={(item) => {
            setMobileOpen(false);
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const TopBar = ({
  routeName,
  onOpenMenu,
  onOpenMessages,
  onOpenNotifications,
}: {
  routeName: string;
  onOpenMenu: () => void;
  onOpenMessages: () => void;
  onOpenNotifications: () => void;
}) => {
  const navItem = NAV_ITEMS.find((item) => item.key === routeName);

  return (
    <View style={styles.topbar}>
      <View style={styles.topbarContent}>
        <TouchableOpacity style={styles.menuBtn} onPress={onOpenMenu}>
          <MaterialCommunityIcons name="menu" size={24} color={COLORS.TEXT} />
        </TouchableOpacity>
        <Text style={styles.topbarTitle}>{navItem?.label || "MediCare"}</Text>
        <View style={styles.topbarIcons}>
          <TouchableOpacity
            onPress={onOpenNotifications}
            style={styles.iconBtn}
          >
            <View style={styles.notificationBadge}>
              <MaterialCommunityIcons
                name="bell-outline"
                size={20}
                color={COLORS.TEXT}
              />
              {UNREAD_NOTIFICATIONS > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{UNREAD_NOTIFICATIONS}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={onOpenMessages} style={styles.iconBtn}>
            <View style={styles.notificationBadge}>
              <MaterialCommunityIcons
                name="message-outline"
                size={20}
                color={COLORS.TEXT}
              />
              {UNREAD_MESSAGES > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{UNREAD_MESSAGES}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const MobileBottomTabs = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  return (
    <View style={styles.bottomTabs}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel || options.title || route.name;
        const isFocused = state.index === index;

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

        if (!VISIBLE_TAB_ROUTES.includes(route.name)) return null;

        const iconMap: Record<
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
            onPress={onPress}
            style={[styles.tabItem, isFocused && styles.tabItemActive]}
          >
            <MaterialCommunityIcons
              name={iconMap[route.name] || "help"}
              size={24}
              color={isFocused ? COLORS.PRIMARY : COLORS.MUTED}
            />
            <Text
              style={[styles.tabLabel, isFocused && styles.tabLabelActive]}
              numberOfLines={1}
            >
              {label as string}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const NavMenu = ({
  visible,
  onClose,
  items,
  onNavigate,
}: {
  visible: boolean;
  onClose: () => void;
  items: NavItem[];
  onNavigate: (item: NavItem) => void;
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.menu}>
          <ScrollView>
            {items.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={styles.menuItem}
                onPress={() => onNavigate(item)}
                disabled={item.disabled}
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={20}
                  color={item.disabled ? COLORS.MUTED : COLORS.PRIMARY}
                  style={styles.menuIcon}
                />
                <Text
                  style={[
                    styles.menuItemText,
                    item.disabled && styles.menuItemDisabled,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  root: {
    flex: 1,
  },
  topbar: {
    backgroundColor: COLORS.CARD,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  topbarContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  topbarTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.TEXT,
    flex: 1,
    marginLeft: 8,
  },
  topbarIcons: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    padding: 8,
  },
  menuBtn: {
    padding: 8,
  },
  notificationBadge: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: COLORS.DANGER,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: COLORS.CARD,
    fontSize: 10,
    fontWeight: "700",
  },
  bottomTabs: {
    flexDirection: "row",
    backgroundColor: COLORS.CARD,
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER,
    paddingBottom: 8,
  },
  tabItem: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
  },
  tabItemActive: {
    backgroundColor: COLORS.PRIMARY_SOFT,
  },
  tabLabel: {
    fontSize: 10,
    color: COLORS.MUTED,
    marginTop: 4,
  },
  tabLabelActive: {
    color: COLORS.PRIMARY,
    fontWeight: "600",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  menu: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: "70%",
    backgroundColor: COLORS.CARD,
    paddingTop: 20,
  },
  menuItem: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
  },
  menuIcon: {
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 14,
    color: COLORS.TEXT,
  },
  menuItemDisabled: {
    color: COLORS.MUTED,
  },
});
