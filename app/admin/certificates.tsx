import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Stack } from 'expo-router';
import {
  Award,
  Calendar,
  Check,
  ChevronDown,
  Download,
  FileCheck,
  Search,
  Send,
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
  course: string;
}

interface GeneratedCertificate {
  id: string;
  studentName: string;
  certificateName: string;
  issueDate: string;
  studentEmail: string;
}

export default function GenerateCertificatesScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState('');

  const students: Student[] = [
    { id: '1', name: 'Priya Sharma', email: 'priya@example.com', course: 'JFS+AWS' },
    { id: '2', name: 'Rahul Kumar', email: 'rahul@example.com', course: 'DevOps+JFS' },
    { id: '3', name: 'Ananya Reddy', email: 'ananya@example.com', course: 'GenAI+AWS' },
  ];

  const [generatedCertificates, setGeneratedCertificates] = useState<
    GeneratedCertificate[]
  >([
    {
      id: '1',
      studentName: 'Priya Sharma',
      certificateName: 'AWS Certified Solutions Architect',
      issueDate: '2024-10-15',
      studentEmail: 'priya@example.com',
    },
    {
      id: '2',
      studentName: 'Rahul Kumar',
      certificateName: 'Oracle Java Developer',
      issueDate: '2024-10-20',
      studentEmail: 'rahul@example.com',
    },
  ]);

  const certificateTypes = [
    'AWS Certified Solutions Architect',
    'Oracle Java Developer',
    'Red Hat System Administrator',
    'Docker Certified Associate',
    'Cisco CCNA',
    'Python Professional',
    'DevOps Engineer',
    'Full Stack Developer',
  ];

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGenerateCertificate = () => {
    if (!selectedStudent || !selectedCertificate) {
      Alert.alert('Error', 'Please select a student and certificate type');
      return;
    }

    const newCertificate: GeneratedCertificate = {
      id: Date.now().toString(),
      studentName: selectedStudent.name,
      certificateName: selectedCertificate,
      issueDate: new Date().toISOString().split('T')[0],
      studentEmail: selectedStudent.email,
    };

    setGeneratedCertificates([newCertificate, ...generatedCertificates]);
    setShowGenerateModal(false);
    setSelectedStudent(null);
    setSelectedCertificate('');
    Alert.alert(
      'Success',
      `Certificate generated for ${selectedStudent.name} and sent to ${selectedStudent.email}`
    );
  };

  if (user?.role !== 'admin') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            title: 'Generate Certificates',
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
          title: 'Generate Certificates',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      />

      <View style={styles.header}>
        <View style={[styles.statsCard, { backgroundColor: colors.card }]}>
          <View style={[styles.statIcon, { backgroundColor: colors.primary + '20' }]}>
            <Award color={colors.primary} size={28} />
          </View>
          <View style={styles.statInfo}>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {generatedCertificates.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Certificates Generated
            </Text>
          </View>
        </View>

        <Pressable
          style={[styles.generateButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowGenerateModal(true)}
        >
          <FileCheck color="#FFFFFF" size={20} />
          <Text style={styles.generateButtonText}>Generate New Certificate</Text>
        </Pressable>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Recent Certificates
      </Text>

      <FlatList
        data={generatedCertificates}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.certificateCard, { backgroundColor: colors.card }]}>
            <View style={styles.certificateHeader}>
              <View
                style={[styles.certificateIcon, { backgroundColor: colors.primary + '20' }]}
              >
                <Award color={colors.primary} size={24} />
              </View>
              <View style={styles.certificateInfo}>
                <Text style={[styles.certificateName, { color: colors.text }]}>
                  {item.certificateName}
                </Text>
                <Text style={[styles.studentName, { color: colors.textSecondary }]}>
                  {item.studentName}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.certificateDetails}>
              <View style={styles.detailRow}>
                <Calendar color={colors.textSecondary} size={16} />
                <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                  Issued: {item.issueDate}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Send color={colors.textSecondary} size={16} />
                <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                  Sent to: {item.studentEmail}
                </Text>
              </View>
            </View>

            <Pressable
              style={[styles.downloadButton, { backgroundColor: colors.primary + '15' }]}
              onPress={() =>
                Alert.alert('Download', `Downloading certificate for ${item.studentName}`)
              }
            >
              <Download color={colors.primary} size={18} />
              <Text style={[styles.downloadButtonText, { color: colors.primary }]}>
                Download PDF
              </Text>
            </Pressable>
          </View>
        )}
      />

      <Modal
        visible={showGenerateModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowGenerateModal(false)}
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
                Generate Certificate
              </Text>
              <Pressable onPress={() => setShowGenerateModal(false)}>
                <Text style={[styles.cancelButton, { color: colors.textSecondary }]}>
                  Cancel
                </Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.formGroup}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Select Student *
                </Text>
                <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
                  <Search color={colors.textSecondary} size={18} />
                  <TextInput
                    style={[styles.searchInput, { color: colors.text }]}
                    placeholder="Search student..."
                    placeholderTextColor={colors.textSecondary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                </View>

                {selectedStudent && (
                  <View
                    style={[
                      styles.selectedStudent,
                      { backgroundColor: colors.primary + '15' },
                    ]}
                  >
                    <View>
                      <Text style={[styles.selectedStudentName, { color: colors.text }]}>
                        {selectedStudent.name}
                      </Text>
                      <Text
                        style={[styles.selectedStudentCourse, { color: colors.textSecondary }]}
                      >
                        {selectedStudent.course}
                      </Text>
                    </View>
                    <Check color={colors.primary} size={24} />
                  </View>
                )}

                {searchQuery && !selectedStudent && (
                  <View style={[styles.studentList, { backgroundColor: colors.surface }]}>
                    {filteredStudents.map((student) => (
                      <Pressable
                        key={student.id}
                        style={styles.studentItem}
                        onPress={() => {
                          setSelectedStudent(student);
                          setSearchQuery('');
                        }}
                      >
                        <Text style={[styles.studentItemName, { color: colors.text }]}>
                          {student.name}
                        </Text>
                        <Text
                          style={[styles.studentItemCourse, { color: colors.textSecondary }]}
                        >
                          {student.course}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>

              <View style={styles.formGroup}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Certificate Type *
                </Text>
                <Pressable
                  style={[
                    styles.dropdown,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => setShowCourseDropdown(!showCourseDropdown)}
                >
                  <Text
                    style={[
                      styles.dropdownText,
                      {
                        color: selectedCertificate ? colors.text : colors.textSecondary,
                      },
                    ]}
                  >
                    {selectedCertificate || 'Select certificate type'}
                  </Text>
                  <ChevronDown color={colors.textSecondary} size={20} />
                </Pressable>

                {showCourseDropdown && (
                  <View style={[styles.dropdownList, { backgroundColor: colors.surface }]}>
                    <ScrollView style={{ maxHeight: 200 }}>
                      {certificateTypes.map((cert, index) => (
                        <Pressable
                          key={index}
                          style={styles.dropdownItem}
                          onPress={() => {
                            setSelectedCertificate(cert);
                            setShowCourseDropdown(false);
                          }}
                        >
                          <Text style={[styles.dropdownItemText, { color: colors.text }]}>
                            {cert}
                          </Text>
                        </Pressable>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>

              <Pressable
                style={[
                  styles.submitButton,
                  {
                    backgroundColor: colors.primary,
                    opacity: selectedStudent && selectedCertificate ? 1 : 0.5,
                  },
                ]}
                onPress={handleGenerateCertificate}
                disabled={!selectedStudent || !selectedCertificate}
              >
                <FileCheck color="#FFFFFF" size={20} />
                <Text style={styles.submitButtonText}>Generate & Send</Text>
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
  statsCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    gap: 16,
  },
  statIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
  generateButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  listContainer: {
    padding: 20,
    paddingTop: 0,
  },
  certificateCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  certificateHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
  },
  certificateIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  certificateInfo: {
    flex: 1,
  },
  certificateName: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  studentName: {
    fontSize: 14,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  certificateDetails: {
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
  downloadButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  downloadButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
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
  searchContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  selectedStudent: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 10,
    marginTop: 12,
  },
  selectedStudentName: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  selectedStudentCourse: {
    fontSize: 14,
  },
  studentList: {
    borderRadius: 10,
    marginTop: 8,
    maxHeight: 200,
  },
  studentItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  studentItemName: {
    fontSize: 16,
    fontWeight: '500' as const,
    marginBottom: 4,
  },
  studentItemCourse: {
    fontSize: 14,
  },
  dropdown: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
  },
  dropdownText: {
    fontSize: 16,
  },
  dropdownList: {
    borderRadius: 10,
    marginTop: 8,
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  dropdownItemText: {
    fontSize: 16,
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
