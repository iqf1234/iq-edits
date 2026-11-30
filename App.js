import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://YOUR_PROJECT_REF.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('ffwxum@gmail.com');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [activeTab, setActiveTab] = useState('home');
  const [selectedItem, setSelectedItem] = useState('4K / 120fps');

  const quickCircles = [
    { id: '4k', label: '4K / 120fps' },
    { id: 'cc', label: 'فلاتر CC' },
    { id: 'logo', label: 'لوجو' },
    { id: 'ai', label: 'AI ذكي' },
    { id: 'pro', label: 'VIP' },
  ];

  const gridItems = [
    { id: '1', title: 'مونتاج فيديو', badge: '4K / 120fps' },
    { id: '2', title: 'تصميم صور', badge: 'PRO' },
    { id: '3', title: 'صناعة لوجو', badge: 'BRAND' },
    { id: '4', title: 'توليد AI', badge: 'NEW' },
    { id: '5', title: 'تدرج لوني CC', badge: 'COLOR' },
    { id: '6', title: 'مشاريعي', badge: 'CLOUD' },
  ];

  async function handleAuth() {
    setMessage('');
    if (!email.trim() || !password.trim()) {
      setMessage('اكتب البريد الإلكتروني وكلمة السر.');
      return;
    }
    setLoading(true);
    try {
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        if (data?.user) setUser(data.user);
        setMessage('تم إنشاء الحساب بنجاح.');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        setUser(data.user);
      }
    } catch (err) {
      setMessage(err.message || 'خطأ في تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setActiveTab('home');
    setMessage('');
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#09090b" />
        <ScrollView contentContainerStyle={styles.authContent}>
          <View style={styles.bigAvatar}>
            <Text style={styles.bigAvatarText}>IQ</Text>
          </View>
          <Text style={styles.appNameBig}>IQ Edits</Text>
          <Text style={styles.appTagBig}>Iraq Edits Studio</Text>

          <Text style={styles.authTitle}>
            {isRegister ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="البريد الإلكتروني"
            placeholderTextColor="#71717a"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="كلمة السر"
            placeholderTextColor="#71717a"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleAuth}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#09090b" />
            ) : (
              <Text style={styles.primaryBtnText}>
                {isRegister ? 'إنشاء الحساب' : 'دخول'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchBtn}
            onPress={() => {
              setIsRegister(!isRegister);
              setMessage('');
            }}
          >
            <Text style={styles.switchText}>
              {isRegister
                ? 'عندك حساب؟ سجل دخول'
                : 'ما عندك حساب؟ أنشئ حساباً'}
            </Text>
          </TouchableOpacity>

          {!!message && (
            <View style={styles.statusBanner}>
              <Text style={styles.statusText}>{message}</Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#09090b" />

      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>IQ</Text>
          </View>
          <View>
            <Text style={styles.appName}>IQ Edits</Text>
            <Text style={styles.appTag}>Iraq Edits Studio</Text>
          </View>
        </View>

        <View style={styles.topActions}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setActiveTab('profile')}
          >
            <Text style={styles.iconBtnText}>حسابي</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>خروج</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.storiesRow}
        >
          {quickCircles.map((item) => {
            const isSelected = selectedItem === item.label;
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.storyItem}
                onPress={() => setSelectedItem(item.label)}
              >
                <View
                  style={[styles.storyRing, isSelected && styles.storyRingActive]}
                >
                  <View style={styles.storyInner}>
                    <Text style={styles.storyInnerText}>IQ</Text>
                  </View>
                </View>
                <Text style={styles.storyLabel} numberOfLines={1}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.segmentBar}>
          <TouchableOpacity
            style={[styles.segmentBtn, activeTab === 'home' && styles.segmentActive]}
            onPress={() => setActiveTab('home')}
          >
            <Text style={styles.segmentText}>الاستكشاف</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTab === 'profile' && styles.segmentActive,
            ]}
            onPress={() => setActiveTab('profile')}
          >
            <Text style={styles.segmentText}>الملف والحساب</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'home' ? (
          <View style={styles.grid}>
            {gridItems.map((box) => (
              <TouchableOpacity
                key={box.id}
                style={styles.gridCard}
                onPress={() => setSelectedItem(box.title)}
              >
                <Text style={styles.gridBadge}>{box.badge}</Text>
                <Text style={styles.gridTitle}>{box.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.profileBox}>
            <View style={styles.bigAvatar}>
              <Text style={styles.bigAvatarText}>IQ</Text>
            </View>
            <Text style={styles.profileName}>{user.email}</Text>
            <Text style={styles.profileSub}>حساب IQ Edits متصل بقاعدة البيانات</Text>
          </View>
        )}

        <View style={styles.statusBanner}>
          <Text style={styles.statusText}>المحدد حالياً: {selectedItem}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => setActiveTab('home')}>
          <Text
            style={[
              styles.bottomText,
              activeTab === 'home' && styles.bottomTextActive,
            ]}
          >
            الرئيسية
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSelectedItem('إنشاء مشروع جديد')}>
          <Text style={styles.plusBtn}>＋</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('profile')}>
          <Text
            style={[
              styles.bottomText,
              activeTab === 'profile' && styles.bottomTextActive,
            ]}
          >
            الحساب
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090b' },
  authContent: { padding: 24, paddingTop: 48 },
  appNameBig: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
  },
  appTagBig: {
    color: '#a1a1aa',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 24,
  },
  authTitle: {
    color: '#fbbf24',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 14,
  },
  input: {
    backgroundColor: '#141417',
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: '#f59e0b',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { color: '#09090b', fontSize: 16, fontWeight: '900' },
  switchBtn: { marginTop: 14, alignItems: 'center', padding: 6 },
  switchText: { color: '#fbbf24', fontSize: 14, fontWeight: '700' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#18181b',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#f59e0b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: '#09090b', fontWeight: '900', fontSize: 16 },
  appName: { color: '#ffffff', fontWeight: '900', fontSize: 18 },
  appTag: { color: '#a1a1aa', fontSize: 11 },
  topActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    backgroundColor: '#18181b',
    borderWidth: 1,
    borderColor: '#27272a',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  iconBtnText: { color: '#fbbf24', fontWeight: '700', fontSize: 12 },
  logoutBtn: {
    backgroundColor: '#18181b',
    borderWidth: 1,
    borderColor: '#3f3f46',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  logoutText: { color: '#f4f4f5', fontWeight: '700', fontSize: 12 },
  scrollContent: { paddingBottom: 80 },
  storiesRow: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#18181b',
  },
  storyItem: { alignItems: 'center', marginRight: 14, width: 68 },
  storyRing: {
    width: 62,
    height: 62,
    borderRadius: 31,
    padding: 2,
    borderWidth: 2,
    borderColor: '#3f3f46',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  storyRingActive: { borderColor: '#f59e0b' },
  storyInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#18181b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyInnerText: { color: '#ffffff', fontWeight: '800', fontSize: 14 },
  storyLabel: { color: '#e4e4e7', fontSize: 11, textAlign: 'center' },
  segmentBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#18181b',
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  segmentActive: { borderBottomColor: '#f59e0b' },
  segmentText: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  gridCard: {
    width: '31.3%',
    aspectRatio: 0.9,
    margin: '1%',
    backgroundColor: '#141417',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#27272a',
    padding: 10,
    justifyContent: 'space-between',
  },
  gridBadge: {
    color: '#fbbf24',
    fontSize: 10,
    fontWeight: '800',
    backgroundColor: '#27272a',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  gridTitle: { color: '#ffffff', fontWeight: '800', fontSize: 13 },
  profileBox: { alignItems: 'center', padding: 28 },
  bigAvatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#f59e0b',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 12,
  },
  bigAvatarText: { color: '#09090b', fontSize: 26, fontWeight: '900' },
  profileName: { color: '#ffffff', fontSize: 18, fontWeight: '800' },
  profileSub: { color: '#a1a1aa', fontSize: 13, marginTop: 6, textAlign: 'center' },
  statusBanner: {
    marginHorizontal: 14,
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#18181b',
  },
  statusText: { color: '#fde68a', fontSize: 13, fontWeight: '700', textAlign: 'center' },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 56,
    backgroundColor: '#09090b',
    borderTopWidth: 1,
    borderTopColor: '#18181b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  bottomText: { color: '#a1a1aa', fontWeight: '700', fontSize: 13 },
  bottomTextActive: { color: '#f59e0b' },
  plusBtn: {
    color: '#09090b',
    backgroundColor: '#f59e0b',
    width: 34,
    height: 34,
    lineHeight: 34,
    textAlign: 'center',
    borderRadius: 10,
    fontSize: 20,
    fontWeight: '900',
  },
});
