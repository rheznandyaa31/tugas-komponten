import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { RootStackParamList } from "../types/navigation.type";
import { COLORS, SPACING } from "../constants/colors";
import { TaskService } from "../services/task.service";
import { useTasks } from "../hooks/useTasks";

type EditTaskScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "EditTask"
>;
type EditTaskScreenRouteProp = RouteProp<RootStackParamList, "EditTask">;

interface EditTaskScreenProps {
  navigation: EditTaskScreenNavigationProp;
  route: EditTaskScreenRouteProp;
}

const EditTaskScreen = ({ navigation, route }: EditTaskScreenProps) => {
  const { updateTask } = useTasks();
  const task = route.params.task;
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [dueDate, setDueDate] = useState<Date>(new Date(task.due_date));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [category, setCategory] = useState<"penting" | "biasa">(task.category);

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const onDateChange = (_: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const handleUpdate = async () => {
    const updatedTask = {
      ...task,
      title,
      description,
      due_date: formatDate(dueDate),
      category,
    };

    const error = TaskService.validate(updatedTask);
    if (error) {
      Alert.alert("Error", error);
      return;
    }

    try {
      await updateTask(updatedTask as any);
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", "Gagal memperbarui tugas");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Judul Tugas *</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Belanja Bulanan"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Deskripsi</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Detail tugas..."
          multiline
          numberOfLines={4}
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Deadline *</Text>
        <TouchableOpacity
          style={styles.datePickerButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateText}>{formatDate(dueDate)}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dueDate}
            mode="date"
            display="default"
            onChange={onDateChange}
            minimumDate={new Date()}
          />
        )}

        <Text style={styles.label}>Kategori *</Text>
        <View style={styles.categoryContainer}>
          <TouchableOpacity
            style={[
              styles.categoryBtn,
              category === "penting" && styles.activePenting,
            ]}
            onPress={() => setCategory("penting")}
          >
            <Text
              style={[
                styles.categoryText,
                category === "penting" && styles.activeText,
              ]}
            >
              Penting
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.categoryBtn,
              category === "biasa" && styles.activeBiasa,
            ]}
            onPress={() => setCategory("biasa")}
          >
            <Text
              style={[
                styles.categoryText,
                category === "biasa" && styles.activeText,
              ]}
            >
              Biasa
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
          <Text style={styles.saveBtnText}>Update Tugas</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  form: {
    padding: SPACING.lg,
  },
  datePickerButton: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    justifyContent: "center",
  },
  dateText: {
    fontSize: 16,
    color: COLORS.text,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  categoryContainer: {
    flexDirection: "row",
    gap: 12,
  },
  categoryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
  activePenting: {
    backgroundColor: COLORS.important,
    borderColor: COLORS.important,
  },
  activeBiasa: {
    backgroundColor: COLORS.normal,
    borderColor: COLORS.normal,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  activeText: {
    color: COLORS.white,
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: SPACING.xl,
  },
  saveBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default EditTaskScreen;
