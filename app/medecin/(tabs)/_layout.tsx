import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import {
    createBottomTabNavigator,
    type BottomTabBarProps,
    type BottomTabNavigationOptions,
} from "@react-navigation/bottom-tabs";
import React, { useState } from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MedecinDashboard from "./dashboard_screen";
import JournalActivite from "./journal_activite_screen";
import MedecinMessagerie from "./messenger_screen";
import MonAgenda from "./my_agenda_screen";
import MesPatients from "./my_patients_screen";
import NouvelleConsultation from "./new_consultation_screen";
import NouvellePrescription from "./new_prescription_screen";
import DossierPatient from "./patient_file_screen";
import RecherchePatient from "./patient_search_screen";
import MedecinProfil from "./profil_screen";

const Tab = createBottomTabNavigator();

const COLORS = {
  PRIMARY: "#1A6B8A",
  PRIMARY_SOFT: "#EAF4F7",
  BG: "#F7F9FC",
  CARD: "#FFFFFF",
  TEXT: "#1C2B3A",
  MUTED: "#8A9BB0",
  BORDER: "#E8EDF2",
  SUCCESS: "#2ECC8A",
  DANGER: "#E74C3C",
};

type NavItem = {
  key: string;
  label: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  tab?: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    key: "Dashboard",
    label: "Tableau de bord",
    icon: "view-dashboard-outline",
    tab: "Dashboard",
  },
  {
    key: "Recherche",
    label: "Recherche patient",
    icon: "magnify",
    tab: "Recherche",
  },
  {
    key: "Patients",
    label: "Mes patients",
    icon: "account-group-outline",
    tab: "Patients",
  },
  {
    key: "Agenda",
    label: "Mon agenda",
    icon: "calendar-month-outline",
    tab: "Agenda",
  },
  {
    key: "Messagerie",
    label: "Messagerie",
    icon: "message-outline",
    tab: "Messagerie",
  },
  {
    key: "Journal",
    label: "Journal activité",
    icon: "notebook-outline",
    tab: "Journal",
  },
  {
    key: "Profil",
    label: "Profil",
    icon: "account-outline",
    tab: "Profil",
  },
];

const VISIBLE_TAB_ROUTES = [
  "Dashboard",
  "Recherche",
  "Patients",
  "Messagerie",
  "Profil",
];

const UNREAD_MESSAGES = 5;

export default function MedecinTabsLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.root}>
        <Tab.Navigator
          screenOptions={({
            route,
            navigation,
          }): BottomTabNavigationOptions => {
            return {
              header: () => (
                <TopBar
                  routeName={route.name}
                  onOpenMenu={() => setMobileOpen(true)}
                  onOpenMessages={() => navigation.navigate("Messagerie")}
                />
              ),
            };
          }}
          tabBar={(props) => <MobileBottomTabs {...props} />}
        >
          <Tab.Screen
            name="Dashboard"
            component={MedecinDashboard}
            options={{ title: "Tableau de bord" }}
          />
          <Tab.Screen
            name="Recherche"
            component={RecherchePatient}
            options={{ title: "Recherche patient" }}
          />
          <Tab.Screen
            name="Patients"
            component={MesPatients}
            options={{ title: "Mes patients" }}
          />
          <Tab.Screen
            name="Agenda"
            component={MonAgenda}
            options={{ title: "Mon agenda" }}
          />
          <Tab.Screen
            name="Messagerie"
            component={MedecinMessagerie}
            options={{ title: "Messagerie" }}
          />
          <Tab.Screen
            name="Journal"
            component={JournalActivite}
            options={{ title: "Journal activité" }}
          />
          <Tab.Screen
            name="Profil"
            component={MedecinProfil}
            options={{ title: "Profil" }}
          />
          <Tab.Screen
            name="NouvelleConsultation"
            component={NouvelleConsultation}
            options={{ title: "Nouvelle consultation" }}
          />
          <Tab.Screen
            name="NouvellePrescription"
            component={NouvellePrescription}
            options={{ title: "Nouvelle prescription" }}
          />
          <Tab.Screen
            name="DossierPatient"
            component={DossierPatient}
            options={{ title: "Dossier patient" }}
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
}: {
  routeName: string;
  onOpenMenu: () => void;
  onOpenMessages: () => void;
}) => {
  const navItem = NAV_ITEMS.find((item) => item.tab === routeName);

  return (
    <View style={styles.topbar}>
      <View style={styles.topbarContent}>
        <TouchableOpacity style={styles.menuBtn} onPress={onOpenMenu}>
          <MaterialCommunityIcons name="menu" size={24} color={COLORS.TEXT} />
        </TouchableOpacity>
        <Text style={styles.topbarTitle}>{navItem?.label || "MediCare"}</Text>
        <TouchableOpacity onPress={onOpenMessages}>
          <View style={styles.notificationBadge}>
            <MaterialCommunityIcons
              name="bell-outline"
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
        const icon = (options as any).tabBarIcon;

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

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={[styles.tabItem, isFocused && styles.tabItemActive]}
          >
            <MaterialCommunityIcons
              name={(options as any).tabBarIcon || "help"}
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
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={20}
                  color={COLORS.PRIMARY}
                  style={styles.menuIcon}
                />
                <Text style={styles.menuItemText}>{item.label}</Text>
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
});
