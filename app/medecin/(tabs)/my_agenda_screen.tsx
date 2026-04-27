import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

/* =========================
   TYPES
========================= */
type Appointment = {
  id: string;
  doctorId: string;
  patientId: string;
  date: string;
  reason: string;
  status: "confirme" | "annule";
};

type Patient = {
  id: string;
  firstName: string;
  lastName: string;
};

/* =========================
   MOCK DATA
========================= */
const DOCTOR_ID = "d1";

const PATIENTS: Patient[] = [
  { id: "p1", firstName: "Jean", lastName: "Doe" },
  { id: "p2", firstName: "Aminata", lastName: "Diallo" },
];

const APPOINTMENTS: Appointment[] = [
  {
    id: "a1",
    doctorId: "d1",
    patientId: "p1",
    date: new Date().toISOString(),
    reason: "Consultation générale",
    status: "confirme",
  },
];

/* =========================
   HELPERS
========================= */
const getPatient = (id: string) => PATIENTS.find((p) => p.id === id);

const HOURS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

function getWeekDays(base: Date) {
  const monday = new Date(base);
  const day = monday.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  monday.setDate(monday.getDate() + diff);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

/* =========================
   COMPONENT
========================= */
export default function MonAgenda() {
  const [weekBase, setWeekBase] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date());

  const weekDays = getWeekDays(weekBase);

  const myAppts = APPOINTMENTS.filter((a) => a.doctorId === DOCTOR_ID);

  const apptForDay = (day: Date) =>
    myAppts.filter((a) => {
      const d = new Date(a.date);
      return d.toDateString() === day.toDateString();
    });

  const selectedAppts = apptForDay(selectedDay);

  const changeWeek = (dir: number) => {
    const d = new Date(weekBase);
    d.setDate(d.getDate() + dir * 7);
    setWeekBase(d);
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>Mon agenda</Text>

      {/* WEEK NAV */}
      <View style={styles.weekNav}>
        <TouchableOpacity onPress={() => changeWeek(-1)}>
          <Text style={styles.navBtn}>◀</Text>
        </TouchableOpacity>

        <Text style={styles.weekLabel}>
          Semaine du {weekDays[0].getDate()} - {weekDays[6].getDate()}
        </Text>

        <TouchableOpacity onPress={() => changeWeek(1)}>
          <Text style={styles.navBtn}>▶</Text>
        </TouchableOpacity>
      </View>

      {/* DAYS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.daysRow}>
          {weekDays.map((d) => {
            const isSelected = d.toDateString() === selectedDay.toDateString();

            return (
              <TouchableOpacity
                key={d.toISOString()}
                onPress={() => setSelectedDay(d)}
                style={[styles.day, isSelected && styles.daySelected]}
              >
                <Text style={styles.dayText}>{d.getDate()}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* HOURS GRID */}
      <View>
        {HOURS.map((h) => {
          const appt = selectedAppts.find((a) => {
            const t = new Date(a.date).toTimeString().slice(0, 5);
            return t === h;
          });

          return (
            <View key={h} style={styles.slot}>
              <Text style={styles.hour}>{h}</Text>

              <View style={styles.slotBox}>
                {appt && (
                  <Text style={styles.appt}>
                    {getPatient(appt.patientId)?.firstName}{" "}
                    {getPatient(appt.patientId)?.lastName} — {appt.reason}
                  </Text>
                )}
              </View>
            </View>
          );
        })}
      </View>

      {/* RDV LIST */}
      <Text style={styles.section}>Rendez-vous du jour</Text>

      {selectedAppts.length === 0 ? (
        <Text style={styles.empty}>Aucun rendez-vous</Text>
      ) : (
        selectedAppts.map((rdv) => {
          const p = getPatient(rdv.patientId);

          return (
            <View key={rdv.id} style={styles.card}>
              <Text style={styles.time}>
                {new Date(rdv.date).toLocaleTimeString()}
              </Text>

              <Text style={styles.name}>
                {p?.firstName} {p?.lastName}
              </Text>

              <Text style={styles.reason}>{rdv.reason}</Text>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  title: { fontSize: 22, fontWeight: "bold" },

  weekNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },

  navBtn: { fontSize: 20 },

  weekLabel: { fontWeight: "600" },

  daysRow: {
    flexDirection: "row",
    marginBottom: 10,
  },

  day: {
    padding: 10,
    marginRight: 6,
    backgroundColor: "#eee",
    borderRadius: 10,
  },

  daySelected: {
    backgroundColor: "#2563eb",
  },

  dayText: {
    color: "#000",
  },

  slot: {
    flexDirection: "row",
    marginBottom: 6,
    alignItems: "center",
  },

  hour: {
    width: 60,
    fontSize: 12,
    color: "#666",
  },

  slotBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 8,
    borderRadius: 8,
  },

  appt: {
    fontSize: 12,
  },

  section: {
    marginTop: 15,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
  },

  time: { fontSize: 12, color: "#2563eb" },
  name: { fontWeight: "bold" },
  reason: { color: "#666" },

  empty: {
    marginTop: 10,
    color: "#888",
  },
});
