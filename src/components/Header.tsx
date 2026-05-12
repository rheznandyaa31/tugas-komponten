import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {LogOut} from 'lucide-react-native';
import {useAuth} from '../context/AuthContext';
import {TaskStats} from '../types/task.type';
import {COLORS, SPACING} from '../constants/colors';

interface HeaderProps {
  stats: TaskStats;
}

const Header: React.FC<HeaderProps> = ({stats}) => {
  const {user, logout} = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.welcomeText}>Halo, {user?.username || 'User'}</Text>
          <Text style={styles.title}>Agenda Nusantara</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <LogOut size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>
      <View style={styles.statsContainer}>
        <StatItem label="Total" value={stats.total} color={COLORS.primary} />
        <StatItem label="Selesai" value={stats.completed} color={COLORS.completed} />
        <StatItem label="Penting" value={stats.important} color={COLORS.important} />
      </View>
    </View>
  );
};

const StatItem = ({label, value, color}: {label: string; value: number; color: string}) => (
  <View style={styles.statItem}>
    <Text style={[styles.statValue, {color}]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: -4,
  },
  logoutBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});

export default Header;
