import { useState, useCallback } from 'react';
import {
  SafeAreaView, ScrollView, View, Text, TouchableOpacity, TextInput,
  Modal, ActivityIndicator, StyleSheet, StatusBar,
} from 'react-native';
import { useFonts, Fraunces_600SemiBold, Fraunces_700Bold } from '@expo-google-fonts/fraunces';
import { Karla_400Regular, Karla_500Medium, Karla_700Bold, Karla_800ExtraBold } from '@expo-google-fonts/karla';
import { IBMPlexMono_500Medium } from '@expo-google-fonts/ibm-plex-mono';
import { colors, fonts } from './theme';
import { Check, ChevronRight, Star, Pin, Bell, Plus, Basket, Fix, House, HomeNav, Clock, Logo } from './icons';
import { submitHelperApplication, submitVisitRequest } from './data';

const TASK_TYPES = {
  checkin: { label: 'Check-in visit', Icon: House },
  grocery: { label: 'Grocery run', Icon: Basket },
  doctor: { label: 'Doctor visit', Icon: Plus },
  repair: { label: 'Home repair look', Icon: Fix },
};
const TIMING_TYPES = {
  today: { label: 'Today', sub: 'Matched as soon as possible' },
  weekend: { label: 'This weekend', sub: 'Ana or another vetted helper visits' },
  weekly: { label: 'Every week', sub: 'Recurring check-in, cancel anytime' },
};
const UPCOMING = { task: 'checkin', when: 'Scheduled — this Friday' };
const SEED_VISITS = [
  { task: 'checkin', when: '2 days ago', note: "Everything's good — she made tea, we chatted a while. Bought the bread and milk from the list.", loc: 'Chișinău, Botanica' },
  { task: 'doctor', when: '1 week ago', note: 'Accompanied her to the cardiologist appointment. All good — next check-up in 3 months.', loc: 'Chișinău, Centru' },
  { task: 'repair', when: '3 weeks ago', note: 'Looked at the leaking kitchen tap, tightened the fitting. Resolved, no parts needed.', loc: 'Chișinău, Botanica' },
];

function Avatar({ letter, tone = 'sage', size = 48, fontSize = 18 }) {
  const bg = tone === 'sage' ? colors.sage : colors.clay;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: fonts.display, color: colors.white, fontSize }}>{letter}</Text>
    </View>
  );
}

function Btn({ title, onPress, variant = 'primary', disabled }) {
  const style = variant === 'primary' ? styles.btnPrimary : variant === 'secondary' ? styles.btnSecondary : styles.btnGhost;
  const textStyle = variant === 'primary' ? styles.btnPrimaryText : styles.btnSecondaryText;
  return (
    <TouchableOpacity style={[style, disabled && { opacity: 0.4 }]} onPress={onPress} disabled={disabled} activeOpacity={0.8}>
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
}

function ProofCard({ visit }) {
  const { Icon } = TASK_TYPES[visit.task];
  return (
    <View>
      <View style={styles.proofPhoto}><Icon size={44} color={colors.ink} /></View>
      <View style={styles.proofMetaRow}><Clock size={14} color={colors.clay} /><Text style={styles.proofMetaText}>{visit.when}</Text></View>
      <View style={styles.proofMetaRow}><Pin size={14} color={colors.clay} /><Text style={styles.proofMetaText}>Confirmed near {visit.loc}</Text></View>
      <View style={styles.proofNote}>
        <Text style={styles.proofNoteWho}>NOTE FROM ANA</Text>
        <Text style={styles.proofNoteText}>{visit.note}</Text>
      </View>
    </View>
  );
}

function TimelineRow({ visit, upcoming, onPress }) {
  const { label, Icon } = TASK_TYPES[visit.task];
  return (
    <TouchableOpacity style={[styles.timelineItem, upcoming && styles.timelineItemUpcoming]} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.timelineThumb}><Icon size={19} color={colors.clay} /></View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.timelineTitle, upcoming && { color: colors.clay }]}>{label}</Text>
        <Text style={styles.timelineDate}>{visit.when}</Text>
      </View>
      {!upcoming && <ChevronRight size={16} color={colors.muted} />}
    </TouchableOpacity>
  );
}

function RequestFlow({ visible, onClose, onComplete }) {
  const [step, setStep] = useState('task');
  const [task, setTask] = useState(null);
  const [timing, setTiming] = useState(null);

  const reset = () => { setStep('task'); setTask(null); setTiming(null); };
  const close = () => { reset(); onClose(); };

  const send = () => {
    setStep('matching');
    setTimeout(() => setStep('matched'), 1400);
  };
  const confirmMatch = () => {
    setStep('progress');
    setTimeout(() => setStep('complete'), 1400);
  };
  const finish = () => {
    onComplete({
      task, when: 'Just now', loc: 'Chișinău, Botanica',
      note: "Everything's good — she made tea, we chatted a while. Bought the bread and milk from the list.",
    });
    // Saves the real request to Firestore in the background. If firebaseConfig.js
    // still has placeholder keys, this just fails quietly — the demo above still works.
    submitVisitRequest({ task, timing }).catch(() => {});
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={close}>
      <SafeAreaView style={styles.modalRoot}>
        <View style={styles.modalHead}>
          <TouchableOpacity style={styles.closeBtn} onPress={close}><Text style={{ fontSize: 16, color: colors.ink }}>✕</Text></TouchableOpacity>
        </View>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
          {step === 'task' && (
            <>
              <Text style={styles.eyebrow}>STEP 1 OF 3</Text>
              <Text style={styles.heading}>What does Mama need?</Text>
              <View style={styles.taskGrid}>
                {Object.entries(TASK_TYPES).map(([id, t]) => (
                  <TouchableOpacity key={id} style={[styles.taskOpt, task === id && styles.taskOptSelected]} onPress={() => setTask(id)} activeOpacity={0.8}>
                    <View style={[styles.taskIconWrap, task === id && { backgroundColor: colors.goldSoft }]}><t.Icon size={19} color={colors.clay} /></View>
                    <Text style={styles.taskLabel}>{t.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}
          {step === 'timing' && (
            <>
              <Text style={styles.eyebrow}>STEP 2 OF 3</Text>
              <Text style={styles.heading}>When?</Text>
              {Object.entries(TIMING_TYPES).map(([id, t]) => (
                <TouchableOpacity key={id} style={[styles.timingOpt, timing === id && styles.timingOptSelected]} onPress={() => setTiming(id)} activeOpacity={0.8}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.timingT}>{t.label}</Text>
                    <Text style={styles.timingS}>{t.sub}</Text>
                  </View>
                  <View style={[styles.radio, timing === id && styles.radioSelected]} />
                </TouchableOpacity>
              ))}
            </>
          )}
          {step === 'review' && (
            <>
              <Text style={styles.eyebrow}>STEP 3 OF 3</Text>
              <Text style={styles.heading}>Confirm request</Text>
              <View style={styles.card}>
                <View style={styles.summaryRow}><Text style={styles.summaryK}>For</Text><Text style={styles.summaryV}>Mama, Chișinău</Text></View>
                <View style={styles.summaryRow}><Text style={styles.summaryK}>Task</Text><Text style={styles.summaryV}>{TASK_TYPES[task].label}</Text></View>
                <View style={[styles.summaryRow, { borderBottomWidth: 0 }]}><Text style={styles.summaryK}>Timing</Text><Text style={styles.summaryV}>{TIMING_TYPES[timing].label}</Text></View>
              </View>
              <Text style={styles.hint}>You'll only be charged once the visit is completed and logged</Text>
            </>
          )}
          {(step === 'matching' || step === 'progress') && (
            <View style={styles.loadingWrap}>
              <ActivityIndicator size="large" color={colors.gold} />
              <Text style={styles.loadingTitle}>{step === 'matching' ? 'Finding a vetted helper near Chișinău…' : 'Ana is on the visit…'}</Text>
              <Text style={styles.loadingSub}>{step === 'matching' ? 'Checking availability and background-check status' : "You'll get proof the moment it's done"}</Text>
            </View>
          )}
          {step === 'matched' && (
            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.eyebrow, { textAlign: 'center' }]}>YOU'RE MATCHED</Text>
              <View style={{ marginVertical: 6 }}>
                <Avatar letter="A" tone="clay" size={78} fontSize={28} />
                <View style={styles.badgeCheck}><Check size={12} color="#fff" /></View>
              </View>
              <Text style={styles.helperName}>Ana P.</Text>
              <View style={styles.ratingRow}><Star size={14} color={colors.gold} /><Text style={styles.ratingText}>4.9 · 61 visits</Text></View>
              <Text style={styles.helperBio}>Local helper in Chișinău · Background checked · 3 years experience caring for elderly clients</Text>
            </View>
          )}
          {step === 'complete' && task && (
            <>
              <Text style={[styles.eyebrow, { textAlign: 'center' }]}>VISIT COMPLETE</Text>
              <ProofCard visit={{ task, when: 'Just now', loc: 'Chișinău, Botanica', note: "Everything's good — she made tea, we chatted a while. Bought the bread and milk from the list." }} />
            </>
          )}
        </ScrollView>
        <View style={styles.modalFoot}>
          {step === 'task' && <Btn title="Continue" disabled={!task} onPress={() => setStep('timing')} />}
          {step === 'timing' && <Btn title="Continue" disabled={!timing} onPress={() => setStep('review')} />}
          {step === 'review' && <Btn title="Send request" onPress={send} />}
          {step === 'matched' && <Btn title="Confirm match" onPress={confirmMatch} />}
          {step === 'complete' && <Btn title="Done" onPress={finish} />}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

function ViewProof({ visible, visit, onClose }) {
  if (!visit) return null;
  const { label } = TASK_TYPES[visit.task];
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.modalRoot}>
        <View style={styles.modalHead}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}><Text style={{ fontSize: 16, color: colors.ink }}>✕</Text></TouchableOpacity>
        </View>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
          <Text style={[styles.eyebrow, { textAlign: 'center' }]}>{label.toUpperCase()}</Text>
          <ProofCard visit={visit} />
        </ScrollView>
        <View style={styles.modalFoot}><Btn title="Close" variant="secondary" onPress={onClose} /></View>
      </SafeAreaView>
    </Modal>
  );
}

function FormField({ label, multiline, ...rest }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.fieldInput, multiline && { height: 90, textAlignVertical: 'top', paddingTop: 12 }]}
        placeholderTextColor="#a89b7d"
        multiline={multiline}
        {...rest}
      />
    </View>
  );
}

function HelperApplyModal({ visible, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('form'); // form | sending | done | error
  const canSubmit = name.trim() && phone.trim() && city.trim();

  const submit = async () => {
    if (!canSubmit) return;
    setStatus('sending');
    try {
      await submitHelperApplication({ name: name.trim(), phone: phone.trim(), city: city.trim(), note: note.trim() });
      setStatus('done');
    } catch (e) {
      setStatus('error');
    }
  };

  const close = () => {
    setStatus('form'); setName(''); setPhone(''); setCity(''); setNote('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={close}>
      <SafeAreaView style={styles.modalRoot}>
        <View style={styles.modalHead}>
          <TouchableOpacity style={styles.closeBtn} onPress={close}><Text style={{ fontSize: 16, color: colors.ink }}>✕</Text></TouchableOpacity>
        </View>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
          {status === 'form' && (
            <>
              <Text style={styles.eyebrow}>BECOME A HELPER</Text>
              <Text style={styles.heading}>Tell us about you</Text>
              <Text style={styles.formIntro}>This goes to the Acasă team directly — a real conversation next, no commitment yet.</Text>
              <FormField label="Full name" value={name} onChangeText={setName} placeholder="e.g. Ana Popescu" />
              <FormField label="WhatsApp or phone" value={phone} onChangeText={setPhone} placeholder="+373 …" keyboardType="phone-pad" />
              <FormField label="Where in Moldova" value={city} onChangeText={setCity} placeholder="e.g. Chișinău, Botanica" />
              <FormField label="Anything relevant (optional)" value={note} onChangeText={setNote} placeholder="Caregiving, nursing, just reliable and local…" multiline />
            </>
          )}
          {status === 'sending' && (
            <View style={styles.loadingWrap}>
              <ActivityIndicator size="large" color={colors.gold} />
              <Text style={styles.loadingTitle}>Sending…</Text>
            </View>
          )}
          {status === 'done' && (
            <View style={styles.loadingWrap}>
              <View style={styles.badgeCheckStandalone}><Check size={22} color="#fff" /></View>
              <Text style={styles.loadingTitle}>Thank you!</Text>
              <Text style={styles.loadingSub}>Someone will reach out on WhatsApp soon.</Text>
            </View>
          )}
          {status === 'error' && (
            <View style={styles.loadingWrap}>
              <Text style={styles.loadingTitle}>Couldn't send that</Text>
              <Text style={styles.loadingSub}>Check your connection (or that firebaseConfig.js has real keys yet) and try again.</Text>
            </View>
          )}
        </ScrollView>
        <View style={styles.modalFoot}>
          {status === 'form' && <Btn title="Submit application" onPress={submit} disabled={!canSubmit} />}
          {status === 'error' && <Btn title="Try again" onPress={submit} />}
          {status === 'done' && <Btn title="Close" variant="secondary" onPress={close} />}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Fraunces_600SemiBold, Fraunces_700Bold,
    Karla_400Regular, Karla_500Medium, Karla_700Bold, Karla_800ExtraBold,
    IBMPlexMono_500Medium,
  });

  const [screen, setScreen] = useState('home');
  const [visits, setVisits] = useState(SEED_VISITS);
  const [requestOpen, setRequestOpen] = useState(false);
  const [viewingVisit, setViewingVisit] = useState(null);
  const [helperApplyOpen, setHelperApplyOpen] = useState(false);

  const handleComplete = useCallback((visit) => {
    setVisits((prev) => [visit, ...prev]);
    setScreen('timeline');
  }, []);

  if (!fontsLoaded) {
    return (
      <SafeAreaView style={[styles.modalRoot, { alignItems: 'center', justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={colors.gold} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.plaster} />
      <View style={styles.appbar}>
        <Logo size={32} />
        <Text style={styles.appbarTitle}>Acasă</Text>
        <Bell size={22} color={colors.clay} />
      </View>

      {screen === 'home' && (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.screenPad}>
          <Text style={styles.eyebrow}>BUNĂ</Text>
          <Text style={styles.heading}>How's home?</Text>

          <TouchableOpacity style={[styles.card, styles.statusCard]} onPress={() => setViewingVisit(visits[0])} activeOpacity={0.8}>
            <Avatar letter="M" tone="sage" size={48} fontSize={18} />
            <View style={{ flex: 1, marginLeft: 13 }}>
              <Text style={styles.statusName}>Mama · Chișinău</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 }}>
                <Check size={14} color={colors.sage} />
                <Text style={styles.statusText}>Checked in 2 days ago — all good</Text>
              </View>
            </View>
            <ChevronRight size={18} color={colors.muted} />
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 14 }}>
            <View style={styles.statBox}><Text style={styles.statNum}>4</Text><Text style={styles.statLbl}>Visits this month</Text></View>
            <View style={styles.statBox}><Text style={styles.statNum}>Fri</Text><Text style={styles.statLbl}>Next scheduled</Text></View>
          </View>

          <Btn title="Request a check-in" onPress={() => setRequestOpen(true)} />
          <Text style={styles.hint}>Usually matched with a vetted local helper within a few hours</Text>

          <TouchableOpacity onPress={() => setHelperApplyOpen(true)} style={styles.helperLink} activeOpacity={0.7}>
            <Text style={styles.helperLinkText}>Want to help instead? Apply here →</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'timeline' && (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.screenPad}>
          <Text style={styles.eyebrow}>FAMILY VIEW</Text>
          <Text style={styles.heading}>Timeline</Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row' }}>
              <Avatar letter="Y" tone="clay" size={26} fontSize={10} />
              <View style={{ marginLeft: -8 }}><Avatar letter="S" tone="sage" size={26} fontSize={10} /></View>
            </View>
            <Text style={styles.sharedText}>Shared with 2 family members abroad</Text>
          </View>

          <Text style={styles.sectionLbl}>UPCOMING</Text>
          <TimelineRow visit={UPCOMING} upcoming onPress={() => {}} />

          <Text style={styles.sectionLbl}>PAST VISITS</Text>
          {visits.map((v, i) => (
            <TimelineRow key={i} visit={v} onPress={() => setViewingVisit(v)} />
          ))}
        </ScrollView>
      )}

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setScreen('home')} activeOpacity={0.7}>
          <HomeNav size={21} color={screen === 'home' ? colors.ink : colors.muted} />
          <Text style={[styles.navLabel, { color: screen === 'home' ? colors.ink : colors.muted }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setScreen('timeline')} activeOpacity={0.7}>
          <Clock size={21} color={screen === 'timeline' ? colors.ink : colors.muted} />
          <Text style={[styles.navLabel, { color: screen === 'timeline' ? colors.ink : colors.muted }]}>Timeline</Text>
        </TouchableOpacity>
      </View>

      <RequestFlow visible={requestOpen} onClose={() => setRequestOpen(false)} onComplete={handleComplete} />
      <ViewProof visible={!!viewingVisit} visit={viewingVisit} onClose={() => setViewingVisit(null)} />
      <HelperApplyModal visible={helperApplyOpen} onClose={() => setHelperApplyOpen(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.plaster },
  screenPad: { padding: 20, paddingBottom: 40 },
  appbar: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 10 },
  appbarTitle: { flex: 1, fontFamily: fonts.display, fontSize: 18, color: colors.ink },
  eyebrow: { fontFamily: fonts.bodyHeavy, fontSize: 12.5, letterSpacing: 1, color: colors.clay, marginBottom: 6 },
  heading: { fontFamily: fonts.display, fontSize: 25, color: colors.ink, marginBottom: 18 },
  card: { backgroundColor: colors.white, borderRadius: 18, padding: 16, marginBottom: 14 },
  statusCard: { flexDirection: 'row', alignItems: 'center' },
  statusName: { fontFamily: fonts.bodyBold, fontSize: 15.5, color: colors.ink },
  statusText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.sage },
  statBox: { flex: 1, backgroundColor: colors.white, borderRadius: 14, padding: 14 },
  statNum: { fontFamily: fonts.display, fontSize: 21, color: colors.ink },
  statLbl: { fontFamily: fonts.bodyBold, fontSize: 11.5, color: colors.inkSoft, opacity: 0.7, marginTop: 2 },
  btnPrimary: { backgroundColor: colors.ink, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  btnPrimaryText: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.plaster },
  btnSecondary: { backgroundColor: colors.plasterDeep, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  btnSecondaryText: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink },
  btnGhost: { backgroundColor: 'transparent', borderRadius: 14, paddingVertical: 16, alignItems: 'center', borderWidth: 1.5, borderColor: '#d9cdb3' },
  hint: { textAlign: 'center', fontFamily: fonts.bodyBold, fontSize: 12, color: colors.inkSoft, opacity: 0.6, marginTop: 10 },
  sectionLbl: { fontFamily: fonts.bodyHeavy, fontSize: 11.5, letterSpacing: 0.6, color: colors.inkSoft, opacity: 0.55, marginTop: 4, marginBottom: 10 },
  sharedText: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.inkSoft, opacity: 0.7 },
  timelineItem: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.white, borderRadius: 14, padding: 12, marginBottom: 10 },
  timelineItemUpcoming: { borderWidth: 1.5, borderColor: colors.gold, borderStyle: 'dashed', backgroundColor: '#FFFBF2' },
  timelineThumb: { width: 42, height: 42, borderRadius: 10, backgroundColor: colors.plasterDeep, alignItems: 'center', justifyContent: 'center' },
  timelineTitle: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.ink },
  timelineDate: { fontFamily: fonts.bodyBold, fontSize: 11.5, color: colors.inkSoft, opacity: 0.65, marginTop: 2 },
  bottomNav: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.plasterDeep, paddingTop: 9, paddingBottom: 9, backgroundColor: colors.plaster },
  navItem: { flex: 1, alignItems: 'center', gap: 4 },
  navLabel: { fontFamily: fonts.bodyBold, fontSize: 10.5 },
  modalRoot: { flex: 1, backgroundColor: colors.plaster },
  modalHead: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6 },
  closeBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  modalFoot: { padding: 20 },
  taskGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 11 },
  taskOpt: { width: '47%', backgroundColor: colors.white, borderRadius: 16, padding: 15, borderWidth: 2, borderColor: 'transparent' },
  taskOptSelected: { borderColor: colors.gold, backgroundColor: '#FFFBF2' },
  taskIconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.plasterDeep, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  taskLabel: { fontFamily: fonts.bodyBold, fontSize: 13.5, color: colors.ink },
  timingOpt: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 2, borderColor: 'transparent' },
  timingOptSelected: { borderColor: colors.gold, backgroundColor: '#FFFBF2' },
  timingT: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink },
  timingS: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft, opacity: 0.7, marginTop: 2 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#d9cdb3' },
  radioSelected: { borderColor: colors.gold, backgroundColor: colors.gold },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.plasterDeep },
  summaryK: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.inkSoft, opacity: 0.65 },
  summaryV: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink },
  loadingWrap: { alignItems: 'center', justifyContent: 'center', paddingVertical: 80, gap: 18 },
  loadingTitle: { fontFamily: fonts.display, fontSize: 17, color: colors.ink, textAlign: 'center' },
  loadingSub: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft, opacity: 0.7, textAlign: 'center' },
  badgeCheck: { position: 'absolute', bottom: -2, right: -2, width: 26, height: 26, borderRadius: 13, backgroundColor: colors.sage, borderWidth: 3, borderColor: colors.plaster, alignItems: 'center', justifyContent: 'center' },
  helperName: { fontFamily: fonts.display, fontSize: 21, color: colors.ink, marginTop: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginVertical: 8 },
  ratingText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.inkSoft },
  helperBio: { fontFamily: fonts.body, fontSize: 13.5, color: colors.inkSoft, opacity: 0.85, textAlign: 'center', maxWidth: 270, lineHeight: 20 },
  proofPhoto: { aspectRatio: 4 / 3, borderRadius: 16, backgroundColor: colors.sageSoft, alignItems: 'center', justifyContent: 'center', marginBottom: 14, opacity: 0.9 },
  proofMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 5 },
  proofMetaText: { fontFamily: fonts.mono, fontSize: 12.5, color: colors.inkSoft },
  proofNote: { backgroundColor: colors.white, borderRadius: 14, padding: 15, marginTop: 14 },
  proofNoteWho: { fontFamily: fonts.bodyHeavy, fontSize: 11.5, color: colors.ink, letterSpacing: 0.5, marginBottom: 7 },
  proofNoteText: { fontFamily: fonts.body, fontSize: 13.5, color: colors.inkSoft, lineHeight: 20 },
  helperLink: { alignItems: 'center', marginTop: 20, padding: 8 },
  helperLinkText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.ink, textDecorationLine: 'underline' },
  formIntro: { fontFamily: fonts.body, fontSize: 13.5, color: colors.inkSoft, opacity: 0.8, lineHeight: 19, marginBottom: 22 },
  fieldLabel: { fontFamily: fonts.bodyHeavy, fontSize: 11.5, letterSpacing: 0.4, color: colors.inkSoft, opacity: 0.7, marginBottom: 7 },
  fieldInput: { backgroundColor: colors.white, borderRadius: 12, borderWidth: 1.5, borderColor: colors.plasterDeep, paddingHorizontal: 14, paddingVertical: 13, fontFamily: fonts.body, fontSize: 15, color: colors.ink },
  badgeCheckStandalone: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.sage, alignItems: 'center', justifyContent: 'center' },
});
