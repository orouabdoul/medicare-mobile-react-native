import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

import { SafeScreen } from "../../../components/SafeScreen";

type AppointmentStatus = "planifie" | "termine" | "annule";

type Doctor = {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
  hospital: string;
  rating: number;
  online: boolean;
};

type Appointment = {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  reason: string;
  status: AppointmentStatus;
};

const COLORS = {
  primary: "#1A6B8A",
  primarySoft: "#EAF4F7",
  accent: "#F4A836",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
  successSoft: "#E7F8EE",
  successText: "#1F8C53",
  dangerSoft: "#FDEDEC",
  dangerText: "#C0392B",
  pendingSoft: "#FFF6E8",
  pendingText: "#C27A11",
};

const PATIENT_ID = "p1";

const SLOTS = [
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
];

const DOCTORS: Doctor[] = [
  {
    id: "d1",
    firstName: "Kossi",
    lastName: "Aho",
    specialty: "Cardiologie",
    hospital: "CNHU Cotonou",
    rating: 4.8,
    online: true,
  },
  {
    id: "d2",
    firstName: "Miriam",
    lastName: "Houngbo",
    specialty: "M�decine g�n�rale",
    hospital: "Clinique Sainte Claire",
    rating: 4.6,
    online: false,
  },
  {
    id: "d3",
    firstName: "Idriss",
    lastName: "Boco",
    specialty: "Dermatologie",
    hospital: "Centre Houeyiho",
    rating: 4.7,
    online: true,
  },
];

const APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    patientId: PATIENT_ID,
    doctorId: "d1",
    date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    reason: "Suivi tension",
    status: "planifie",
  },
  {
    id: "apt-2",
    patientId: PATIENT_ID,
    doctorId: "d2",
    date: new Date(new Date().setDate(new Date().getDate() + 4)).toISOString(),
    reason: "Contr�le g�n�ral",
    status: "planifie",
  },
  {
    id: "apt-3",
    patientId: PATIENT_ID,
    doctorId: "d3",
    date: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(),
    reason: "Suivi dermatologique",
    status: "termine",
  },
];

export default function AppointmentScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const isTablet = width >= 980;

  const [cursor, setCursor] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [appts, setAppts] = useState(
    APPOINTMENTS.filter((item) => item.patientId === PATIENT_ID),
  );

  const [newOpen, setNewOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [chosenDoctor, setChosenDoctor] = useState<string | null>(null);
  const [chosenDate, setChosenDate] = useState<number | null>(null);
  const [chosenSlot, setChosenSlot] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [rescheduleRdv, setRescheduleRdv] = useState<Appointment | null>(null);
  const [newSlot, setNewSlot] = useState<string | null>(null);

  const monthLabel = cursor.toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  });
  const daysInMonth = new Date(
    cursor.getFullYear(),
    cursor.getMonth() + 1,
    0,
  ).getDate();
  const firstDay =
    (new Date(cursor.getFullYear(), cursor.getMonth(), 1).getDay() + 6) % 7;

  const cells = useMemo(() => {
    const out: (number | null)[] = [];
    for (let i = 0; i < firstDay; i += 1) out.push(null);
    for (let i = 1; i <= daysInMonth; i += 1) out.push(i);
    return out;
  }, [daysInMonth, firstDay]);

  const apptsByDay = useMemo(() => {
    const map = new Map<number, Appointment[]>();

    appts.forEach((item) => {
      const d = new Date(item.date);
      if (
        d.getMonth() === cursor.getMonth() &&
        d.getFullYear() === cursor.getFullYear()
      ) {
        const day = d.getDate();
        const dayList = map.get(day) ?? [];
        map.set(day, [...dayList, item]);
      }
    });

    return map;
  }, [appts, cursor]);

  const upcoming = useMemo(
    () =>
      [...appts]
        .filter(
          (item) =>
            new Date(item.date) >= new Date() && item.status !== "annule",
        )
        .sort((a, b) => +new Date(a.date) - +new Date(b.date)),
    [appts],
  );

  const dayAppts = selectedDay ? (apptsByDay.get(selectedDay) ?? []) : [];

  const resetNewFlow = () => {
    setStep(1);
    setChosenDoctor(null);
    setChosenDate(null);
    setChosenSlot(null);
    setReason("");
  };

  const openNew = (day?: number) => {
    resetNewFlow();
    if (day) setChosenDate(day);
    setNewOpen(true);
  };

  const submitNew = () => {
    if (!chosenDoctor || !chosenDate || !chosenSlot) return;

    const [hours, minutes] = chosenSlot.split(":").map(Number);
    const date = new Date(
      cursor.getFullYear(),
      cursor.getMonth(),
      chosenDate,
      hours,
      minutes,
    );

    const created: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: PATIENT_ID,
      doctorId: chosenDoctor,
      date: date.toISOString(),
      reason: reason.trim() || "Consultation",
      status: "planifie",
    };

    setAppts((current) => [created, ...current]);
    setNewOpen(false);
    resetNewFlow();
    Alert.alert(
      "Rendez-vous envoy�",
      "Vous recevrez une confirmation sous peu.",
    );
  };

  const cancelRdv = (id: string) => {
    setAppts((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: "annule" as const } : item,
      ),
    );
    Alert.alert("Rendez-vous", "Rendez-vous annul�.");
  };

  const openReschedule = (appointment: Appointment) => {
    setRescheduleRdv(appointment);
    setNewSlot(null);
    setRescheduleOpen(true);
  };

  const confirmReschedule = () => {
    if (!rescheduleRdv || !newSlot) return;

    const [hours, minutes] = newSlot.split(":").map(Number);
    const baseDate = new Date(rescheduleRdv.date);
    const updatedDate = new Date(
      baseDate.getFullYear(),
      baseDate.getMonth(),
      baseDate.getDate(),
      hours,
      minutes,
    );

    setAppts((current) =>
      current.map((item) =>
        item.id === rescheduleRdv.id
          ? {
              ...item,
              date: updatedDate.toISOString(),
              status: "planifie" as const,
            }
          : item,
      ),
    );

    setRescheduleOpen(false);
    setRescheduleRdv(null);
    setNewSlot(null);
    Alert.alert("Rendez-vous", `Rendez-vous reprogramm� � ${newSlot}.`);
  };

  const goPrevMonth = () => {
    setCursor(
      (current) => new Date(current.getFullYear(), current.getMonth() - 1, 1),
    );
    setSelectedDay(null);
  };

  const goNextMonth = () => {
    setCursor(
      (current) => new Date(current.getFullYear(), current.getMonth() + 1, 1),
    );
    setSelectedDay(null);
  };

  const selectedDoctor = chosenDoctor ? getDoctor(chosenDoctor) : null;

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, [cursor, selectedDay]);

  return (
    <SafeScreen style={styles.screen} scroll={false}>
      <ScrollView
        ref={scrollRef}
        style={styles.screenScroll}
        contentContainerStyle={styles.screenContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Rendez-vous</Text>
            <Text style={styles.subtitle}>
              G�rez vos consultations et planifiez de nouveaux rendez-vous.
            </Text>
          </View>

          <TouchableOpacity style={styles.newButton} onPress={() => openNew()}>
            <MaterialCommunityIcons name="plus" size={16} color={COLORS.card} />
            <Text style={styles.newButtonText}>Nouveau RDV</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.grid, isTablet && styles.gridTablet]}>
          <View style={[styles.leftCol, isTablet && styles.leftColTablet]}>
            <View style={styles.card}>
              <View style={styles.calendarHeader}>
                <TouchableOpacity
                  style={styles.iconGhostBtn}
                  onPress={goPrevMonth}
                >
                  <MaterialCommunityIcons
                    name="chevron-left"
                    size={18}
                    color={COLORS.text}
                  />
                </TouchableOpacity>

                <Text style={styles.monthTitle}>{monthLabel}</Text>

                <TouchableOpacity
                  style={styles.iconGhostBtn}
                  onPress={goNextMonth}
                >
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={18}
                    color={COLORS.text}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.weekRow}>
                {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(
                  (day) => (
                    <Text key={day} style={styles.weekLabel}>
                      {day}
                    </Text>
                  ),
                )}
              </View>

              <View style={styles.calendarGrid}>
                {cells.map((cell, index) => {
                  if (!cell) {
                    return (
                      <View key={`empty-${index}`} style={styles.emptyCell} />
                    );
                  }

                  const date = new Date(
                    cursor.getFullYear(),
                    cursor.getMonth(),
                    cell,
                  );
                  const isToday =
                    date.toDateString() === new Date().toDateString();
                  const isSelected = cell === selectedDay;
                  const dotCount = Math.min(
                    apptsByDay.get(cell)?.length ?? 0,
                    3,
                  );

                  return (
                    <TouchableOpacity
                      key={`day-${index}`}
                      style={[
                        styles.dayCell,
                        isToday && styles.dayCellToday,
                        isSelected && styles.dayCellSelected,
                      ]}
                      onPress={() =>
                        setSelectedDay((current) =>
                          current === cell ? null : cell,
                        )
                      }
                      activeOpacity={0.85}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          isToday && styles.dayTextToday,
                          isSelected && styles.dayTextSelected,
                        ]}
                      >
                        {cell}
                      </Text>

                      {dotCount > 0 && (
                        <View style={styles.dotsRow}>
                          {Array.from({ length: dotCount }).map(
                            (_, dotIndex) => (
                              <View
                                key={`dot-${dotIndex}`}
                                style={[
                                  styles.dot,
                                  isSelected && {
                                    backgroundColor: COLORS.card,
                                  },
                                ]}
                              />
                            ),
                          )}
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>

              {selectedDay && (
                <View style={styles.dayPanel}>
                  <View style={styles.dayPanelHeader}>
                    <Text style={styles.dayPanelTitle}>
                      {new Date(
                        cursor.getFullYear(),
                        cursor.getMonth(),
                        selectedDay,
                      ).toLocaleDateString("fr-FR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}
                    </Text>

                    <TouchableOpacity
                      style={styles.smallOutlineBtn}
                      onPress={() => openNew(selectedDay)}
                    >
                      <MaterialCommunityIcons
                        name="plus"
                        size={12}
                        color={COLORS.primary}
                      />
                      <Text style={styles.smallOutlineText}>RDV ce jour</Text>
                    </TouchableOpacity>
                  </View>

                  {dayAppts.length === 0 ? (
                    <Text style={styles.emptyText}>
                      Aucun rendez-vous ce jour.
                    </Text>
                  ) : (
                    dayAppts.map((item) => {
                      const doctor = getDoctor(item.doctorId);
                      return (
                        <View key={item.id} style={styles.dayApptItem}>
                          <View style={styles.avatarSm}>
                            <Text style={styles.avatarSmText}>
                              {doctor.firstName[0]}
                              {doctor.lastName[0]}
                            </Text>
                          </View>

                          <View style={{ flex: 1 }}>
                            <Text style={styles.dayApptDoctor}>
                              Dr. {doctor.lastName}
                            </Text>
                            <Text style={styles.dayApptMeta}>
                              {new Date(item.date).toLocaleTimeString("fr-FR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                              {" � "}
                              {item.reason}
                            </Text>
                          </View>

                          <StatusPill status={item.status} />
                        </View>
                      );
                    })
                  )}
                </View>
              )}
            </View>
          </View>

          <View style={[styles.rightCol, isTablet && styles.rightColTablet]}>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Prochains rendez-vous</Text>

              {upcoming.length === 0 ? (
                <Text style={styles.emptyText}>Aucun rendez-vous � venir.</Text>
              ) : (
                upcoming.map((item) => {
                  const doctor = getDoctor(item.doctorId);
                  return (
                    <View key={item.id} style={styles.upcomingItem}>
                      <View style={styles.upcomingTop}>
                        <View style={styles.avatarSm}>
                          <Text style={styles.avatarSmText}>
                            {doctor.firstName[0]}
                            {doctor.lastName[0]}
                          </Text>
                        </View>

                        <View style={{ flex: 1 }}>
                          <Text style={styles.upcomingDoctor}>
                            Dr. {doctor.firstName} {doctor.lastName}
                          </Text>
                          <Text style={styles.upcomingSpecialty}>
                            {doctor.specialty}
                          </Text>
                          <Text style={styles.upcomingDate}>
                            {new Date(item.date).toLocaleDateString("fr-FR", {
                              dateStyle: "medium",
                            })}
                            {" � "}
                            {new Date(item.date).toLocaleTimeString("fr-FR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </Text>
                        </View>

                        <StatusPill status={item.status} />
                      </View>

                      <View style={styles.upcomingActions}>
                        <TouchableOpacity
                          style={styles.smallOutlineBtn}
                          onPress={() => openReschedule(item)}
                        >
                          <Text style={styles.smallOutlineText}>
                            Reprogrammer
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={styles.cancelBtn}
                          onPress={() => cancelRdv(item.id)}
                        >
                          <Text style={styles.cancelBtnText}>Annuler</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })
              )}
            </View>
          </View>
        </View>

        <Modal
          visible={newOpen}
          transparent
          animationType="fade"
          onRequestClose={() => {
            setNewOpen(false);
            resetNewFlow();
          }}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Nouveau rendez-vous</Text>
                <TouchableOpacity
                  onPress={() => {
                    setNewOpen(false);
                    resetNewFlow();
                  }}
                >
                  <MaterialCommunityIcons
                    name="close"
                    size={20}
                    color={COLORS.text}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.stepperRow}>
                {[1, 2, 3].map((value) => (
                  <View key={value} style={styles.stepItem}>
                    <View
                      style={[
                        styles.stepBadge,
                        step >= value && styles.stepBadgeActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.stepText,
                          step >= value && styles.stepTextActive,
                        ]}
                      >
                        {value}
                      </Text>
                    </View>
                    {value < 3 && (
                      <View
                        style={[
                          styles.stepLine,
                          step > value && styles.stepLineActive,
                        ]}
                      />
                    )}
                  </View>
                ))}
              </View>

              {step === 1 && (
                <ScrollView style={{ maxHeight: 320 }}>
                  {DOCTORS.map((doctor) => (
                    <TouchableOpacity
                      key={doctor.id}
                      style={[
                        styles.doctorCard,
                        chosenDoctor === doctor.id && styles.doctorCardActive,
                      ]}
                      onPress={() => {
                        setChosenDoctor(doctor.id);
                        setStep(2);
                      }}
                    >
                      <View style={styles.avatarSm}>
                        <Text style={styles.avatarSmText}>
                          {doctor.firstName[0]}
                          {doctor.lastName[0]}
                        </Text>
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text style={styles.doctorName}>
                          Dr. {doctor.firstName} {doctor.lastName}
                        </Text>
                        <Text style={styles.doctorMeta}>
                          {doctor.specialty}
                          {" � "}
                          {doctor.hospital}
                        </Text>
                      </View>

                      <View style={styles.ratingPill}>
                        <MaterialCommunityIcons
                          name="star"
                          size={12}
                          color={COLORS.accent}
                        />
                        <Text style={styles.ratingText}>{doctor.rating}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}

              {step === 2 && (
                <>
                  <Text style={styles.modalSectionTitle}>
                    Choisissez un jour
                  </Text>
                  <View style={styles.calendarGridMini}>
                    {cells.map((cell, index) => {
                      if (!cell) {
                        return (
                          <View
                            key={`mini-empty-${index}`}
                            style={styles.emptyCellMini}
                          />
                        );
                      }

                      const date = new Date(
                        cursor.getFullYear(),
                        cursor.getMonth(),
                        cell,
                      );
                      const isPast =
                        date < new Date(new Date().setHours(0, 0, 0, 0));
                      const isPicked = chosenDate === cell;

                      return (
                        <TouchableOpacity
                          key={`mini-${index}`}
                          disabled={isPast}
                          style={[
                            styles.miniDayCell,
                            isPast && styles.miniDayCellDisabled,
                            isPicked && styles.miniDayCellSelected,
                          ]}
                          onPress={() => {
                            if (!isPast) setChosenDate(cell);
                          }}
                        >
                          <Text
                            style={[
                              styles.miniDayText,
                              isPicked && styles.miniDayTextSelected,
                            ]}
                          >
                            {cell}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {!!chosenDate && (
                    <>
                      <Text
                        style={[styles.modalSectionTitle, { marginTop: 10 }]}
                      >
                        Cr�neaux
                      </Text>
                      <View style={styles.slotsGrid}>
                        {SLOTS.map((slot) => (
                          <TouchableOpacity
                            key={slot}
                            style={[
                              styles.slotBtn,
                              chosenSlot === slot && styles.slotBtnActive,
                            ]}
                            onPress={() => setChosenSlot(slot)}
                          >
                            <Text
                              style={[
                                styles.slotText,
                                chosenSlot === slot && styles.slotTextActive,
                              ]}
                            >
                              {slot}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </>
                  )}

                  <View style={styles.modalActionsRow}>
                    <TouchableOpacity
                      style={styles.ghostBtn}
                      onPress={() => setStep(1)}
                    >
                      <Text style={styles.ghostBtnText}>Pr�c�dent</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.primaryBtn,
                        (!chosenDate || !chosenSlot) && styles.btnDisabled,
                      ]}
                      onPress={() => setStep(3)}
                      disabled={!chosenDate || !chosenSlot}
                    >
                      <Text style={styles.primaryBtnText}>Suivant</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}

              {step === 3 && (
                <>
                  <Text style={styles.modalSectionTitle}>
                    Motif de consultation
                  </Text>
                  <TextInput
                    value={reason}
                    onChangeText={setReason}
                    placeholder="Ex. Suivi tension, douleurs, contr�le"
                    placeholderTextColor={COLORS.muted}
                    multiline
                    style={styles.reasonInput}
                  />

                  <View style={styles.summaryBox}>
                    <Text style={styles.summaryLine}>
                      Dr. {selectedDoctor?.lastName} �{" "}
                      {selectedDoctor?.specialty}
                    </Text>
                    <Text style={styles.summaryLineMuted}>
                      {chosenDate
                        ? new Date(
                            cursor.getFullYear(),
                            cursor.getMonth(),
                            chosenDate,
                          ).toLocaleDateString("fr-FR", { dateStyle: "long" })
                        : ""}
                      {" � "}
                      {chosenSlot}
                    </Text>
                  </View>

                  <View style={styles.modalActionsRow}>
                    <TouchableOpacity
                      style={styles.ghostBtn}
                      onPress={() => setStep(2)}
                    >
                      <Text style={styles.ghostBtnText}>Pr�c�dent</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={submitNew}
                    >
                      <Text style={styles.primaryBtnText}>Confirmer</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          </View>
        </Modal>

        <Modal
          visible={rescheduleOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setRescheduleOpen(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCardSmall}>
              <Text style={styles.modalTitle}>Reprogrammer le rendez-vous</Text>

              {rescheduleRdv && (
                <View style={styles.rescheduleInfo}>
                  <Text style={styles.rescheduleDoctor}>
                    Dr. {getDoctor(rescheduleRdv.doctorId).lastName}
                  </Text>
                  <Text style={styles.rescheduleReason}>
                    {rescheduleRdv.reason}
                  </Text>
                  <Text style={styles.rescheduleCurrent}>
                    Actuel:{" "}
                    {new Date(rescheduleRdv.date).toLocaleDateString("fr-FR", {
                      dateStyle: "medium",
                    })}
                    {" � "}
                    {new Date(rescheduleRdv.date).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </View>
              )}

              <Text style={styles.modalSectionTitle}>Nouveau cr�neau</Text>
              <View style={styles.slotsGrid}>
                {SLOTS.map((slot) => (
                  <TouchableOpacity
                    key={`res-${slot}`}
                    style={[
                      styles.slotBtn,
                      newSlot === slot && styles.slotBtnActive,
                    ]}
                    onPress={() => setNewSlot(slot)}
                  >
                    <Text
                      style={[
                        styles.slotText,
                        newSlot === slot && styles.slotTextActive,
                      ]}
                    >
                      {slot}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.modalActionsRow}>
                <TouchableOpacity
                  style={styles.ghostBtn}
                  onPress={() => {
                    setRescheduleOpen(false);
                    setRescheduleRdv(null);
                    setNewSlot(null);
                  }}
                >
                  <Text style={styles.ghostBtnText}>Annuler</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.primaryBtn, !newSlot && styles.btnDisabled]}
                  onPress={confirmReschedule}
                  disabled={!newSlot}
                >
                  <Text style={styles.primaryBtnText}>Confirmer</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeScreen>
  );
}

function getDoctor(id: string) {
  const doctor = DOCTORS.find((item) => item.id === id);
  if (!doctor) return DOCTORS[0];
  return doctor;
}

function StatusPill({ status }: { status: AppointmentStatus }) {
  const tone =
    status === "planifie"
      ? { bg: COLORS.pendingSoft, text: COLORS.pendingText, label: "Planifi�" }
      : status === "termine"
        ? { bg: COLORS.successSoft, text: COLORS.successText, label: "Termin�" }
        : { bg: COLORS.dangerSoft, text: COLORS.dangerText, label: "Annul�" };

  return (
    <View style={[styles.statusPill, { backgroundColor: tone.bg }]}>
      <Text style={[styles.statusText, { color: tone.text }]}>
        {tone.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  screenScroll: {
    flex: 1,
    alignSelf: "stretch",
  },
  screenContent: {
    padding: 14,
    paddingBottom: 28,
    gap: 12,
    alignItems: "stretch",
  },
  content: {
    padding: 14,
    paddingBottom: 28,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  newButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  newButtonText: {
    color: COLORS.card,
    fontSize: 12,
    fontWeight: "700",
  },
  grid: {
    marginTop: 12,
    gap: 12,
  },
  gridTablet: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  leftCol: {
    width: "100%",
  },
  leftColTablet: {
    flex: 3,
  },
  rightCol: {
    width: "100%",
  },
  rightColTablet: {
    flex: 2,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconGhostBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primarySoft,
  },
  monthTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
    textTransform: "capitalize",
  },
  weekRow: {
    flexDirection: "row",
    marginTop: 12,
    marginBottom: 6,
  },
  weekLabel: {
    flex: 1,
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  dayCell: {
    width: "13.2%",
    aspectRatio: 1,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F1F5F9",
  },
  dayCellToday: {
    backgroundColor: COLORS.primarySoft,
  },
  dayCellSelected: {
    backgroundColor: COLORS.primary,
  },
  dayText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
  },
  dayTextToday: {
    color: COLORS.primary,
  },
  dayTextSelected: {
    color: COLORS.card,
  },
  dotsRow: {
    position: "absolute",
    bottom: 4,
    flexDirection: "row",
    gap: 3,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.accent,
  },
  emptyCell: {
    width: "13.2%",
    aspectRatio: 1,
  },
  dayPanel: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  dayPanelHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 8,
  },
  dayPanelTitle: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  dayApptItem: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 10,
    gap: 8,
    marginBottom: 8,
  },
  avatarSm: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarSmText: {
    color: COLORS.card,
    fontSize: 11,
    fontWeight: "800",
  },
  dayApptDoctor: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
  },
  dayApptMeta: {
    marginTop: 1,
    color: COLORS.muted,
    fontSize: 11,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 10,
  },
  upcomingItem: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  upcomingTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  upcomingDoctor: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
  },
  upcomingSpecialty: {
    marginTop: 1,
    color: COLORS.muted,
    fontSize: 11,
  },
  upcomingDate: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "600",
  },
  upcomingActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: 10,
  },
  smallOutlineBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  smallOutlineText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  cancelBtn: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: COLORS.dangerSoft,
  },
  cancelBtnText: {
    color: COLORS.dangerText,
    fontSize: 11,
    fontWeight: "700",
  },
  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(17, 24, 39, 0.5)",
    justifyContent: "center",
    padding: 16,
  },
  modalCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    maxHeight: "92%",
  },
  modalCardSmall: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  stepItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEF2F7",
  },
  stepBadgeActive: {
    backgroundColor: COLORS.primary,
  },
  stepText: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "800",
  },
  stepTextActive: {
    color: COLORS.card,
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#EEF2F7",
    marginLeft: 6,
    marginRight: 6,
  },
  stepLineActive: {
    backgroundColor: COLORS.primary,
  },
  doctorCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
  },
  doctorCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  doctorName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
  },
  doctorMeta: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 11,
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "700",
  },
  modalSectionTitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },
  calendarGridMini: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  miniDayCell: {
    width: "13.2%",
    aspectRatio: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  miniDayCellDisabled: {
    opacity: 0.35,
  },
  miniDayCellSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  miniDayText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
  },
  miniDayTextSelected: {
    color: COLORS.card,
  },
  emptyCellMini: {
    width: "13.2%",
    aspectRatio: 1,
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  slotBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  slotBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  slotText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
  },
  slotTextActive: {
    color: COLORS.card,
  },
  reasonInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    minHeight: 86,
    textAlignVertical: "top",
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: COLORS.text,
    fontSize: 13,
  },
  summaryBox: {
    marginTop: 10,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    padding: 10,
  },
  summaryLine: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
  },
  summaryLineMuted: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 12,
  },
  modalActionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: 12,
  },
  ghostBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  ghostBtnText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  primaryBtnText: {
    color: COLORS.card,
    fontSize: 12,
    fontWeight: "700",
  },
  btnDisabled: {
    opacity: 0.45,
  },
  rescheduleInfo: {
    borderRadius: 12,
    backgroundColor: "#F7FAFC",
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  rescheduleDoctor: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
  },
  rescheduleReason: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 12,
  },
  rescheduleCurrent: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "600",
  },
});
