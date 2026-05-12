import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useFocusEffect } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation.type";
import { useTasks } from "../hooks/useTasks";
import { useAuth } from "../context/AuthContext";
import { COLORS, SPACING } from "../constants/colors";
import { Plus, List, Settings, CheckCircle2, Clock } from "lucide-react-native";
import { BarChart } from "react-native-chart-kit";

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, "Home">;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { user } = useAuth();
  const { stats, chartData, refreshTasks } = useTasks();

  useFocusEffect(
    useCallback(() => {
      refreshTasks();
    }, [refreshTasks]),
  );

  const getCurrentDate = () => {
    const days = [
      "Minggu",
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
    ];
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    const now = new Date();
    return `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  };

  const chartConfig = {
    backgroundColor: COLORS.white,
    backgroundGradientFrom: COLORS.white,
    backgroundGradientTo: COLORS.white,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
    barPercentage: 0.6,
    propsForLabels: {
      fontSize: 10,
    },
  };

  const processedChartData = {
    labels:
      chartData.length > 0
        ? chartData.map((d) => {
            const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
            return dayNames[new Date(d.date).getDay()];
          })
        : ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    datasets: [
      {
        data:
          chartData.length > 0
            ? chartData.map((d) => d.completed)
            : [0, 0, 0, 0, 0, 0, 0],
      },
    ],
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Beranda</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingText}>
            Halo, {user?.username || "User"}! 👋
          </Text>
          <Text style={styles.dateText}>{getCurrentDate()}</Text>
        </View>

        {/* Summary Cards */}
        <View style={styles.statsGrid}>
          <View
            style={[styles.statCard, { borderColor: COLORS.success + "40" }]}
          >
            <View style={styles.statHeader}>
              <CheckCircle2 size={20} color={COLORS.success} />
              <Text style={styles.statLabel}>TUGAS SELESAI</Text>
            </View>
            <Text style={[styles.statValue, { color: COLORS.success }]}>
              {stats.completed}
            </Text>
          </View>

          <View style={[styles.statCard, { borderColor: COLORS.error + "40" }]}>
            <View style={styles.statHeader}>
              <Clock size={20} color={COLORS.error} />
              <Text style={styles.statLabel}>BELUM SELESAI</Text>
            </View>
            <Text style={[styles.statValue, { color: COLORS.error }]}>
              {stats.incomplete}
            </Text>
          </View>
        </View>

        {/* Chart Section */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>TUGAS SELESAI / HARI</Text>
          <BarChart
            data={processedChartData}
            width={Dimensions.get("window").width - SPACING.lg * 2 - 32}
            height={200}
            chartConfig={chartConfig}
            style={styles.chart}
            yAxisLabel=""
            yAxisSuffix=""
            fromZero
            showValuesOnTopOfBars
          />
        </View>

        {/* Action Grid */}
        <View style={styles.actionGrid}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AddTask", { category: "penting" })}
          >
            <View style={[styles.iconBox, { backgroundColor: COLORS.error }]}>
              <Plus size={24} color={COLORS.white} />
            </View>
            <Text style={styles.actionText}>Tambah Tugas Penting</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AddTask", { category: "biasa" })}
          >
            <View style={[styles.iconBox, { backgroundColor: COLORS.success }]}>
              <Plus size={24} color={COLORS.white} />
            </View>
            <Text style={styles.actionText}>Tambah Tugas Biasa</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("TaskList")}
          >
            <View style={[styles.iconBox, { backgroundColor: COLORS.primary }]}>
              <List size={24} color={COLORS.white} />
            </View>
            <Text style={styles.actionText}>Daftar Tugas</Text>
          </TouchableOpacity>

          {/* <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => {}}
          >
            <View style={[styles.iconBox, { backgroundColor: '#64748b' }]}>
              <Settings size={24} color={COLORS.white} />
            </View>
            <Text style={styles.actionText}>Pengaturan</Text>
          </TouchableOpacity> */}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: SPACING.lg,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.white,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 40,
  },
  greetingSection: {
    marginBottom: SPACING.xl,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
  },
  dateText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.xl,
  },
  statCard: {
    backgroundColor: COLORS.white,
    width: "48%",
    padding: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.textSecondary,
    marginLeft: 6,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "bold",
  },
  chartCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 20,
    marginBottom: SPACING.xl,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  chartTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
    marginLeft: -16,
  },
  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionCard: {
    backgroundColor: COLORS.white,
    width: "48%",
    padding: SPACING.md,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: SPACING.md,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  actionText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    textAlign: "center",
  },
});

export default HomeScreen;
