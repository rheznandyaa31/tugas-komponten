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
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation.type";
import { COLORS, SPACING } from "../constants/colors";
import { TaskService } from "../services/task.service";
import { useTasks } from "../hooks/useTasks";

type AddTaskScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "AddTask"
>;

type AddTaskScreenRouteProp = RouteProp<RootStackParamList, "AddTask">;

interface AddTaskScreenProps {
  navigation: AddTaskScreenNavigationProp;
  route: AddTaskScreenRouteProp;
}

const AddTaskScreen = ({ navigation, route }: AddTaskScreenProps) => {
  const { addTask } = useTasks();
  const initialCategory = route.params?.category || "biasa";
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [category, setCategory] = useState<"penting" | "biasa">(initialCategory);

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const onDateChange = (_: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const handleSave = async () => {
    const taskData = {
      title,
      description,
      due_date: formatDate(dueDate),
      category,
      is_completed: 0,
    };

    const error = TaskService.validate(taskData);
    if (error) {
      Alert.alert("Error", error);
      return;
    }

    try {
      await addTask(taskData as any);
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", "Gagal menyimpan tugas");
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



        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Simpan Tugas</Text>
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

export default AddTaskScreen;
