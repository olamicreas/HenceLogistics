import React, { useState } from 'react';
import { View, StatusBar, ScrollView, Text, TouchableOpacity, Switch, TextInput, Alert, Linking, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext, BASE_URL } from './context/AppProvider';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import DriverDashboard from './screens/DriverDashboard';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import CreateJobScreen from './screens/CreateJobScreen';
import ProfileScreen from './screens/ProfileScreen';
import AccountHubScreen from './screens/AccountHubScreen'; 
import PaymentScreen from './screens/PaymentScreen';
import { styles } from './styles';

// Reusable Back Header for Sub-screens
function SubScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <View style={localStyles.subHeader}>
      <TouchableOpacity onPress={onBack} style={localStyles.backButton} activeOpacity={0.7}>
        <Ionicons name="arrow-back" size={20} color="#0F1A14" />
      </TouchableOpacity>
      <Text style={localStyles.subHeaderTitle}>{title}</Text>
      <View style={{ width: 36 }} />
    </View>
  );
}

function SupportScreen({ onBack }: { onBack: () => void }) {
  const { user } = useAppContext();
  const isDriver = user?.role === 'driver' || user?.role?.value === 'driver';
  return (
    <View style={{ flex: 1, backgroundColor: '#F4F8F6' }}>
      <SubScreenHeader title="Help & Support" onBack={onBack} />
      <ScrollView style={{ flex: 1, padding: 14 }}>
        <Text style={localStyles.sdiv}>Get in touch</Text>
        <View style={localStyles.card}>
          <TouchableOpacity style={localStyles.supRow} onPress={() => Linking.openURL('https://hence.ie/contact-support.html')}>
            <View style={localStyles.supIco}><Ionicons name="chatbubbles" size={16} color="#1A7A4A" /></View>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>Contact Support</Text>
              <Text style={localStyles.supSub}>Message the Hence team online</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#B8CEC3" />
          </TouchableOpacity>
          
          <TouchableOpacity style={localStyles.supRow} onPress={() => Linking.openURL('https://hence.ie/help-centre.html')}>
            <View style={localStyles.supIco}><Ionicons name="document-text" size={16} color="#1A7A4A" /></View>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>Help Centre</Text>
              <Text style={localStyles.supSub}>Policies, guides & help</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#B8CEC3" />
          </TouchableOpacity>

          <TouchableOpacity style={localStyles.supRow} onPress={() => Linking.openURL('https://hence.ie/faq.html')}>
            <View style={localStyles.supIco}><Ionicons name="help-circle" size={16} color="#1A7A4A" /></View>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>FAQ</Text>
              <Text style={localStyles.supSub}>Answers on bookings & payments</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#B8CEC3" />
          </TouchableOpacity>

          <TouchableOpacity style={localStyles.supRow} onPress={() => Linking.openURL(isDriver ? 'https://hence.ie/driver-guide.html' : 'https://hence.ie/customer-guide.html')}>
            <View style={localStyles.supIco}><Ionicons name="book" size={16} color="#1A7A4A" /></View>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>{isDriver ? 'Driver Guide' : 'Customer Guide'}</Text>
              <Text style={localStyles.supSub}>Step-by-step instructions</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#B8CEC3" />
          </TouchableOpacity>

          <TouchableOpacity style={[localStyles.supRow, { borderBottomWidth: 0 }]} onPress={() => Linking.openURL('https://hence.ie/safety.html')}>
            <View style={localStyles.supIco}><Ionicons name="shield-checkmark" size={16} color="#1A7A4A" /></View>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>Safety &amp; Handover</Text>
              <Text style={localStyles.supSub}>How we keep deliveries safe</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#B8CEC3" />
          </TouchableOpacity>
        </View>

        <Text style={localStyles.sdiv}>Something wrong with an order?</Text>
        <View style={localStyles.card}>
          <TouchableOpacity style={[localStyles.supRow, { borderBottomWidth: 0 }]} onPress={() => Linking.openURL('mailto:info@hencedelivery.com?subject=Order%20Issue%20Report')}>
            <View style={[localStyles.supIco, { backgroundColor: '#FEF3E2', borderColor: '#D4860A' }]}>
              <Ionicons name="alert-circle" size={16} color="#D4860A" />
            </View>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>Report an Issue</Text>
              <Text style={localStyles.supSub}>Damaged item, late delivery, etc.</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#B8CEC3" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function SettingsScreen({ onBack }: { onBack: () => void }) {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F8F6' }}>
      <SubScreenHeader title="Account Settings" onBack={onBack} />
      <ScrollView style={{ flex: 1, padding: 14 }}>
        <Text style={[localStyles.sdiv, { marginTop: 4 }]}>Notifications</Text>
        <View style={localStyles.card}>
          <View style={localStyles.setRow}>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>Push Notifications</Text>
              <Text style={localStyles.supSub}>Order updates and driver alerts</Text>
            </View>
            <Switch value={push} onValueChange={setPush} trackColor={{ true: '#1A7A4A', false: '#D4E2DA' }} />
          </View>

          <View style={[localStyles.setRow, { borderBottomWidth: 0 }]}>
            <View style={localStyles.supInfo}>
              <Text style={localStyles.supTitle}>Email Updates</Text>
              <Text style={localStyles.supSub}>Receipts and account notices</Text>
            </View>
            <Switch value={email} onValueChange={setEmail} trackColor={{ true: '#1A7A4A', false: '#D4E2DA' }} />
          </View>
        </View>

        <Text style={localStyles.sdiv}>Support & Legal</Text>
        <View style={localStyles.card}>
          <TouchableOpacity style={localStyles.setRow} onPress={() => Linking.openURL('https://hence.ie/help-centre.html')}>
            <Text style={localStyles.supTitle}>Help Centre</Text>
            <Ionicons name="chevron-forward" size={20} color="#7A9080" />
          </TouchableOpacity>
          <TouchableOpacity style={localStyles.setRow} onPress={() => Linking.openURL('https://hence.ie/terms-of-service.html')}>
            <Text style={localStyles.supTitle}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={20} color="#7A9080" />
          </TouchableOpacity>
          <TouchableOpacity style={localStyles.setRow} onPress={() => Linking.openURL('https://hence.ie/privacy-policy.html')}>
            <Text style={localStyles.supTitle}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color="#7A9080" />
          </TouchableOpacity>
          <TouchableOpacity style={[localStyles.setRow, { borderBottomWidth: 0 }]} onPress={() => Linking.openURL('https://hence.ie/cookie-policy.html')}>
            <Text style={localStyles.supTitle}>Cookie Policy</Text>
            <Ionicons name="chevron-forward" size={20} color="#7A9080" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function DeleteScreen({ token, logout, onBack }: { token: string; logout: () => void; onBack: () => void }) {
  const [mode, setMode] = useState<'deactivate' | 'delete'>('deactivate');
  const [confirmText, setConfirmText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (confirmText.trim().toUpperCase() !== 'DELETE') {
      Alert.alert('Verification Failed', 'Please type DELETE to confirm.');
      return;
    }
    setSubmitting(true);
    try {
      const endpoint = mode === 'delete' ? `${BASE_URL}/auth/users/me` : `${BASE_URL}/auth/users/me/deactivate`;
      const method = mode === 'delete' ? 'DELETE' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.detail || `Request failed (${res.status})`);
      }
      Alert.alert(
        'Confirmed',
        mode === 'delete' ? 'Account permanently deleted.' : 'Account deactivated.',
        [{ text: 'OK', onPress: () => { logout(); } }]
      );
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Could not update account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F8F6' }}>
      <SubScreenHeader title="Account Deactivation" onBack={onBack} />
      <ScrollView style={{ flex: 1, padding: 14 }}>
        <View style={{ alignItems: 'center', paddingVertical: 16 }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#FDEDEC', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
            <Ionicons name="alert-circle" size={24} color="#C0392B" />
          </View>
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#0F1A14' }}>This affects your account</Text>
          <Text style={{ fontSize: 12, color: '#7A9080', marginTop: 4, lineHeight: 18, textAlign: 'center' }}>
            Choose whether to pause your account temporarily or remove it permanently. This cannot be undone once confirmed.
          </Text>
        </View>

        <View style={[localStyles.card, { padding: 12 }]}>
          <TouchableOpacity style={{ flexDirection: 'row', gap: 10, paddingBottom: 12, borderBottomWidth: 1, borderColor: '#D4E2DA' }} onPress={() => setMode('deactivate')}>
            <Ionicons name={mode === 'deactivate' ? "radio-button-on" : "radio-button-off"} size={18} color={mode === 'deactivate' ? '#1A7A4A' : '#B8CEC3'} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13, fontWeight: '500', color: '#0F1A14' }}>Deactivate my account</Text>
              <Text style={{ fontSize: 11, color: '#7A9080', marginTop: 2 }}>Temporary: hides your profile and pauses bookings. You can log back in anytime to reactivate.</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={{ flexDirection: 'row', gap: 10, paddingTop: 12 }} onPress={() => setMode('delete')}>
            <Ionicons name={mode === 'delete' ? "radio-button-on" : "radio-button-off"} size={18} color={mode === 'delete' ? '#C0392B' : '#B8CEC3'} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13, fontWeight: '500', color: '#C0392B' }}>Delete my account permanently</Text>
              <Text style={{ fontSize: 11, color: '#7A9080', marginTop: 2 }}>Removes your profile, order history and saved details. This cannot be reversed.</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 14 }}>
          <Text style={{ fontSize: 10, fontWeight: '600', color: '#3D5046', textTransform: 'uppercase', marginBottom: 5 }}>Type DELETE to confirm</Text>
          <TextInput 
            style={{ width: '100%', padding: 12, borderWidth: 1, borderColor: '#D4E2DA', borderRadius: 8, fontSize: 13, color: '#0F1A14', backgroundColor: '#fff' }} 
            placeholder="DELETE" 
            value={confirmText} 
            onChangeText={setConfirmText} 
            autoCapitalize="characters"
          />
        </View>

        <TouchableOpacity 
          style={{ width: '100%', marginTop: 14, padding: 13, backgroundColor: submitting ? '#7A9080' : '#1A7A4A', borderRadius: 10, alignItems: 'center' }} 
          disabled={submitting}
          onPress={handleConfirm}
        >
          {submitting ? <ActivityIndicator color="white" /> : <Text style={{ color: 'white', fontSize: 13, fontWeight: '500' }}>Continue</Text>}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// 🔥 APP ROOT COMPONENT
export default function AppRoot() {
  const { token, currentScreen, user, logout, setCurrentScreen } = useAppContext();

  const isDriver = user?.role === 'driver' || user?.role?.value === 'driver';
  
  // Show bottom nav across main operational tabs and hubs
  const showBottomNav = token && (
    (!isDriver && (currentScreen === 'home' || currentScreen === 'create-job' || currentScreen === 'account-hub' || currentScreen === 'support' || currentScreen === 'payment')) ||
    (isDriver && (currentScreen === 'home' || currentScreen === 'driver-dashboard' || currentScreen === 'account-hub'))
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#2E8B57' }}>
      <StatusBar barStyle="light-content" backgroundColor="#2E8B57" />
      
      {token && <Header />}
      
      <View style={{ flex: 1, backgroundColor: '#F4F8F6' }}>
        {!token && <AuthScreen />}

        {/* CUSTOMER ROUTES */}
        {token && !isDriver && currentScreen === 'home' && <HomeScreen />}
        {token && !isDriver && currentScreen === 'create-job' && <CreateJobScreen />}

        {/* ACCOUNT & SUPPORT ROUTES WITH BACK NAVIGATION */}
        {token && currentScreen === 'account-hub' && <AccountHubScreen />}
        {token && currentScreen === 'profile' && <ProfileScreen />}
        {token && currentScreen === 'payment' && <PaymentScreen onBack={() => setCurrentScreen('home')} />}
        {token && currentScreen === 'support' && <SupportScreen onBack={() => setCurrentScreen('home')} />}
        {token && currentScreen === 'settings' && <SettingsScreen onBack={() => setCurrentScreen('account-hub')} />}
        {token && currentScreen === 'delete' && <DeleteScreen token={token} logout={logout} onBack={() => setCurrentScreen('account-hub')} />}

        {/* DRIVER ROUTE */}
        {token && isDriver && !['profile', 'support', 'settings', 'delete', 'account-hub', 'payment'].includes(currentScreen) && <DriverDashboard />}
      </View>

      {showBottomNav && <BottomNav />}
    </View>
  );
}

const localStyles = StyleSheet.create({
  subHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#D4E2DA' },
  backButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F4F8F6', alignItems: 'center', justifyContent: 'center' },
  subHeaderTitle: { fontSize: 15, fontWeight: '600', color: '#0F1A14' },
  sdiv: { fontSize: 10, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, color: '#7A9080', marginVertical: 10 },
  card: { backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#D4E2DA', overflow: 'hidden' },
  supRow: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderColor: '#D4E2DA' },
  supIco: { width: 34, height: 34, borderRadius: 9, backgroundColor: '#E8F5EE', borderWidth: 1, borderColor: '#C5E8D4', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  supInfo: { flex: 1 },
  supTitle: { fontSize: 13, fontWeight: '500', color: '#0F1A14' },
  supSub: { fontSize: 11, color: '#7A9080', marginTop: 2 },
  setRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 12, borderBottomWidth: 1, borderColor: '#D4E2DA' }
});