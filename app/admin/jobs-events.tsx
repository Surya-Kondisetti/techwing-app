import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { Stack } from 'expo-router';
import {
  Briefcase,
  Calendar,
  ChevronRight,
  Clock,
  DollarSign,
  MapPin,
  Plus,
  Search,
  Tag,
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

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  postedDate: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'tech' | 'recreation';
}

export default function ManageJobsEventsScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'jobs' | 'events'>('jobs');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Full Stack Developer',
      company: 'Tech Solutions Inc',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '0-2 years',
      salary: '₹6-8 LPA',
      postedDate: '2024-11-01',
    },
    {
      id: '2',
      title: 'Cloud Engineer',
      company: 'CloudFirst Systems',
      location: 'Hyderabad',
      type: 'Full-time',
      experience: '1-3 years',
      salary: '₹8-12 LPA',
      postedDate: '2024-11-05',
    },
  ]);

  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'AI/ML Workshop',
      description: 'Hands-on workshop on building AI models with Python',
      date: '2024-12-15',
      type: 'tech',
    },
    {
      id: '2',
      title: 'Tech Fest 2024',
      description: 'Annual technology festival with competitions',
      date: '2024-12-20',
      type: 'recreation',
    },
  ]);

  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    experience: '',
    salary: '',
  });

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    type: 'tech' as 'tech' | 'recreation',
  });

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddJob = () => {
    if (!newJob.title || !newJob.company || !newJob.location) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const job: Job = {
      id: Date.now().toString(),
      ...newJob,
      postedDate: new Date().toISOString().split('T')[0],
    };

    setJobs([job, ...jobs]);
    setNewJob({
      title: '',
      company: '',
      location: '',
      type: 'Full-time',
      experience: '',
      salary: '',
    });
    setShowAddModal(false);
    Alert.alert('Success', 'Job posted successfully');
  };

  const handleAddEvent = () => {
    if (!newEvent.title || !newEvent.description || !newEvent.date) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const event: Event = {
      id: Date.now().toString(),
      ...newEvent,
    };

    setEvents([event, ...events]);
    setNewEvent({ title: '', description: '', date: '', type: 'tech' });
    setShowAddModal(false);
    Alert.alert('Success', 'Event added successfully');
  };

  if (user?.role !== 'admin') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            title: 'Manage Jobs & Events',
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
          title: 'Manage Jobs & Events',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      />

      <View style={styles.header}>
        <View style={[styles.tabContainer, { backgroundColor: colors.card }]}>
          <Pressable
            style={[
              styles.tab,
              activeTab === 'jobs' && {
                backgroundColor: colors.primary,
              },
            ]}
            onPress={() => setActiveTab('jobs')}
          >
            <Briefcase
              color={activeTab === 'jobs' ? '#FFFFFF' : colors.textSecondary}
              size={20}
            />
            <Text
              style={[
                styles.tabText,
                {
                  color: activeTab === 'jobs' ? '#FFFFFF' : colors.textSecondary,
                },
              ]}
            >
              Jobs ({jobs.length})
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.tab,
              activeTab === 'events' && {
                backgroundColor: colors.primary,
              },
            ]}
            onPress={() => setActiveTab('events')}
          >
            <Calendar
              color={activeTab === 'events' ? '#FFFFFF' : colors.textSecondary}
              size={20}
            />
            <Text
              style={[
                styles.tabText,
                {
                  color: activeTab === 'events' ? '#FFFFFF' : colors.textSecondary,
                },
              ]}
            >
              Events ({events.length})
            </Text>
          </Pressable>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
          <Search color={colors.textSecondary} size={20} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder={`Search ${activeTab}...`}
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <Pressable
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowAddModal(true)}
        >
          <Plus color="#FFFFFF" size={20} />
          <Text style={styles.addButtonText}>
            Add New {activeTab === 'jobs' ? 'Job' : 'Event'}
          </Text>
        </Pressable>
      </View>

      {activeTab === 'jobs' ? (
        <FlatList
          data={filteredJobs}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.jobCard, { backgroundColor: colors.card }]}
              onPress={() => Alert.alert('Job Actions', `Manage "${item.title}"`)}
            >
              <View style={styles.jobHeader}>
                <View
                  style={[styles.jobIcon, { backgroundColor: colors.primary + '20' }]}
                >
                  <Briefcase color={colors.primary} size={24} />
                </View>
                <View style={styles.jobInfo}>
                  <Text style={[styles.jobTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  <Text style={[styles.jobCompany, { color: colors.primary }]}>
                    {item.company}
                  </Text>
                </View>
                <ChevronRight color={colors.textSecondary} size={20} />
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <View style={styles.jobDetails}>
                <View style={styles.detailRow}>
                  <MapPin color={colors.textSecondary} size={16} />
                  <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                    {item.location}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Tag color={colors.textSecondary} size={16} />
                  <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                    {item.type} • {item.experience}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <DollarSign color={colors.textSecondary} size={16} />
                  <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                    {item.salary}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Clock color={colors.textSecondary} size={16} />
                  <Text style={[styles.detailText, { color: colors.textSecondary }]}>
                    Posted: {item.postedDate}
                  </Text>
                </View>
              </View>
            </Pressable>
          )}
        />
      ) : (
        <FlatList
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.eventCard, { backgroundColor: colors.card }]}
              onPress={() => Alert.alert('Event Actions', `Manage "${item.title}"`)}
            >
              <View style={styles.eventHeader}>
                <View
                  style={[
                    styles.eventIcon,
                    {
                      backgroundColor:
                        item.type === 'tech'
                          ? colors.primary + '20'
                          : '#10B981' + '20',
                    },
                  ]}
                >
                  <Calendar
                    color={item.type === 'tech' ? colors.primary : '#10B981'}
                    size={24}
                  />
                </View>
                <View style={styles.eventInfo}>
                  <Text style={[styles.eventTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  <Text style={[styles.eventDate, { color: colors.textSecondary }]}>
                    {new Date(item.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Text>
                </View>
                <View
                  style={[
                    styles.eventTypeBadge,
                    {
                      backgroundColor:
                        item.type === 'tech' ? colors.primary : '#10B981',
                    },
                  ]}
                >
                  <Text style={styles.eventTypeBadgeText}>
                    {item.type === 'tech' ? 'Tech' : 'Recreation'}
                  </Text>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <Text style={[styles.eventDescription, { color: colors.textSecondary }]}>
                {item.description}
              </Text>
            </Pressable>
          )}
        />
      )}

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
                Add New {activeTab === 'jobs' ? 'Job' : 'Event'}
              </Text>
              <Pressable onPress={() => setShowAddModal(false)}>
                <Text style={[styles.cancelButton, { color: colors.textSecondary }]}>
                  Cancel
                </Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {activeTab === 'jobs' ? (
                <>
                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>
                      Job Title *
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
                      placeholder="e.g., Full Stack Developer"
                      placeholderTextColor={colors.textSecondary}
                      value={newJob.title}
                      onChangeText={(text) => setNewJob({ ...newJob, title: text })}
                    />
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>
                      Company *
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
                      placeholder="Company name"
                      placeholderTextColor={colors.textSecondary}
                      value={newJob.company}
                      onChangeText={(text) => setNewJob({ ...newJob, company: text })}
                    />
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>
                      Location *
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
                      placeholder="e.g., Bangalore"
                      placeholderTextColor={colors.textSecondary}
                      value={newJob.location}
                      onChangeText={(text) => setNewJob({ ...newJob, location: text })}
                    />
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>
                      Experience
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
                      placeholder="e.g., 0-2 years"
                      placeholderTextColor={colors.textSecondary}
                      value={newJob.experience}
                      onChangeText={(text) =>
                        setNewJob({ ...newJob, experience: text })
                      }
                    />
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>Salary</Text>
                    <TextInput
                      style={[
                        styles.input,
                        {
                          backgroundColor: colors.surface,
                          color: colors.text,
                          borderColor: colors.border,
                        },
                      ]}
                      placeholder="e.g., ₹6-8 LPA"
                      placeholderTextColor={colors.textSecondary}
                      value={newJob.salary}
                      onChangeText={(text) => setNewJob({ ...newJob, salary: text })}
                    />
                  </View>

                  <Pressable
                    style={[styles.submitButton, { backgroundColor: colors.primary }]}
                    onPress={handleAddJob}
                  >
                    <Plus color="#FFFFFF" size={20} />
                    <Text style={styles.submitButtonText}>Post Job</Text>
                  </Pressable>
                </>
              ) : (
                <>
                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>
                      Event Title *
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
                      placeholder="e.g., AI/ML Workshop"
                      placeholderTextColor={colors.textSecondary}
                      value={newEvent.title}
                      onChangeText={(text) =>
                        setNewEvent({ ...newEvent, title: text })
                      }
                    />
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>
                      Description *
                    </Text>
                    <TextInput
                      style={[
                        styles.input,
                        styles.textArea,
                        {
                          backgroundColor: colors.surface,
                          color: colors.text,
                          borderColor: colors.border,
                        },
                      ]}
                      placeholder="Event description"
                      placeholderTextColor={colors.textSecondary}
                      value={newEvent.description}
                      onChangeText={(text) =>
                        setNewEvent({ ...newEvent, description: text })
                      }
                      multiline
                      numberOfLines={4}
                    />
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>Date *</Text>
                    <TextInput
                      style={[
                        styles.input,
                        {
                          backgroundColor: colors.surface,
                          color: colors.text,
                          borderColor: colors.border,
                        },
                      ]}
                      placeholder="YYYY-MM-DD"
                      placeholderTextColor={colors.textSecondary}
                      value={newEvent.date}
                      onChangeText={(text) =>
                        setNewEvent({ ...newEvent, date: text })
                      }
                    />
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={[styles.label, { color: colors.text }]}>Type</Text>
                    <View style={styles.typeButtons}>
                      <Pressable
                        style={[
                          styles.typeButton,
                          {
                            backgroundColor:
                              newEvent.type === 'tech'
                                ? colors.primary
                                : colors.surface,
                            borderColor: colors.border,
                          },
                        ]}
                        onPress={() =>
                          setNewEvent({ ...newEvent, type: 'tech' })
                        }
                      >
                        <Text
                          style={[
                            styles.typeButtonText,
                            {
                              color:
                                newEvent.type === 'tech'
                                  ? '#FFFFFF'
                                  : colors.text,
                            },
                          ]}
                        >
                          Tech
                        </Text>
                      </Pressable>
                      <Pressable
                        style={[
                          styles.typeButton,
                          {
                            backgroundColor:
                              newEvent.type === 'recreation'
                                ? colors.primary
                                : colors.surface,
                            borderColor: colors.border,
                          },
                        ]}
                        onPress={() =>
                          setNewEvent({ ...newEvent, type: 'recreation' })
                        }
                      >
                        <Text
                          style={[
                            styles.typeButtonText,
                            {
                              color:
                                newEvent.type === 'recreation'
                                  ? '#FFFFFF'
                                  : colors.text,
                            },
                          ]}
                        >
                          Recreation
                        </Text>
                      </Pressable>
                    </View>
                  </View>

                  <Pressable
                    style={[styles.submitButton, { backgroundColor: colors.primary }]}
                    onPress={handleAddEvent}
                  >
                    <Plus color="#FFFFFF" size={20} />
                    <Text style={styles.submitButtonText}>Add Event</Text>
                  </Pressable>
                </>
              )}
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
  tabContainer: {
    flexDirection: 'row' as const,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 12,
    borderRadius: 10,
    gap: 6,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600' as const,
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
  jobCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  jobHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
  },
  jobIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  jobInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  jobCompany: {
    fontSize: 14,
    fontWeight: '500' as const,
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  jobDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 8,
  },
  detailText: {
    fontSize: 14,
  },
  eventCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  eventHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
  },
  eventIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  eventDate: {
    fontSize: 14,
  },
  eventTypeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  eventTypeBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600' as const,
  },
  eventDescription: {
    fontSize: 14,
    lineHeight: 20,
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
  textArea: {
    height: 100,
    textAlignVertical: 'top' as const,
  },
  typeButtons: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  typeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center' as const,
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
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
