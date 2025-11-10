import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Stack } from 'expo-router';
import {
  Award,
  Calendar,
  ChevronRight,
  Mail,
  Phone,
  Plus,
  Search,
  UserPlus,
  Users,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  enrolledDate: string;
  attendance: number;
  certificates: number;
  avatar: string;
}

export default function ManageStudentsScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      phone: '+91 98765 43210',
      course: 'JFS+AWS',
      enrolledDate: '2024-01-15',
      attendance: 92,
      certificates: 3,
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    {
      id: '2',
      name: 'Rahul Kumar',
      email: 'rahul@example.com',
      phone: '+91 98765 43211',
      course: 'DevOps+JFS',
      enrolledDate: '2024-02-10',
      attendance: 88,
      certificates: 2,
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    {
      id: '3',
      name: 'Ananya Reddy',
      email: 'ananya@example.com',
      phone: '+91 98765 43212',
      course: 'GenAI+AWS',
      enrolledDate: '2024-01-20',
      attendance: 95,
      certificates: 4,
      avatar: 'https://i.pravatar.cc/150?img=9',
    },
  ]);

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
  });

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email || !newStudent.course) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const student: Student = {
      id: Date.now().toString(),
      name: newStudent.name,
      email: newStudent.email,
      phone: newStudent.phone,
      course: newStudent.course,
      enrolledDate: new Date().toISOString().split('T')[0],
      attendance: 0,
      certificates: 0,
      avatar: `https://ui-avatars.com/api/?name=${newStudent.name}&background=FF6B35&color=fff`,
    };

    setStudents([...students, student]);
    setNewStudent({ name: '', email: '', phone: '', course: '' });
    setShowAddModal(false);
    Alert.alert('Success', 'Student added successfully');
  };

  if (user?.role !== 'admin') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            title: 'Manage Students',
            headerStyle: { backgroundColor: colors.card },
            headerTintColor: colors.text,
          }}
        />
        <View style={styles.centerContainer}>
          <Text style={[styles.errorText, { color: colors.text }]}>
            Admin access required
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: 'Manage Students',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      />

      <View style={styles.header}>
        <View style={[styles.statsContainer, { backgroundColor: colors.card }]}>
          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: colors.primary + '20' }]}>
              <Users color={colors.primary} size={24} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {students.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Total Students
            </Text>
          </View>
          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: '#10B981' + '20' }]}>
              <Award color="#10B981" size={24} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {students.reduce((sum, s) => sum + s.certificates, 0)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Certificates
            </Text>
          </View>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
          <Search color={colors.textSecondary} size={20} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search students..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <Pressable
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowAddModal(true)}
        >
          <UserPlus color="#FFFFFF" size={20} />
          <Text style={styles.addButtonText}>Add New Student</Text>
        </Pressable>
      </View>

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.studentCard, { backgroundColor: colors.card }]}
            onPress={() => {
              Alert.alert(
                'Student Actions',
                `Manage ${item.name}`,
                [
                  {
                    text: 'View Details',
                    onPress: () => console.log('View details'),
                  },
                  {
                    text: 'Edit',
                    onPress: () => console.log('Edit student'),
                  },
                  { text: 'Cancel', style: 'cancel' },
                ],
                { cancelable: true }
              );
            }}
          >
            <View style={styles.studentHeader}>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: colors.primary + '20' },
                ]}
              >
                <Text style={[styles.avatarText, { color: colors.primary }]}>
                  {item.name.charAt(0)}
                </Text>
              </View>
              <View style={styles.studentInfo}>
                <Text style={[styles.studentName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.studentCourse, { color: colors.primary }]}>
                  {item.course}
                </Text>
              </View>
              <ChevronRight color={colors.textSecondary} size={20} />
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.studentDetails}>
              <View style={styles.detailRow}>
                <Mail color={colors.textSecondary} size={16} />
                <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                  {item.email}
                </Text>
              </View>
              {item.phone && (
                <View style={styles.detailRow}>
                  <Phone color={colors.textSecondary} size={16} />
                  <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                    {item.phone}
                  </Text>
                </View>
              )}
              <View style={styles.detailRow}>
                <Calendar color={colors.textSecondary} size={16} />
                <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                  Enrolled: {item.enrolledDate}
                </Text>
              </View>
            </View>

            <View style={styles.metricsContainer}>
              <View style={styles.metric}>
                <Text style={[styles.metricValue, { color: colors.text }]}>
                  {item.attendance}%
                </Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
                  Attendance
                </Text>
              </View>
              <View style={styles.metric}>
                <Text style={[styles.metricValue, { color: colors.text }]}>
                  {item.certificates}
                </Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
                  Certificates
                </Text>
              </View>
            </View>
          </Pressable>
        )}
      />

      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: colors.card,
                paddingBottom: insets.bottom + 20,
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                Add New Student
              </Text>
              <Pressable onPress={() => setShowAddModal(false)}>
                <Text style={[styles.cancelButton, { color: colors.textSecondary }]}>
                  Cancel
                </Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.formGroup}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Full Name *
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.surface,
                      color: colors.text,
                      borderColor: colors.border,
                    },
                  ]}
                  placeholder="Enter student name"
                  placeholderTextColor={colors.textSecondary}
                  value={newStudent.name}
                  onChangeText={(text) =>
                    setNewStudent({ ...newStudent, name: text })
                  }
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={[styles.label, { color: colors.text }]}>Email *</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.surface,
                      color: colors.text,
                      borderColor: colors.border,
                    },
                  ]}
                  placeholder="student@example.com"
                  placeholderTextColor={colors.textSecondary}
                  value={newStudent.email}
                  onChangeText={(text) =>
                    setNewStudent({ ...newStudent, email: text })
                  }
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Phone Number
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.surface,
                      color: colors.text,
                      borderColor: colors.border,
                    },
                  ]}
                  placeholder="+91 98765 43210"
                  placeholderTextColor={colors.textSecondary}
                  value={newStudent.phone}
                  onChangeText={(text) =>
                    setNewStudent({ ...newStudent, phone: text })
                  }
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Course *
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.surface,
                      color: colors.text,
                      borderColor: colors.border,
                    },
                  ]}
                  placeholder="e.g., JFS+AWS"
                  placeholderTextColor={colors.textSecondary}
                  value={newStudent.course}
                  onChangeText={(text) =>
                    setNewStudent({ ...newStudent, course: text })
                  }
                />
              </View>

              <Pressable
                style={[styles.submitButton, { backgroundColor: colors.primary }]}
                onPress={handleAddStudent}
              >
                <Plus color="#FFFFFF" size={20} />
                <Text style={styles.submitButtonText}>Add Student</Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  header: {
    padding: 20,
  },
  statsContainer: {
    flexDirection: 'row' as const,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    gap: 20,
  },
  statBox: {
    flex: 1,
    alignItems: 'center' as const,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center' as const,
  },
  searchContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 16,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  addButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  listContainer: {
    padding: 20,
    paddingTop: 0,
  },
  studentCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  studentHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 18,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  studentCourse: {
    fontSize: 14,
    fontWeight: '500' as const,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  studentDetails: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  detailText: {
    fontSize: 14,
  },
  metricsContainer: {
    flexDirection: 'row' as const,
    gap: 20,
  },
  metric: {
    flex: 1,
    alignItems: 'center' as const,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end' as const,
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
  },
  cancelButton: {
    fontSize: 16,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 8,
  },
  input: {
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  submitButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
});
