import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
  type BottomTabNavigationOptions,
} from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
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
    key: "Consultation",
    label: "Consultation",
    icon: "file-document-outline",
    tab: "Consultation",
  },
  {
    key: "Prescription",
    label: "Prescription",
    icon: "pill",
    tab: "Prescription",
  },
  {
    key: "Journal",
    label: "Journal",
    icon: "book-open-outline",
    tab: "Journal",
  },
  {
    key: "Profil",
    label: "Profil",
    icon: "account-outline",
    tab: "Profil",
  },
];

const MOBILE_TAB_NAMES = [
  "Dashboard",
  "Recherche",
  "Patients",
  "Agenda",
  "Profil",
];

const DOCTOR_NAME = "Dr Houndekon";
const UNREAD_MESSAGES = 2;

export default function MedecinLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const tabNavigationRef = React.useRef<any>(null);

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
                  onOpenMessages={() => navigation.navigate("Messagerie")}
                  onOpenProfile={() => navigation.navigate("Profil")}
                />
              ),
            };
          }}
          tabBar={(props) => <MedecinBottomTabs {...props} />}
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
            name="Consultation"
            component={NouvelleConsultation}
            options={{ title: "Consultation" }}
          />
          <Tab.Screen
            name="Prescription"
            component={NouvellePrescription}
            options={{ title: "Prescription" }}
          />
          <Tab.Screen
            name="Journal"
            component={JournalActivite}
            options={{ title: "Journal" }}
          />
          <Tab.Screen
            name="Profil"
            component={MedecinProfil}
            options={{ title: "Profil" }}
          />
          <Tab.Screen
            name="PatientFile"
            component={DossierPatient}
            options={{ title: "Dossier patient", tabBarButton: () => null }}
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
  onOpenProfile,
}: {
  routeName: string;
  onOpenMenu: () => void;
  onOpenMessages: () => void;
  onOpenProfile: () => void;
}) {
  const title = useMemo(() => {
    const found = NAV_ITEMS.find((item) => item.tab === routeName);
    return found?.label ?? "Espace medecin";
  }, [routeName]);

  return (
    <View style={styles.topBar}>
      <View style={styles.brandLeft}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoCross}>+</Text>
        </View>
        <View>
          <Text style={styles.brandTitle}>MediCare BJ</Text>
          <Text style={styles.brandSub}>{title}</Text>
        </View>
      </View>

      <View style={styles.topActions}>
        <TouchableOpacity style={styles.iconButton} onPress={onOpenMessages}>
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
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileChip} onPress={onOpenProfile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DH</Text>
          </View>
          <View>
            <Text style={styles.profileName}>{DOCTOR_NAME}</Text>
            <View style={styles.verifiedRow}>
              <MaterialCommunityIcons
                name="shield-check"
                size={12}
                color={COLORS.SUCCESS}
              />
              <Text style={styles.verifiedText}>Medecin valide</Text>
            </View>
          </View>
        </TouchableOpacity>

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
  navigationRef,
}: {
  open: boolean;
  onClose: () => void;
  navigationRef: React.RefObject<any>;
}) {
  const navigation = useNavigation<any>();
  const routeTargets: Record<string, string> = {
    Dashboard: "Dashboard",
    Recherche: "Recherche",
    Patients: "Patients",
    Agenda: "Agenda",
    Messagerie: "Messagerie",
    Consultation: "Consultation",
    Prescription: "Prescription",
    Journal: "Journal",
    Profil: "Profil",
  };

  const handleLogout = () => {
    Alert.alert("Déconnexion", "Voulez-vous vous déconnecter ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Se déconnecter",
        style: "destructive",
        onPress: () => {
          onClose();
          router.replace("/auth/login_screen");
        },
      },
    ]);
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
            <View style={styles.drawerDocRow}>
              <View style={styles.avatarLarge}>
                <Text style={styles.avatarLargeText}>DH</Text>
              </View>
              <View>
                <Text style={styles.drawerName}>{DOCTOR_NAME}</Text>
                <View style={styles.verifiedRow}>
                  <MaterialCommunityIcons
                    name="shield-check"
                    size={12}
                    color={COLORS.SUCCESS}
                  />
                  <Text style={styles.verifiedText}>Medecin valide</Text>
                </View>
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
                  const target = item.tab ? routeTargets[item.tab] : undefined;
                  if (target) {
                    const tabNav = navigationRef.current;
                    if (typeof tabNav?.navigate === "function") {
                      tabNav.navigate(target);
                    } else if (typeof navigation.navigate === "function") {
                      navigation.navigate(target as never);
                    }
                  }
                  onClose();
                }}
              >
                <View style={styles.drawerItemLeft}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={18}
                    color={COLORS.TEXT}
                  />
                  <Text style={styles.drawerLabel}>{item.label}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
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

function MedecinBottomTabs({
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
              Recherche: "magnify",
              Patients: "account-group-outline",
              Agenda: "calendar-month-outline",
              Profil: "account-outline",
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
  brandLeft: {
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
  badge: {
    position: "absolute",
    top: -3,
    right: -3,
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
  profileChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 4,
    maxWidth: 140,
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
  profileName: {
    color: COLORS.TEXT,
    fontSize: 11,
    fontWeight: "600",
  },
  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  verifiedText: {
    color: COLORS.SUCCESS,
    fontSize: 10,
    fontWeight: "700",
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
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  drawerPanel: {
    width: 292,
    backgroundColor: COLORS.CARD,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.BORDER,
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
  drawerDocRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatarLarge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLargeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  drawerName: {
    color: COLORS.TEXT,
    fontWeight: "700",
    fontSize: 14,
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
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    paddingHorizontal: 10,
    marginBottom: 8,
    justifyContent: "center",
    backgroundColor: COLORS.CARD,
  },
  drawerItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  drawerLabel: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: "600",
  },
  logoutBtn: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#F6D9D6",
    borderRadius: 12,
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#FFF6F5",
  },
  logoutText: {
    color: COLORS.DANGER,
    fontSize: 13,
    fontWeight: "700",
  },
  bottomWrap: {
    paddingHorizontal: 10,
    paddingTop: 4,
    paddingBottom: 10,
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
    color: COLORS.MUTED,
    fontSize: 10,
    fontWeight: "600",
  },
  tabLabelActive: {
    color: COLORS.PRIMARY,
  },
});
