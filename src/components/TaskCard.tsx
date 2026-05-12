import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Task} from '../types/task.type';
import {COLORS, SPACING} from '../constants/colors';

interface TaskCardProps {
  task: Task;
  onToggle: (id: number, status: number) => void;
  onPress: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({task, onToggle, onPress, onDelete}) => {
  const isCompleted = task.is_completed === 1;

  return (
    <TouchableOpacity
      style={[styles.container, isCompleted && styles.completedContainer]}
      onPress={() => onPress(task)}
      activeOpacity={0.7}
    >
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.checkbox, isCompleted && styles.checkedBox]}
          onPress={() => task.id && onToggle(task.id, task.is_completed)}
        >
          {isCompleted && <View style={styles.checkMark} />}
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={[styles.title, isCompleted && styles.completedText]}>
            {task.title}
          </Text>
          {task.description ? (
            <Text style={styles.description} numberOfLines={1}>
              {task.description}
            </Text>
          ) : null}
          <View style={styles.footer}>
            <Text style={styles.date}>{task.due_date}</Text>
            <View style={[
              styles.badge,
              {backgroundColor: task.category === 'penting' ? COLORS.important : COLORS.normal},
            ]}>
              <Text style={styles.badgeText}>{task.category}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => task.id && onDelete(task.id)}
        >
          <Text style={styles.deleteIcon}>✕</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  completedContainer: {
    opacity: 0.6,
    backgroundColor: '#F3F4F6',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.primary,
    marginRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedBox: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkMark: {
    width: 10,
    height: 10,
    backgroundColor: COLORS.white,
    borderRadius: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  date: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginRight: SPACING.md,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    color: COLORS.white,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  deleteBtn: {
    padding: SPACING.sm,
  },
  deleteIcon: {
    color: COLORS.danger,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default TaskCard;
