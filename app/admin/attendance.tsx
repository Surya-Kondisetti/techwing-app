import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Stack } from 'expo-router';
import {
  Calendar,
  Check,
  CheckCircle,
  ChevronDown,
  Mail,
  QrCode,
  Search,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Pressable,

  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AttendanceRecord {
  studentId: string;
  studentName: string;
  studentEmail: string;
  status: 'present' | 'absent' | 'pending';
  course: string;
}

export default function MarkAttendanceScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [selectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showQRModal, setShowQRModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('All Courses');
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);

  const courses = [
    'All Courses',
    'JFS+AWS',
    'DevOps+JFS',
    'GenAI+AWS',
    'UI/UX+JFS',
    'AWS+RedHat',
  ];

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([
    {
      studentId: '1',
      studentName: 'Priya Sharma',
      studentEmail: 'priya@example.com',
      status: 'present',
      course: 'JFS+AWS',
    },
    {
      studentId: '2',
      studentName: 'Rahul Kumar',
      studentEmail: 'rahul@example.com',
      status: 'present',
      course: 'DevOps+JFS',
    },
    {
      studentId: '3',
      studentName: 'Ananya Reddy',
      studentEmail: 'ananya@example.com',
      status: 'absent',
      course: 'GenAI+AWS',
    },
    {
      studentId: '4',
      studentName: 'Vikram Singh',
      studentEmail: 'vikram@example.com',
      status: 'pending',
      course: 'JFS+AWS',
    },
  ]);

  const filteredRecords = attendanceRecords.filter((record) => {
    const matchesSearch = record.studentName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCourse =
      selectedCourse === 'All Courses' || record.course === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  const presentCount = attendanceRecords.filter((r) => r.status === 'present').length;
  const absentCount = attendanceRecords.filter((r) => r.status === 'absent').length;

  const toggleAttendance = (studentId: string) => {
    setAttendanceRecords(
      attendanceRecords.map((record) =>
        record.studentId === studentId
          ? {
              ...record,
              status:
                record.status === 'present'
                  ? 'absent'
                  : record.status === 'absent'
                  ? 'pending'
                  : 'present',
            }
          : record
      )
    );
  };

  const markAllPresent = () => {
    setAttendanceRecords(
      attendanceRecords.map((record) => ({ ...record, status: 'present' as const }))
    );
    setShowBulkModal(false);
    Alert.alert('Success', 'All students marked as present');
  };

  const markAllAbsent = () => {
    setAttendanceRecords(
      attendanceRecords.map((record) => ({ ...record, status: 'absent' as const }))
    );
    setShowBulkModal(false);
    Alert.alert('Success', 'All students marked as absent');
  };

  const sendNotifications = () => {
    const absentStudents = attendanceRecords.filter((r) => r.status === 'absent');
    Alert.alert(
      'Notifications Sent',
      `Sent WhatsApp & Email notifications to ${absentStudents.length} absent students`
    );
  };

  if (user?.role !== 'admin') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            title: 'Mark Attendance',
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
          title: 'Mark Attendance',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      />

      <View style={styles.header}>
        <View style={[styles.dateCard, { backgroundColor: colors.card }]}>
          <Calendar color={colors.primary} size={24} />
          <View style={styles.dateInfo}>
            <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>
              Attendance Date
            </Text>
            <Text style={[styles.dateValue, { color: colors.text }]}>
              {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </View>
        </View>

        <View style={[styles.statsRow, { backgroundColor: colors.card }]}>
          <View style={styles.statItem}>
            <View style={[styles.statIconBox, { backgroundColor: '#10B981' + '20' }]}>
              <CheckCircle color="#10B981" size={20} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {presentCount}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Present
            </Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.statIconBox, { backgroundColor: '#EF4444' + '20' }]}>
              <XCircle color="#EF4444" size={20} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{absentCount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Absent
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
          style={[
            styles.dropdown,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
          onPress={() => setShowCourseDropdown(!showCourseDropdown)}
        >
          <Text style={[styles.dropdownText, { color: colors.text }]}>
            {selectedCourse}
          </Text>
          <ChevronDown color={colors.textSecondary} size={20} />
        </Pressable>

        {showCourseDropdown && (
          <View style={[styles.dropdownList, { backgroundColor: colors.card }]}>
            {courses.map((course, index) => (
              <Pressable
                key={index}
                style={styles.dropdownItem}
                onPress={() => {
                  setSelectedCourse(course);
                  setShowCourseDropdown(false);
                }}
              >
                <Text style={[styles.dropdownItemText, { color: colors.text }]}>
                  {course}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        <View style={styles.actionButtons}>
          <Pressable
            style={[styles.actionButton, { backgroundColor: colors.primary }]}
            onPress={() => setShowQRModal(true)}
          >
            <QrCode color="#FFFFFF" size={20} />
            <Text style={styles.actionButtonText}>QR Scanner</Text>
          </Pressable>
          <Pressable
            style={[styles.actionButton, { backgroundColor: '#8B5CF6' }]}
            onPress={() => setShowBulkModal(true)}
          >
            <UserCheck color="#FFFFFF" size={20} />
            <Text style={styles.actionButtonText}>Bulk Actions</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filteredRecords}
        keyExtractor={(item) => item.studentId}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.studentCard, { backgroundColor: colors.card }]}
            onPress={() => toggleAttendance(item.studentId)}
          >
            <View style={styles.studentInfo}>
              <View
                style={[
                  styles.avatar,
                  {
                    backgroundColor:
                      item.status === 'present'
                        ? '#10B981' + '20'
                        : item.status === 'absent'
                        ? '#EF4444' + '20'
                        : colors.primary + '20',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.avatarText,
                    {
                      color:
                        item.status === 'present'
                          ? '#10B981'
                          : item.status === 'absent'
                          ? '#EF4444'
                          : colors.primary,
                    },
                  ]}
                >
                  {item.studentName.charAt(0)}
                </Text>
              </View>
              <View style={styles.studentDetails}>
                <Text style={[styles.studentName, { color: colors.text }]}>
                  {item.studentName}
                </Text>
                <Text style={[styles.studentCourse, { color: colors.textSecondary }]}>
                  {item.course}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    item.status === 'present'
                      ? '#10B981'
                      : item.status === 'absent'
                      ? '#EF4444'
                      : '#F59E0B',
                },
              ]}
            >
              {item.status === 'present' ? (
                <Check color="#FFFFFF" size={18} />
              ) : item.status === 'absent' ? (
                <X color="#FFFFFF" size={18} />
              ) : null}
              <Text style={styles.statusText}>
                {item.status === 'present'
                  ? 'Present'
                  : item.status === 'absent'
                  ? 'Absent'
                  : 'Pending'}
              </Text>
            </View>
          </Pressable>
        )}
      />

      {absentCount > 0 && (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <Pressable
            style={[styles.notifyButton, { backgroundColor: colors.primary }]}
            onPress={sendNotifications}
          >
            <Mail color="#FFFFFF" size={20} />
            <Text style={styles.notifyButtonText}>
              Send Notifications to Absent Students
            </Text>
          </Pressable>
        </View>
      )}

      <Modal
        visible={showQRModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowQRModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.qrModalContent,
              { backgroundColor: colors.card, paddingBottom: insets.bottom + 20 },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                QR Code Scanner
              </Text>
              <Pressable onPress={() => setShowQRModal(false)}>
                <X color={colors.textSecondary} size={24} />
              </Pressable>
            </View>

            <View style={[styles.qrPlaceholder, { backgroundColor: colors.surface }]}>
              <QrCode color={colors.primary} size={80} />
              <Text style={[styles.qrText, { color: colors.text }]}>
                QR Scanner will appear here
              </Text>
              <Text style={[styles.qrSubtext, { color: colors.textSecondary }]}>
                Students can scan their QR code to mark attendance
              </Text>
            </View>

            <Pressable
              style={[styles.closeButton, { backgroundColor: colors.surface }]}
              onPress={() => setShowQRModal(false)}
            >
              <Text style={[styles.closeButtonText, { color: colors.text }]}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showBulkModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowBulkModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[styles.bulkModalContent, { backgroundColor: colors.card }]}
          >
            <Text style={[styles.bulkModalTitle, { color: colors.text }]}>
              Bulk Actions
            </Text>
            <Text style={[styles.bulkModalSubtitle, { color: colors.textSecondary }]}>
              Apply attendance to all students
            </Text>

            <Pressable
              style={[styles.bulkButton, { backgroundColor: '#10B981' }]}
              onPress={markAllPresent}
            >
              <CheckCircle color="#FFFFFF" size={20} />
              <Text style={styles.bulkButtonText}>Mark All Present</Text>
            </Pressable>

            <Pressable
              style={[styles.bulkButton, { backgroundColor: '#EF4444' }]}
              onPress={markAllAbsent}
            >
              <XCircle color="#FFFFFF" size={20} />
              <Text style={styles.bulkButtonText}>Mark All Absent</Text>
            </Pressable>

            <Pressable
              style={[styles.bulkButton, { backgroundColor: colors.surface }]}
              onPress={() => setShowBulkModal(false)}
            >
              <Text style={[styles.bulkButtonText, { color: colors.text }]}>
                Cancel
              </Text>
            </Pressable>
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
  dateCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    gap: 12,
  },
  dateInfo: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  dateValue: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  statsRow: {
    flexDirection: 'row' as const,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    gap: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center' as const,
  },
  statIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
  },
  searchContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  dropdown: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  dropdownText: {
    fontSize: 16,
    fontWeight: '500' as const,
  },
  dropdownList: {
    borderRadius: 12,
    marginBottom: 16,
    marginTop: -12,
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  dropdownItemText: {
    fontSize: 16,
  },
  actionButtons: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 14,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600' as const,
  },
  listContainer: {
    padding: 20,
    paddingTop: 0,
  },
  studentCard: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  studentInfo: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700' as const,
  },
  studentDetails: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  studentCourse: {
    fontSize: 14,
  },
  statusBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600' as const,
  },
  footer: {
    padding: 20,
    paddingTop: 12,
  },
  notifyButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  notifyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  qrModalContent: {
    width: '90%',
    borderRadius: 24,
    padding: 24,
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
  qrPlaceholder: {
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 32,
    marginBottom: 24,
  },
  qrText: {
    fontSize: 18,
    fontWeight: '600' as const,
    marginTop: 16,
    textAlign: 'center' as const,
  },
  qrSubtext: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center' as const,
  },
  closeButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center' as const,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  bulkModalContent: {
    width: '80%',
    borderRadius: 24,
    padding: 24,
  },
  bulkModalTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    marginBottom: 8,
    textAlign: 'center' as const,
  },
  bulkModalSubtitle: {
    fontSize: 14,
    marginBottom: 24,
    textAlign: 'center' as const,
  },
  bulkButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 8,
  },
  bulkButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
});
