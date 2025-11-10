import { useAuth } from '@/contexts/AuthContext';
import { AccentColor, ThemeMode, useTheme } from '@/contexts/ThemeContext';
import { router } from 'expo-router';
import {
  Award,
  Bell,
  Briefcase,
  Calendar,
  ChevronRight,
  PaintRoller,
  LogIn,
  LogOut,
  MessageCircle,
  Moon,
  Palette,
  Settings,
  Sun,
  User,
  Users,
} from 'lucide-react-native';
import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ACCENT_COLORS: { color: AccentColor; label: string; value: string }[] = [
  { color: 'orange', label: 'Orange', value: '#FF6B35' },
  { color: 'yellow', label: 'Yellow', value: '#FFB800' },
  { color: 'blue', label: 'Blue', value: '#3B82F6' },
  { color: 'green', label: 'Green', value: '#10B981' },
  { color: 'purple', label: 'Purple', value: '#8B5CF6' },
];

export default function ProfileScreen() {
  const { colors, themeMode, accentColor, updateThemeMode, updateAccentColor } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const insets = useSafeAreaInsets();

  const MenuButton = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    showChevron = true,
  }: {
    icon: any;
    title: string;
    subtitle?: string;
    onPress: () => void;
    showChevron?: boolean;
  }) => (
    <Pressable
      style={[styles.menuButton, { backgroundColor: colors.card }]}
      onPress={onPress}
    >
      <View style={[styles.menuIcon, { backgroundColor: colors.primary + '20' }]}>
        <Icon color={colors.primary} size={20} />
      </View>
      <View style={styles.menuText}>
        <Text style={[styles.menuTitle, { color: colors.text }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {showChevron && <ChevronRight color={colors.textSecondary} size={20} />}
    </Pressable>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ paddingTop: insets.top }}>
        {isAuthenticated && user ? (
          <View style={[styles.profileHeader, { backgroundColor: colors.card }]}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <View style={styles.profileInfo}>
              <Text style={[styles.userName, { color: colors.text }]}>
                {user.name}
              </Text>
              <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
                {user.email}
              </Text>
              <View style={[styles.roleBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.roleBadgeText}>
                  {user.role === 'admin' ? 'Admin' : 'Student'}
                </Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.loginPrompt}>
            <View style={[styles.loginIcon, { backgroundColor: colors.primary + '20' }]}>
              <User color={colors.primary} size={32} />
            </View>
            <Text style={[styles.loginTitle, { color: colors.text }]}>
              Sign in to access all features
            </Text>
            <Pressable
              style={[styles.loginButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/login' as any)}
            >
              <LogIn color="#FFFFFF" size={20} />
              <Text style={styles.loginButtonText}>Sign In</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Theme Settings
          </Text>

          <View style={[styles.themeCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.themeLabel, { color: colors.text }]}>
              Appearance
            </Text>
            <View style={styles.themeButtons}>
              {(['light', 'dark', 'auto'] as ThemeMode[]).map((mode) => (
                <Pressable
                  key={mode}
                  style={[
                    styles.themeButton,
                    {
                      backgroundColor:
                        themeMode === mode ? colors.primary : colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => updateThemeMode(mode)}
                >
                  {mode === 'light' && (
                    <Sun
                      color={themeMode === mode ? '#FFFFFF' : colors.text}
                      size={20}
                    />
                  )}
                  {mode === 'dark' && (
                    <Moon
                      color={themeMode === mode ? '#FFFFFF' : colors.text}
                      size={20}
                    />
                  )}
                  {mode === 'auto' && (
                    <Settings
                      color={themeMode === mode ? '#FFFFFF' : colors.text}
                      size={20}
                    />
                  )}
                  <Text
                    style={[
                      styles.themeButtonText,
                      {
                        color: themeMode === mode ? '#FFFFFF' : colors.text,
                      },
                    ]}
                  >
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={[styles.themeCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.themeLabel, { color: colors.text }]}>
              Accent Color
            </Text>
            <View style={styles.colorButtons}>
              {ACCENT_COLORS.map((item) => (
                <Pressable
                  key={item.color}
                  style={[
                    styles.colorButton,
                    {
                      backgroundColor: item.value,
                      borderWidth: accentColor === item.color ? 3 : 0,
                      borderColor: colors.text,
                    },
                  ]}
                  onPress={() => updateAccentColor(item.color)}
                >
                  {accentColor === item.color && (
                    <Palette color="#FFFFFF" size={16} />
                  )}
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Quick Access
          </Text>
          <MenuButton
            icon={MessageCircle}
            title="Chat Buddy"
            subtitle="AI assistant for course queries"
            onPress={() => router.push('/chatbot' as any)}
          />
          <MenuButton
            icon={PaintRoller}
            title="Games"
            subtitle="Fun learning games"
            onPress={() => router.push('/games' as any)}
          />
          <MenuButton
            icon={Briefcase}
            title="Job Portal"
            subtitle="Browse job opportunities"
            onPress={() => router.push('/jobs' as any)}
          />
          <MenuButton
            icon={Calendar}
            title="Events & Activities"
            subtitle="Upcoming tech events"
            onPress={() => router.push('/events' as any)}
          />
        </View>

        {isAuthenticated && user && (
          <>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                My Dashboard
              </Text>
              <MenuButton
                icon={Calendar}
                title="Attendance"
                subtitle="View your attendance record"
                onPress={() => router.push('/attendance' as any)}
              />
              <MenuButton
                icon={Award}
                title="Certificates"
                subtitle="Download your certificates"
                onPress={() => router.push('/my-certificates' as any)}
              />
              <MenuButton
                icon={Users}
                title="Mock Interviews"
                subtitle="Check interview scores"
                onPress={() => router.push('/mock-interviews' as any)}
              />
            </View>

            {user.role === 'admin' && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Admin Panel
                </Text>
                <MenuButton
                  icon={Users}
                  title="Manage Students"
                  subtitle="Add, edit and view trainees"
                  onPress={() => router.push('/admin/students' as any)}
                />
                <MenuButton
                  icon={Award}
                  title="Generate Certificates"
                  subtitle="Create and issue certificates"
                  onPress={() => router.push('/admin/certificates' as any)}
                />
                <MenuButton
                  icon={Calendar}
                  title="Mark Attendance"
                  subtitle="QR scanner & notifications"
                  onPress={() => router.push('/admin/attendance' as any)}
                />
                <MenuButton
                  icon={Briefcase}
                  title="Jobs & Events"
                  subtitle="Post jobs and manage events"
                  onPress={() => router.push('/admin/jobs-events' as any)}
                />
              </View>
            )}
          </>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Other
          </Text>
          <MenuButton
            icon={Bell}
            title="Notifications"
            onPress={() => alert('Notifications')}
          />
          <MenuButton
            icon={Settings}
            title="Settings"
            onPress={() => alert('Settings')}
          />
        </View>

        {isAuthenticated && (
          <View style={[styles.section, { marginBottom: insets.bottom + 20 }]}>
            <Pressable
              style={[styles.logoutButton, { backgroundColor: colors.error + '20' }]}
              onPress={logout}
            >
              <LogOut color={colors.error} size={20} />
              <Text style={[styles.logoutText, { color: colors.error }]}>
                Sign Out
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    flexDirection: 'row' as const,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
    borderRadius: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center' as const,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: 8,
  },
  roleBadge: {
    alignSelf: 'flex-start' as const,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600' as const,
  },
  loginPrompt: {
    alignItems: 'center' as const,
    padding: 32,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
  },
  loginIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 16,
  },
  loginTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    textAlign: 'center' as const,
    marginBottom: 20,
  },
  loginButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  themeCard: {
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 12,
  },
  themeButtons: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  themeButton: {
    flex: 1,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  themeButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  colorButtons: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  colorButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  menuButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 8,
    borderRadius: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
  },
  logoutButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: 16,
    marginHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
});
