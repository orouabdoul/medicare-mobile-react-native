import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Animated,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useResponsiveLayout } from "../../hooks/use-responsive-layout";

type Slide = {
  image: string;
  title: string;
  subtitle: string;
  cta: string;
  badge: string;
};

type InfoCard = {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  title: string;
  desc: string;
  color: string;
};

const COLORS = {
  BLUE_900: "#0E3A69",
  BLUE_800: "#1A4E86",
  BLUE_700: "#1F5FA4",
  BLUE_600: "#2F78C4",
  BLUE_100: "#EAF2FC",
  BLUE_50: "#F4F8FF",
  WHITE: "#FFFFFF",
  TEXT: "#13304F",
  MUTED: "#6B87A3",
  BORDER: "#DBE7F4",
  SUCCESS: "#2ECC8A",
};

const SLIDES: Slide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    title: "Votre sante numerisee",
    subtitle: "Accedez a vos donnees medicales en un seul scan QR",
    cta: "Commencer maintenant",
    badge: "Nouvelle technologie",
  },
  {
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    title: "Medecins connectes",
    subtitle: "Plus de 500 professionnels de sante partenaires",
    cta: "Trouver un medecin",
    badge: "Reseau en expansion",
  },
  {
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
    title: "Urgences 24h/24",
    subtitle: "Acces immediat a votre dossier medical en cas d'urgence",
    cta: "En savoir plus",
    badge: "Service d'urgence",
  },
];

const FEATURES: InfoCard[] = [
  {
    icon: "shield-check-outline",
    title: "Dossier securise",
    desc: "Vos donnees medicales chiffrees et protegees.",
    color: "#2F78C4",
  },
  {
    icon: "qrcode-scan",
    title: "Code QR d'acces",
    desc: "Partagez votre dossier en un scan, en toute confiance.",
    color: "#4E5FE3",
  },
  {
    icon: "calendar-month-outline",
    title: "Rendez-vous",
    desc: "Reservez chez le medecin de votre choix en 3 clics.",
    color: "#1E88E5",
  },
  {
    icon: "cellphone",
    title: "Paiement mobile",
    desc: "MTN Mobile Money et Moov Money integres.",
    color: "#00ACC1",
  },
  {
    icon: "message-outline",
    title: "Messagerie",
    desc: "Echangez directement avec vos medecins.",
    color: "#3F51B5",
  },
  {
    icon: "bell-outline",
    title: "Notifications",
    desc: "Rappels de RDV et alertes de resultats.",
    color: "#1B9AF7",
  },
];

const SERVICES: InfoCard[] = [
  {
    icon: "ambulance",
    title: "Urgences 24/7",
    desc: "Acces immediat a votre dossier en cas d'urgence",
    color: "#E74C3C",
  },
  {
    icon: "microscope",
    title: "Analyses labo",
    desc: "Resultats d'analyses directement dans l'app",
    color: "#8E44AD",
  },
  {
    icon: "pill",
    title: "Ordonnances",
    desc: "Telechargez vos ordonnances numeriques",
    color: "#27AE60",
  },
  {
    icon: "heart-pulse",
    title: "Suivi personnalise",
    desc: "Programmes de sante adaptes a vos besoins",
    color: "#D81B60",
  },
];

const AUDIENCES: InfoCard[] = [
  {
    icon: "account-outline",
    title: "Patients",
    desc: "Gardez le controle de vos donnees et de vos rendez-vous.",
    color: "#2F78C4",
  },
  {
    icon: "stethoscope",
    title: "Medecins",
    desc: "Accedez aux dossiers en un scan, en toute legalite.",
    color: "#3E5CCF",
  },
  {
    icon: "cog-outline",
    title: "Administrateurs",
    desc: "Supervisez la plateforme et garantissez la qualite du service.",
    color: "#1B9AF7",
  },
];

const STATS = [
  { icon: "stethoscope", value: "500+", label: "Medecins partenaires" },
  {
    icon: "account-group-outline",
    value: "10 000+",
    label: "Patients enregistres",
  },
  { icon: "map-marker-outline", value: "34", label: "Zones sanitaires" },
  { icon: "heart-outline", value: "98%", label: "Taux de satisfaction" },
];

export default function LandingScreen() {
  const router = useRouter();
  const { contentWidth, horizontalPadding } = useResponsiveLayout();

  const scrollRef = useRef<ScrollView>(null);
  const carouselRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sectionY, setSectionY] = useState<Record<string, number>>({});

  const heroAnim = useRef(new Animated.Value(0)).current;
  const sectionAnim = useRef(new Animated.Value(0)).current;

  const cardWidth = useMemo(
    () => Math.min(contentWidth - 16, 620),
    [contentWidth],
  );

  useEffect(() => {
    Animated.timing(heroAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
    Animated.timing(sectionAnim, {
      toValue: 1,
      duration: 650,
      useNativeDriver: true,
    }).start();
  }, [heroAnim, sectionAnim]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % SLIDES.length;
        carouselRef.current?.scrollTo({ x: next * cardWidth, animated: true });
        return next;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [cardWidth]);

  const jumpTo = (key: string) => {
    const y = sectionY[key] ?? 0;
    scrollRef.current?.scrollTo({ y: Math.max(0, y - 74), animated: true });
  };

  const nextSlide = () => {
    const next = (currentSlide + 1) % SLIDES.length;
    setCurrentSlide(next);
    carouselRef.current?.scrollTo({ x: next * cardWidth, animated: true });
  };

  const prevSlide = () => {
    const prev = (currentSlide - 1 + SLIDES.length) % SLIDES.length;
    setCurrentSlide(prev);
    carouselRef.current?.scrollTo({ x: prev * cardWidth, animated: true });
  };

  const onContactSubmit = () => {
    Alert.alert(
      "Message recu",
      "Merci, notre equipe vous repondra rapidement.",
    );
  };

  const openExternal = async (url: string) => {
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    }
  };

  return (
    <SafeAreaView style={styles.page} edges={["top", "bottom"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerWrap}>
          <View
            style={[styles.header, { paddingHorizontal: horizontalPadding }]}
          >
            <View style={styles.brandRow}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoCross}>✚</Text>
              </View>
              <Text style={styles.brand}>MediCare BJ</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.navRow}
            >
              <NavButton
                label="Fonctionnalites"
                onPress={() => jumpTo("features")}
              />
              <NavButton label="Pour qui" onPress={() => jumpTo("audience")} />
              <NavButton label="Chiffres" onPress={() => jumpTo("stats")} />
              <NavButton label="Contact" onPress={() => jumpTo("contact")} />
            </ScrollView>

            <View style={styles.headerActions}>
              <SmallGhostButton
                label="Connexion"
                onPress={() => router.push("/auth/login_screen")}
              />
              <SmallPrimaryButton
                label="S'inscrire"
                onPress={() => router.push("/auth/register_screen")}
              />
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: horizontalPadding }}>
          <Animated.View
            style={{
              opacity: heroAnim,
              transform: [
                {
                  translateY: heroAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [24, 0],
                  }),
                },
              ],
            }}
          >
            <View style={styles.heroWrap}>
              <ScrollView
                ref={carouselRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={(event) => {
                  const index = Math.round(
                    event.nativeEvent.contentOffset.x / cardWidth,
                  );
                  setCurrentSlide(index);
                }}
              >
                {SLIDES.map((slide) => (
                  <View
                    key={slide.title}
                    style={[styles.slide, { width: cardWidth }]}
                  >
                    <ImageBackground
                      source={{ uri: slide.image }}
                      style={styles.slideImage}
                      imageStyle={styles.slideImageStyle}
                    >
                      <View style={styles.slideOverlay}>
                        <Text style={styles.badge}>{slide.badge}</Text>
                        <Text style={styles.slideTitle}>{slide.title}</Text>
                        <Text style={styles.slideSubtitle}>
                          {slide.subtitle}
                        </Text>

                        <View style={styles.slideActions}>
                          <TouchableOpacity
                            style={styles.heroPrimaryBtn}
                            onPress={() => router.push("/auth/register_screen")}
                          >
                            <Text style={styles.heroPrimaryText}>
                              {slide.cta}
                            </Text>
                          </TouchableOpacity>

                          <TouchableOpacity
                            style={styles.heroOutlineBtn}
                            onPress={() =>
                              openExternal("https://wa.me/2290156169813")
                            }
                          >
                            <Text style={styles.heroOutlineText}>
                              Contactez-nous
                            </Text>
                            <MaterialCommunityIcons
                              name="phone"
                              size={16}
                              color={COLORS.WHITE}
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </ImageBackground>
                  </View>
                ))}
              </ScrollView>

              <View style={styles.carouselControls}>
                <CircleIconButton icon="chevron-left" onPress={prevSlide} />
                <CircleIconButton icon="chevron-right" onPress={nextSlide} />
              </View>

              <View style={styles.dotsRow}>
                {SLIDES.map((_, idx) => (
                  <Pressable
                    key={idx}
                    onPress={() => {
                      setCurrentSlide(idx);
                      carouselRef.current?.scrollTo({
                        x: idx * cardWidth,
                        animated: true,
                      });
                    }}
                    style={[
                      styles.dot,
                      currentSlide === idx && styles.dotActive,
                    ]}
                  />
                ))}
              </View>
            </View>
          </Animated.View>

          <View style={styles.quickGrid}>
            {[
              {
                icon: "shield-check-outline",
                title: "Donnees securisees",
                desc: "Chiffrement de bout en bout",
              },
              {
                icon: "qrcode-scan",
                title: "Acces QR",
                desc: "Partage instantane",
              },
              {
                icon: "clock-outline",
                title: "Disponible 24/7",
                desc: "Acces permanent",
              },
              {
                icon: "certificate-outline",
                title: "Certifie",
                desc: "Normes internationales",
              },
            ].map((item) => (
              <QuickBadge
                key={item.title}
                icon={
                  item.icon as React.ComponentProps<
                    typeof MaterialCommunityIcons
                  >["name"]
                }
                title={item.title}
                desc={item.desc}
              />
            ))}
          </View>

          <Animated.View
            onLayout={(e) => {
              const y = e?.nativeEvent?.layout?.y ?? 0;
              setSectionY((prev) => ({
                ...prev,
                features: y,
              }));
            }}
            style={{ opacity: sectionAnim }}
          >
            <SectionHeader
              chip="Fonctionnalites"
              title="Tout ce dont vous avez besoin"
              subtitle="Une plateforme complete pensee pour le systeme de sante africain"
            />
            <View style={styles.grid2}>
              {FEATURES.map((item) => (
                <InfoCardView key={item.title} item={item} />
              ))}
            </View>
          </Animated.View>

          <View style={styles.darkSection}>
            <SectionHeader
              chip="Services exclusifs"
              title="Plus qu'une application"
              subtitle="Des services innovants pour prendre soin de votre sante"
              dark
            />
            <View style={styles.grid2}>
              {SERVICES.map((item) => (
                <ServiceCard key={item.title} item={item} />
              ))}
            </View>
          </View>

          <View
            onLayout={(e) => {
              const y = e?.nativeEvent?.layout?.y ?? 0;
              setSectionY((prev) => ({
                ...prev,
                audience: y,
              }));
            }}
          >
            <SectionHeader
              chip="Pour qui"
              title="Une solution adaptee a tous"
              subtitle="Patient, medecin ou administrateur, MediCare BJ vous accompagne"
            />
            <View style={styles.grid2}>
              {AUDIENCES.map((item) => (
                <AudienceCard key={item.title} item={item} />
              ))}
            </View>
          </View>

          <View
            style={styles.statsSection}
            onLayout={(e) => {
              const y = e?.nativeEvent?.layout?.y ?? 0;
              setSectionY((prev) => ({
                ...prev,
                stats: y,
              }));
            }}
          >
            <SectionHeader
              chip="Chiffres cles"
              title="MediCare BJ en quelques chiffres"
              subtitle="Notre impact sur le systeme de sante beninois"
              dark
            />
            <View style={styles.grid2}>
              {STATS.map((item) => (
                <View key={item.label} style={styles.statCard}>
                  <View style={styles.statIconWrap}>
                    <MaterialCommunityIcons
                      name={
                        item.icon as React.ComponentProps<
                          typeof MaterialCommunityIcons
                        >["name"]
                      }
                      size={24}
                      color={COLORS.WHITE}
                    />
                  </View>
                  <Text style={styles.statValue}>{item.value}</Text>
                  <Text style={styles.statLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View
            onLayout={(e) => {
              const y = e?.nativeEvent?.layout?.y ?? 0;
              setSectionY((prev) => ({
                ...prev,
                contact: y,
              }));
            }}
          >
            <SectionHeader
              chip="Contactez-nous"
              title="Nous sommes a votre ecoute"
              subtitle="Notre equipe est a votre disposition pour vos questions"
            />

            <View style={styles.contactCard}>
              <Text style={styles.contactTitle}>Envoyez-nous un message</Text>
              <TextInput
                style={styles.input}
                placeholder="Nom complet"
                placeholderTextColor={COLORS.MUTED}
              />
              <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                placeholderTextColor={COLORS.MUTED}
              />
              <TextInput
                style={styles.input}
                placeholder="Telephone"
                keyboardType="phone-pad"
                placeholderTextColor={COLORS.MUTED}
              />
              <TextInput
                style={styles.input}
                placeholder="Sujet"
                placeholderTextColor={COLORS.MUTED}
              />
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Votre message..."
                placeholderTextColor={COLORS.MUTED}
                multiline
                textAlignVertical="top"
              />
              <TouchableOpacity
                style={styles.sendBtn}
                onPress={onContactSubmit}
              >
                <Text style={styles.sendBtnText}>Envoyer le message</Text>
              </TouchableOpacity>

              <View style={styles.contactLinksRow}>
                <SimpleLink
                  icon="phone"
                  label="Appeler"
                  onPress={() => openExternal("tel:+2290156169813")}
                />
                <SimpleLink
                  icon="email-outline"
                  label="Email"
                  onPress={() => openExternal("mailto:contact@medicarebj.com")}
                />
                <SimpleLink
                  icon="whatsapp"
                  label="WhatsApp"
                  onPress={() => openExternal("https://wa.me/2290156169813")}
                />
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerBrand}>MediCare BJ</Text>
            <Text style={styles.footerText}>
              Copyright 2025 MediCare BJ - Tous droits reserves - Cotonou, Benin
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function NavButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.navButton}>
      <Text style={styles.navButtonText}>{label}</Text>
    </TouchableOpacity>
  );
}

function SmallGhostButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.smallGhost} onPress={onPress}>
      <Text style={styles.smallGhostText}>{label}</Text>
    </TouchableOpacity>
  );
}

function SmallPrimaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.smallPrimary} onPress={onPress}>
      <Text style={styles.smallPrimaryText}>{label}</Text>
    </TouchableOpacity>
  );
}

function CircleIconButton({
  icon,
  onPress,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.circleBtn} onPress={onPress}>
      <MaterialCommunityIcons name={icon} size={22} color={COLORS.WHITE} />
    </TouchableOpacity>
  );
}

function QuickBadge({
  icon,
  title,
  desc,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  title: string;
  desc: string;
}) {
  return (
    <View style={styles.quickCard}>
      <View style={styles.quickIcon}>
        <MaterialCommunityIcons name={icon} size={18} color={COLORS.WHITE} />
      </View>
      <Text style={styles.quickTitle}>{title}</Text>
      <Text style={styles.quickDesc}>{desc}</Text>
    </View>
  );
}

function SectionHeader({
  chip,
  title,
  subtitle,
  dark,
}: {
  chip: string;
  title: string;
  subtitle: string;
  dark?: boolean;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={[styles.chip, dark && styles.chipDark]}>
        <Text style={[styles.chipText, dark && styles.chipTextDark]}>
          {chip}
        </Text>
      </View>
      <Text style={[styles.sectionTitle, dark && styles.sectionTitleDark]}>
        {title}
      </Text>
      <Text
        style={[styles.sectionSubtitle, dark && styles.sectionSubtitleDark]}
      >
        {subtitle}
      </Text>
    </View>
  );
}

function InfoCardView({ item }: { item: InfoCard }) {
  return (
    <View style={styles.infoCard}>
      <View style={[styles.infoIconWrap, { backgroundColor: item.color }]}>
        <MaterialCommunityIcons
          name={item.icon}
          size={21}
          color={COLORS.WHITE}
        />
      </View>
      <Text style={styles.infoTitle}>{item.title}</Text>
      <Text style={styles.infoDesc}>{item.desc}</Text>
    </View>
  );
}

function ServiceCard({ item }: { item: InfoCard }) {
  return (
    <View style={styles.serviceCard}>
      <View style={[styles.serviceIcon, { backgroundColor: item.color }]}>
        <MaterialCommunityIcons
          name={item.icon}
          size={24}
          color={COLORS.WHITE}
        />
      </View>
      <Text style={styles.serviceTitle}>{item.title}</Text>
      <Text style={styles.serviceDesc}>{item.desc}</Text>
      <View style={styles.learnMoreRow}>
        <Text style={styles.learnMore}>En savoir plus</Text>
        <MaterialCommunityIcons
          name="arrow-right"
          size={14}
          color={COLORS.WHITE}
        />
      </View>
    </View>
  );
}

function AudienceCard({ item }: { item: InfoCard }) {
  return (
    <View style={styles.audienceCard}>
      <View style={[styles.audienceTop, { backgroundColor: item.color }]}>
        <MaterialCommunityIcons
          name={item.icon}
          size={24}
          color={COLORS.WHITE}
        />
        <Text style={styles.audienceTitle}>{item.title}</Text>
      </View>
      <Text style={styles.audienceDesc}>{item.desc}</Text>
    </View>
  );
}

function SimpleLink({
  icon,
  label,
  onPress,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.simpleLink} onPress={onPress}>
      <MaterialCommunityIcons name={icon} size={17} color={COLORS.BLUE_700} />
      <Text style={styles.simpleLinkText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.BLUE_50,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  headerWrap: {
    backgroundColor: "rgba(255,255,255,0.96)",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  header: {
    paddingVertical: 10,
    gap: 8,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.BLUE_100,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  logoCross: {
    color: COLORS.BLUE_700,
    fontWeight: "800",
  },
  brand: {
    color: COLORS.BLUE_900,
    fontWeight: "800",
    fontSize: 16,
  },
  navRow: {
    gap: 8,
    paddingVertical: 2,
  },
  navButton: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.WHITE,
  },
  navButtonText: {
    color: COLORS.BLUE_700,
    fontWeight: "600",
    fontSize: 12,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  smallGhost: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },
  smallGhostText: {
    color: COLORS.BLUE_700,
    fontWeight: "600",
    fontSize: 12,
  },
  smallPrimary: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.BLUE_700,
  },
  smallPrimaryText: {
    color: COLORS.WHITE,
    fontWeight: "700",
    fontSize: 12,
  },

  heroWrap: {
    marginTop: 14,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: COLORS.BLUE_900,
  },
  slide: {
    height: 390,
  },
  slideImage: {
    flex: 1,
    justifyContent: "flex-end",
  },
  slideImageStyle: {
    opacity: 0.96,
  },
  slideOverlay: {
    backgroundColor: "rgba(13,45,78,0.62)",
    padding: 18,
    minHeight: 220,
    justifyContent: "flex-end",
  },

  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.18)",
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 10,
  },

  slideTitle: {
    color: COLORS.WHITE,
    fontWeight: "800",
    fontSize: 30,
    lineHeight: 35,
  },

  slideSubtitle: {
    color: "rgba(255,255,255,0.92)",
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
  },

  slideActions: {
    marginTop: 14,
    gap: 10,
  },

  heroPrimaryBtn: {
    backgroundColor: COLORS.BLUE_600,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },

  heroPrimaryText: {
    color: COLORS.WHITE,
    fontWeight: "700",
    fontSize: 14,
  },

  heroOutlineBtn: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },

  heroOutlineText: {
    color: COLORS.WHITE,
    fontWeight: "700",
    fontSize: 14,
  },

  carouselControls: {
    position: "absolute",
    top: "45%",
    left: 8,
    right: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },

  dotsRow: {
    position: "absolute",
    bottom: 8,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    paddingBottom: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.38)",
  },

  dotActive: {
    width: 22,
    backgroundColor: COLORS.WHITE,
  },

  /* =========================
     🔥 QUICK GRID (2 colonnes)
  ========================== */
  quickGrid: {
    marginTop: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },

  quickCard: {
    width: "48%",
    backgroundColor: COLORS.WHITE,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },

  quickIcon: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: COLORS.BLUE_700,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  quickTitle: {
    color: COLORS.TEXT,
    fontWeight: "700",
    fontSize: 15,
  },

  quickDesc: {
    color: COLORS.MUTED,
    marginTop: 4,
    fontSize: 12,
  },

  sectionHeader: {
    marginTop: 22,
    marginBottom: 12,
    alignItems: "center",
    gap: 7,
  },

  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: COLORS.BLUE_100,
  },

  chipDark: {
    backgroundColor: "rgba(255,255,255,0.12)",
  },

  chipText: {
    color: COLORS.BLUE_700,
    fontWeight: "700",
    fontSize: 12,
  },

  chipTextDark: {
    color: COLORS.WHITE,
  },

  sectionTitle: {
    color: COLORS.BLUE_900,
    fontWeight: "800",
    textAlign: "center",
    fontSize: 24,
  },

  sectionTitleDark: {
    color: COLORS.WHITE,
  },

  sectionSubtitle: {
    color: COLORS.MUTED,
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 520,
  },

  sectionSubtitleDark: {
    color: "rgba(255,255,255,0.85)",
  },

  /* =========================
     🔥 FEATURES + SERVICES GRID
     (2 cartes par ligne)
  ========================== */
  grid2: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },

  infoCard: {
    width: "48%",
    backgroundColor: COLORS.WHITE,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    padding: 14,
  },

  infoIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  infoTitle: {
    color: COLORS.BLUE_900,
    fontWeight: "700",
    fontSize: 16,
  },

  infoDesc: {
    color: COLORS.MUTED,
    marginTop: 5,
    fontSize: 13,
    lineHeight: 19,
  },

  darkSection: {
    backgroundColor: COLORS.BLUE_800,
    borderRadius: 18,
    marginTop: 22,
    padding: 12,
  },

  serviceCard: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.09)",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  serviceIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  serviceTitle: {
    color: COLORS.WHITE,
    fontWeight: "700",
    fontSize: 16,
  },

  serviceDesc: {
    color: "rgba(255,255,255,0.85)",
    marginTop: 6,
    fontSize: 13,
    lineHeight: 19,
  },

  learnMoreRow: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  learnMore: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: "700",
  },

  /* ===== reste inchangé ===== */
  audienceCard: {
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 14,
    overflow: "hidden",
  },

  audienceTop: {
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  audienceTitle: {
    color: COLORS.WHITE,
    fontSize: 18,
    fontWeight: "800",
  },

  audienceDesc: {
    color: COLORS.MUTED,
    padding: 14,
    paddingTop: 10,
    fontSize: 13,
    lineHeight: 19,
  },

  statsSection: {
    backgroundColor: COLORS.BLUE_700,
    marginTop: 22,
    borderRadius: 18,
    padding: 12,
  },

  statCard: {
    alignItems: "center",
    paddingVertical: 8,
  },

  statIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  statValue: {
    color: COLORS.WHITE,
    fontWeight: "800",
    fontSize: 30,
  },

  statLabel: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 13,
    textAlign: "center",
    marginTop: 2,
  },

  contactCard: {
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },

  contactTitle: {
    color: COLORS.BLUE_900,
    fontWeight: "800",
    fontSize: 20,
    marginBottom: 4,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: COLORS.TEXT,
    backgroundColor: "#FCFEFF",
  },

  textArea: {
    minHeight: 110,
  },

  sendBtn: {
    marginTop: 4,
    backgroundColor: COLORS.BLUE_700,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },

  sendBtnText: {
    color: COLORS.WHITE,
    fontWeight: "700",
    fontSize: 15,
  },

  contactLinksRow: {
    marginTop: 6,
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },

  simpleLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    backgroundColor: COLORS.BLUE_50,
  },

  simpleLinkText: {
    color: COLORS.BLUE_700,
    fontSize: 12,
    fontWeight: "700",
  },

  footer: {
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER,
    paddingTop: 16,
    alignItems: "center",
    gap: 4,
  },

  footerBrand: {
    color: COLORS.BLUE_900,
    fontWeight: "800",
    fontSize: 15,
  },

  footerText: {
    color: COLORS.MUTED,
    fontSize: 12,
    textAlign: "center",
  },
});
