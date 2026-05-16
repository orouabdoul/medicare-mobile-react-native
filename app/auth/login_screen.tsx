import { useRouter } from "expo-router";
import { ArrowRight, ShieldCheck, Stethoscope, User } from "lucide-react-native";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";
import { useAlert } from "../../contexts/AlertContext";
import { useResponsiveLayout } from "../../hooks/use-responsive-layout";
import { COLORS } from "../../theme/colors";

const DEMO_PASSWORD = "demo";

export default function LoginScreen() {
  const router = useRouter();
  const alert = useAlert();
  const { 
    contentWidth, 
    horizontalPadding, 
    verticalPadding,
    isTablet, 
    isSmall,
    spacing, 
    typography, 
    borderRadius,
    componentHeights,
    iconSizes,
  } = useResponsiveLayout();

  const [email, setEmail] = useState("patient@demo");
  const [password, setPassword] = useState(DEMO_PASSWORD);

  const submit = () => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      alert.showError("Erreur", "Veuillez remplir l'email et le mot de passe.");
      return;
    }

    // Simulation de connexion (logique adaptée du snippet web)
    // En production, on utiliserait useAuth() et login(email, password)
    if (cleanPassword !== DEMO_PASSWORD) {
      alert.showError("Connexion impossible", "Mot de passe invalide.");
      return;
    }

    alert.showSuccess("Connexion réussie", "Bienvenue sur MediCare BJ.");

    const dest = cleanEmail.includes("medecin") ? "/medecin"
      : cleanEmail.includes("admin") ? "/admin"
      : "/patient";

    router.replace(dest as any);
  };

  const fillDemo = (role: "patient" | "medecin" | "admin") => {
    setEmail(`${role}@demo`);
    setPassword(DEMO_PASSWORD);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: COLORS.BG }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={[
          styles.page,
          { 
            paddingHorizontal: horizontalPadding, 
            paddingVertical: verticalPadding,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.shell,
            {
              width: '100%',
              maxWidth: isTablet ? 980 : contentWidth,
              flexDirection: isTablet ? "row" : "column",
              borderRadius: borderRadius.xl,
            },
          ]}
        >
          {/* Colonne Formulaire */}
          <View style={[
            styles.formPane, 
            { 
              paddingHorizontal: isTablet ? spacing.xxxl : spacing.lg,
              paddingVertical: isTablet ? spacing.xxxl : spacing.xl,
            }
          ]}>
            <View style={[styles.logoRow, { marginBottom: spacing.md }]}>
              <View style={[
                styles.logoCircle,
                {
                  width: isSmall ? 30 : 34,
                  height: isSmall ? 30 : 34,
                  borderRadius: isSmall ? 15 : 17,
                  backgroundColor: COLORS.PRIMARY_SOFT,
                  marginRight: spacing.sm,
                }
              ]}>
                <Text style={[
                  styles.logoCross,
                  { 
                    color: COLORS.PRIMARY,
                    fontSize: isSmall ? typography.body : typography.bodyLarge,
                  }
                ]}>✚</Text>
              </View>
              <Text style={[
                styles.logoText,
                { 
                  color: COLORS.PRIMARY,
                  fontSize: typography.button,
                }
              ]}>MediCare BJ</Text>
            </View>

            <Text style={[
              styles.title,
              { 
                color: COLORS.TEXT,
                fontSize: isSmall ? typography.h3 : typography.h2,
              }
            ]}>Bienvenue</Text>
            <Text style={[
              styles.subtitle,
              { 
                color: COLORS.TEXT_MUTED,
                fontSize: typography.bodySmall,
                marginTop: spacing.xs,
              }
            ]}>
              Connectez-vous à votre carnet de soins.
            </Text>

            <View style={[styles.form, { marginTop: spacing.xl, gap: spacing.md }]}>
              <View>
                <Text style={[
                  styles.label,
                  { 
                    color: COLORS.TEXT,
                    fontSize: typography.bodySmall,
                    marginBottom: spacing.xs,
                  }
                ]}>Email</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      borderColor: COLORS.BORDER,
                      backgroundColor: COLORS.WHITE,
                      borderRadius: borderRadius.md,
                      paddingHorizontal: spacing.md,
                      height: componentHeights.input,
                      color: COLORS.TEXT,
                      fontSize: typography.body,
                    }
                  ]}
                  placeholder="vous@email.com"
                  placeholderTextColor={COLORS.TEXT_MUTED}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View>
                <View style={[
                  styles.passwordHeader,
                  { marginBottom: spacing.xs }
                ]}>
                  <Text style={[
                    styles.label,
                    { 
                      color: COLORS.TEXT,
                      fontSize: typography.bodySmall,
                    }
                  ]}>Mot de passe</Text>
                  <Pressable>
                    <Text style={[
                      styles.forgot,
                      { 
                        fontSize: typography.caption,
                        color: COLORS.PRIMARY,
                      }
                    ]}>Oublié ?</Text>
                  </Pressable>
                </View>
                <TextInput
                  style={[
                    styles.input,
                    {
                      borderColor: COLORS.BORDER,
                      backgroundColor: COLORS.WHITE,
                      borderRadius: borderRadius.md,
                      paddingHorizontal: spacing.md,
                      height: componentHeights.input,
                      color: COLORS.TEXT,
                      fontSize: typography.body,
                    }
                  ]}
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              <TouchableOpacity
                style={[
                  styles.submitButton,
                  {
                    backgroundColor: COLORS.PRIMARY,
                    borderRadius: borderRadius.md,
                    height: componentHeights.button,
                    gap: spacing.sm,
                  }
                ]}
                activeOpacity={0.9}
                onPress={submit}
              >
                <Text style={[
                  styles.submitText,
                  { 
                    color: COLORS.WHITE,
                    fontSize: typography.button,
                  }
                ]}>Se connecter</Text>
                <ArrowRight color={COLORS.WHITE} size={iconSizes.sm} />
              </TouchableOpacity>
            </View>

            <Text style={[
              styles.registerPrompt,
              { 
                marginTop: spacing.lg,
                fontSize: typography.bodySmall,
                color: COLORS.TEXT_MUTED,
              }
            ]}>
              Pas encore de compte ?{" "}
              <Text
                style={[styles.registerLink, { color: COLORS.PRIMARY }]}
                onPress={() => router.push("/auth/register_screen")}
              >
                S'inscrire
              </Text>
            </Text>

            <View style={[
              styles.demoCard,
              {
                marginTop: spacing.lg,
                borderColor: COLORS.BORDER,
                borderRadius: borderRadius.lg,
                padding: spacing.md,
              }
            ]}>
              <Text style={[
                styles.demoTitle,
                { 
                  color: COLORS.TEXT_MUTED,
                  fontSize: typography.caption,
                  marginBottom: spacing.sm,
                }
              ]}>COMPTES DÉMO</Text>

              <View style={[styles.demoGrid, { gap: spacing.sm }]}>
                <DemoBtn
                  icon={User}
                  label="Patient"
                  onPress={() => fillDemo("patient")}
                  spacing={spacing}
                  borderRadius={borderRadius}
                  typography={typography}
                  iconSize={iconSizes.sm}
                />
                <DemoBtn
                  icon={Stethoscope}
                  label="Médecin"
                  onPress={() => fillDemo("medecin")}
                  spacing={spacing}
                  borderRadius={borderRadius}
                  typography={typography}
                  iconSize={iconSizes.sm}
                />
                <DemoBtn
                  icon={ShieldCheck}
                  label="Admin"
                  onPress={() => fillDemo("admin")}
                  spacing={spacing}
                  borderRadius={borderRadius}
                  typography={typography}
                  iconSize={iconSizes.sm}
                />
              </View>
            </View>
          </View>

          {/* Colonne Illustration (Masquée sur petit mobile si pas tablette) */}
          {isTablet && (
            <View style={[
              styles.illustrationPane,
              {
                backgroundColor: COLORS.PRIMARY_DARK,
                padding: spacing.xxl,
              }
            ]}>
              <View style={styles.dotPattern} />

              <View style={styles.illustrationContent}>
                <View style={[styles.svgWrap, { marginBottom: spacing.lg }]}>
                  <View style={styles.glowLeft} />
                  <View style={styles.glowRight} />

                  <Svg width={220} height={220} viewBox="0 0 400 400">
                    <Circle
                      cx="200"
                      cy="200"
                      r="180"
                      fill="#FFFFFF"
                      opacity={0.1}
                    />
                    <Circle
                      cx="200"
                      cy="200"
                      r="140"
                      fill="#FFFFFF"
                      opacity={0.15}
                    />

                    <Rect
                      x="185"
                      y="140"
                      width="30"
                      height="120"
                      rx="8"
                      fill="#FFFFFF"
                    />
                    <Rect
                      x="140"
                      y="185"
                      width="120"
                      height="30"
                      rx="8"
                      fill="#FFFFFF"
                    />
                    <Circle cx="200" cy="200" r="28" fill={COLORS.PRIMARY} />
                    <Path
                      d="M190 200 L196 206 L210 192"
                      stroke="#FFFFFF"
                      strokeWidth={4}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <Circle
                      cx="80"
                      cy="100"
                      r="10"
                      fill="#FFFFFF"
                      opacity={0.4}
                    />
                    <Circle
                      cx="320"
                      cy="120"
                      r="8"
                      fill="#FFFFFF"
                      opacity={0.4}
                    />
                    <Circle
                      cx="100"
                      cy="300"
                      r="9"
                      fill="#FFFFFF"
                      opacity={0.4}
                    />
                    <Circle
                      cx="300"
                      cy="280"
                      r="11"
                      fill="#FFFFFF"
                      opacity={0.4}
                    />

                    <Line
                      x1="80"
                      y1="100"
                      x2="140"
                      y2="140"
                      stroke="#FFFFFF"
                      strokeWidth={2}
                      opacity={0.2}
                      strokeDasharray="4 4"
                    />
                    <Line
                      x1="320"
                      y1="120"
                      x2="260"
                      y2="160"
                      stroke="#FFFFFF"
                      strokeWidth={2}
                      opacity={0.2}
                      strokeDasharray="4 4"
                    />
                  </Svg>
                </View>

                <Text style={[
                  styles.heroTitle,
                  { 
                    color: COLORS.WHITE,
                    fontSize: typography.h3,
                  }
                ]}>Votre santé, simplifiée.</Text>
                <Text style={[
                  styles.heroText,
                  { 
                    marginTop: spacing.sm,
                    fontSize: typography.bodySmall,
                  }
                ]}>
                  Un dossier médical sécurisé, accessible partout, partagé en un
                  scan.
                </Text>

                <View style={[
                  styles.badgesRow,
                  { 
                    marginTop: spacing.lg,
                    gap: spacing.sm,
                  }
                ]}>
                  <Badge 
                    icon={ShieldCheck} 
                    label="Sécurisé" 
                    spacing={spacing}
                    typography={typography}
                    iconSize={iconSizes.xs}
                  />
                  <Badge 
                    icon={Stethoscope} 
                    label="Professionnel" 
                    spacing={spacing}
                    typography={typography}
                    iconSize={iconSizes.xs}
                  />
                  <Badge 
                    icon="cellphone" 
                    label="Mobile" 
                    spacing={spacing}
                    typography={typography}
                    iconSize={iconSizes.xs}
                  />
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function DemoBtn({
  icon: Icon,
  label,
  onPress,
  spacing,
  borderRadius,
  typography,
  iconSize,
}: {
  icon: any;
  label: string;
  onPress: () => void;
  spacing: any;
  borderRadius: any;
  typography: any;
  iconSize: number;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.demoBtn,
        {
          borderColor: COLORS.BORDER,
          borderRadius: borderRadius.md,
          paddingVertical: spacing.sm,
          gap: spacing.xs,
          backgroundColor: COLORS.BG_LIGHT,
        }
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Icon size={iconSize} color={COLORS.PRIMARY} />
      <Text style={[
        styles.demoBtnLabel,
        { 
          fontSize: typography.caption,
          color: COLORS.TEXT,
        }
      ]}>{label}</Text>
    </TouchableOpacity>
  );
}

function Badge({
  icon: Icon,
  label,
  spacing,
  typography,
  iconSize,
}: {
  icon: any;
  label: string;
  spacing: any;
  typography: any;
  iconSize: number;
}) {
  return (
    <View style={[
      styles.badge,
      {
        gap: spacing.xs,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
      }
    ]}>
      {typeof Icon === "string" ? (
        <Text style={{ fontSize: iconSize }}>📱</Text>
      ) : (
        <Icon size={iconSize} color={COLORS.WHITE} />
      )}
      <Text style={[
        styles.badgeText,
        { 
          color: COLORS.WHITE,
          fontSize: typography.caption,
        }
      ]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  page: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  shell: {
    backgroundColor: COLORS.CARD,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  formPane: {
    flex: 1,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoCircle: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoCross: {
    fontWeight: "700",
  },
  logoText: {
    fontWeight: "700",
  },
  title: {
    fontWeight: "700",
  },
  subtitle: {
    lineHeight: 18,
  },
  form: {
    width: '100%',
  },
  label: {
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
  },
  passwordHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  forgot: {
    fontWeight: "600",
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: {
    fontWeight: "700",
  },
  registerPrompt: {
    textAlign: "center",
  },
  registerLink: {
    fontWeight: "700",
  },
  demoCard: {
    borderWidth: 1,
    borderStyle: "dashed",
  },
  demoTitle: {
    fontWeight: "700",
    letterSpacing: 1,
  },
  demoGrid: {
    flexDirection: "row",
  },
  demoBtn: {
    flex: 1,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  demoBtnLabel: {
    fontWeight: "600",
  },
  illustrationPane: {
    flex: 1,
    minHeight: 360,
    justifyContent: "center",
    alignItems: "center",
  },
  dotPattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.08,
    backgroundColor: COLORS.PRIMARY,
  },
  illustrationContent: {
    alignItems: "center",
    zIndex: 2,
  },
  svgWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  glowLeft: {
    position: "absolute",
    left: -22,
    top: -22,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  glowRight: {
    position: "absolute",
    right: -22,
    bottom: -22,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  heroTitle: {
    fontWeight: "700",
    textAlign: "center",
  },
  heroText: {
    color: "rgba(255,255,255,0.88)",
    textAlign: "center",
    maxWidth: 320,
    lineHeight: 20,
  },
  badgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 999,
  },
  badgeText: {
    fontWeight: "600",
  },
});
