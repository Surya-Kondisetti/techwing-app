import { useTheme } from '@/contexts/ThemeContext';
import { ALL_COURSES } from '@/data/courses';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Award, BookOpen, Calendar, CheckCircle, Clock } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CourseDetailScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();

  const course = ALL_COURSES.find((c) => c.id === id);

  if (!course) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Course not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: course.shortName,
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
        }}
      />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={[styles.iconLarge, { backgroundColor: course.color + '20' }]}>
            <Text style={styles.emojiLarge}>{course.icon}</Text>
          </View>
          <Text style={[styles.courseName, { color: colors.text }]}>
            {course.name}
          </Text>
          {course.type === 'combo' && (
            <View style={[styles.comboBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.comboBadgeText}>COMBO COURSE</Text>
            </View>
          )}
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {course.description}
          </Text>
        </View>

        <View style={styles.infoCards}>
          <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
            <Clock color={colors.primary} size={24} />
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
              Duration
            </Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {course.duration}
            </Text>
          </View>
          <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
            <Award color={colors.primary} size={24} />
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
              Certificates
            </Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {course.certifications.length}
            </Text>
          </View>
          <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
            <BookOpen color={colors.primary} size={24} />
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
              Topics
            </Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {course.curriculum.length}+
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Curriculum
          </Text>
          {course.curriculum.map((topic, index) => (
            <View
              key={index}
              style={[styles.curriculumItem, { backgroundColor: colors.card }]}
            >
              <View style={[styles.curriculumIcon, { backgroundColor: colors.primary + '20' }]}>
                <CheckCircle color={colors.primary} size={20} />
              </View>
              <Text style={[styles.curriculumText, { color: colors.text }]}>
                {topic}
              </Text>
            </View>
          ))}
        </View>

        <View style={[styles.section, { marginBottom: insets.bottom + 20 }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Certifications Available
          </Text>
          {course.certifications.map((cert, index) => (
            <View
              key={index}
              style={[styles.certificationItem, { backgroundColor: colors.card }]}
            >
              <Award color={colors.secondary} size={24} />
              <Text style={[styles.certificationText, { color: colors.text }]}>
                {cert}
              </Text>
            </View>
          ))}
        </View>

        <Pressable
          style={[styles.enrollButton, { backgroundColor: colors.primary, marginBottom: insets.bottom + 20 }]}
          onPress={() => alert('Enrollment form will open here')}
        >
          <Calendar color="#FFFFFF" size={20} />
          <Text style={styles.enrollButtonText}>Enroll Now</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center' as const,
    marginTop: 40,
  },
  header: {
    alignItems: 'center' as const,
    padding: 24,
  },
  iconLarge: {
    width: 96,
    height: 96,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 20,
  },
  emojiLarge: {
    fontSize: 48,
  },
  courseName: {
    fontSize: 28,
    fontWeight: '700' as const,
    textAlign: 'center' as const,
    marginBottom: 12,
  },
  comboBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 12,
  },
  comboBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700' as const,
    letterSpacing: 1,
  },
  description: {
    fontSize: 16,
    textAlign: 'center' as const,
    lineHeight: 24,
  },
  infoCards: {
    flexDirection: 'row' as const,
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  infoCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center' as const,
  },
  infoLabel: {
    fontSize: 12,
    marginTop: 8,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '700' as const,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    marginBottom: 16,
  },
  curriculumItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  curriculumIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  curriculumText: {
    fontSize: 16,
    flex: 1,
  },
  certificationItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  certificationText: {
    fontSize: 16,
    fontWeight: '600' as const,
    flex: 1,
  },
  enrollButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 12,
    gap: 8,
  },
  enrollButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600' as const,
  },
});
