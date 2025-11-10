import { useTheme } from '@/contexts/ThemeContext';
import { COMBO_COURSES, SOLO_COURSES } from '@/data/courses';
import { INDUSTRY_IMMERSIONS, PLACEMENTS, TESTIMONIALS } from '@/data/mockData';
import { router } from 'expo-router';
import { ChevronRight, Star } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const CAROUSEL_ITEM_WIDTH = width - 40;

export default function HomeScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeSlide, setActiveSlide] = useState(0);

  const carouselItems = [
    {
      title: 'Master Cloud Computing',
      subtitle: 'AWS, Azure & Google Cloud',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      color: '#FF6B35',
    },
    {
      title: 'Full Stack Development',
      subtitle: 'Build Complete Applications',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      color: '#FFB800',
    },
    {
      title: 'AI & Machine Learning',
      subtitle: 'Future of Technology',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      color: '#8B5CF6',
    },
  ];

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: false,
      listener: (event: any) => {
        const slideSize = CAROUSEL_ITEM_WIDTH + 20;
        const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
        setActiveSlide(index);
      },
    }
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ paddingTop: insets.top }}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>
              Welcome to
            </Text>
            <Text style={[styles.headerTitle, { color: colors.text }]}>TechWing</Text>
          </View>
        </View>

        <View style={styles.carouselContainer}>
          <ScrollView
            horizontal
            pagingEnabled={false}
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={16}
            decelerationRate="fast"
            snapToInterval={CAROUSEL_ITEM_WIDTH + 20}
            contentContainerStyle={styles.carouselContent}
          >
            {carouselItems.map((item, index) => (
              <View key={index} style={[styles.carouselItem]}>
                <Image source={{ uri: item.image }} style={styles.carouselImage} />
                <View style={[styles.carouselOverlay, { backgroundColor: item.color }]} />
                <View style={styles.carouselText}>
                  <Text style={styles.carouselTitle}>{item.title}</Text>
                  <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
          <View style={styles.pagination}>
            {carouselItems.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  {
                    backgroundColor:
                      index === activeSlide ? colors.primary : colors.border,
                    width: index === activeSlide ? 24 : 8,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Solo Courses
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {SOLO_COURSES.map((course) => (
              <Pressable
                key={course.id}
                style={[styles.courseCard, { backgroundColor: colors.card }]}
                onPress={() => router.push(`/course/${course.id}` as any)}
              >
                <View
                  style={[styles.courseIcon, { backgroundColor: course.color + '20' }]}
                >
                  <Text style={styles.courseEmoji}>{course.icon}</Text>
                </View>
                <Text style={[styles.courseName, { color: colors.text }]}>
                  {course.shortName}
                </Text>
                <Text
                  style={[styles.courseDuration, { color: colors.textSecondary }]}
                  numberOfLines={1}
                >
                  {course.duration}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Combo Courses
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.primary }]}>
              Save More!
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {COMBO_COURSES.map((course) => (
              <Pressable
                key={course.id}
                style={[styles.comboCard, { backgroundColor: colors.card }]}
                onPress={() => router.push(`/course/${course.id}` as any)}
              >
                <View style={styles.comboHeader}>
                  <Text style={styles.comboEmoji}>{course.icon}</Text>
                  <View
                    style={[styles.comboBadge, { backgroundColor: colors.primary }]}
                  >
                    <Text style={styles.comboBadgeText}>COMBO</Text>
                  </View>
                </View>
                <Text style={[styles.comboName, { color: colors.text }]}>
                  {course.name}
                </Text>
                <Text
                  style={[styles.comboDescription, { color: colors.textSecondary }]}
                  numberOfLines={2}
                >
                  {course.description}
                </Text>
                <View style={styles.comboFooter}>
                  <Text style={[styles.comboDuration, { color: colors.primary }]}>
                    {course.duration}
                  </Text>
                  <ChevronRight color={colors.primary} size={20} />
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Industry Immersions
          </Text>
          <View style={styles.immersionGrid}>
            {INDUSTRY_IMMERSIONS.map((immersion) => (
              <View
                key={immersion.id}
                style={[styles.immersionCard, { backgroundColor: colors.card }]}
              >
                <View
                  style={[
                    styles.immersionIcon,
                    { backgroundColor: immersion.color + '20' },
                  ]}
                >
                  <Text style={styles.immersionEmoji}>{immersion.icon}</Text>
                </View>
                <Text
                  style={[styles.immersionName, { color: colors.text }]}
                  numberOfLines={2}
                >
                  {immersion.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            What Our Top Trainees Say
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {TESTIMONIALS.map((testimonial) => (
              <View
                key={testimonial.id}
                style={[styles.testimonialCard, { backgroundColor: colors.card }]}
              >
                <View style={styles.testimonialHeader}>
                  <Image
                    source={{ uri: testimonial.image }}
                    style={styles.testimonialAvatar}
                  />
                  <View style={styles.testimonialInfo}>
                    <Text style={[styles.testimonialName, { color: colors.text }]}>
                      {testimonial.name}
                    </Text>
                    <Text
                      style={[
                        styles.testimonialCourse,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {testimonial.course}
                    </Text>
                  </View>
                </View>
                <View style={styles.ratingContainer}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      color={colors.secondary}
                      fill={colors.secondary}
                      size={16}
                    />
                  ))}
                </View>
                <Text style={[styles.testimonialText, { color: colors.textSecondary }]}>
                  {testimonial.text}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.section, { marginBottom: insets.bottom + 20 }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recently Placed
          </Text>
          {PLACEMENTS.map((placement) => (
            <View
              key={placement.id}
              style={[styles.placementCard, { backgroundColor: colors.card }]}
            >
              <Image
                source={{ uri: placement.image }}
                style={styles.placementAvatar}
              />
              <View style={styles.placementInfo}>
                <Text style={[styles.placementName, { color: colors.text }]}>
                  {placement.studentName}
                </Text>
                <Text style={[styles.placementRole, { color: colors.textSecondary }]}>
                  {placement.role} at {placement.company}
                </Text>
              </View>
              <Text style={[styles.placementPackage, { color: colors.success }]}>
                {placement.package}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  welcomeText: {
    fontSize: 14,
    fontWeight: '500' as const,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700' as const,
    marginTop: 4,
  },
  carouselContainer: {
    marginBottom: 24,
  },
  carouselContent: {
    paddingHorizontal: 20,
  },
  carouselItem: {
    width: CAROUSEL_ITEM_WIDTH,
    height: 180,
    borderRadius: 16,
    overflow: 'hidden' as const,
    marginRight: 20,
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  carouselOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.7,
  },
  carouselText: {
    position: 'absolute' as const,
    bottom: 20,
    left: 20,
    right: 20,
  },
  carouselTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  carouselSubtitle: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  pagination: {
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginTop: 12,
    gap: 6,
  },
  paginationDot: {
    height: 8,
    borderRadius: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  courseCard: {
    width: 120,
    padding: 16,
    borderRadius: 16,
    marginLeft: 20,
  },
  courseIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 12,
  },
  courseEmoji: {
    fontSize: 28,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  courseDuration: {
    fontSize: 12,
    fontWeight: '500' as const,
  },
  comboCard: {
    width: 280,
    padding: 20,
    borderRadius: 16,
    marginLeft: 20,
  },
  comboHeader: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'flex-start' as const,
    marginBottom: 12,
  },
  comboEmoji: {
    fontSize: 32,
  },
  comboBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  comboBadgeText: {
    fontSize: 10,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  comboName: {
    fontSize: 18,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  comboDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  comboFooter: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  comboDuration: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  immersionGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    paddingHorizontal: 20,
    gap: 12,
  },
  immersionCard: {
    width: (width - 64) / 3,
    aspectRatio: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  immersionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 8,
  },
  immersionEmoji: {
    fontSize: 24,
  },
  immersionName: {
    fontSize: 11,
    fontWeight: '600' as const,
    textAlign: 'center' as const,
  },
  testimonialCard: {
    width: 300,
    padding: 20,
    borderRadius: 16,
    marginLeft: 20,
  },
  testimonialHeader: {
    flexDirection: 'row' as const,
    marginBottom: 12,
  },
  testimonialAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  testimonialInfo: {
    flex: 1,
    justifyContent: 'center' as const,
  },
  testimonialName: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 2,
  },
  testimonialCourse: {
    fontSize: 14,
  },
  ratingContainer: {
    flexDirection: 'row' as const,
    marginBottom: 12,
    gap: 2,
  },
  testimonialText: {
    fontSize: 14,
    lineHeight: 20,
  },
  placementCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  placementAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
  },
  placementInfo: {
    flex: 1,
  },
  placementName: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  placementRole: {
    fontSize: 14,
  },
  placementPackage: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
});
