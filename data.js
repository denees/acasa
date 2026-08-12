import { db } from './firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Every real helper starts as "pending" — nobody becomes "verified" by submitting
// a form. That only happens when you personally change it in the Firebase Console
// after actually vetting them in real life. Console → Firestore Database →
// helperApplications → open their document → set status to "verified".
export async function submitHelperApplication({ name, phone, city, note }) {
  return addDoc(collection(db, 'helperApplications'), {
    name,
    phone,
    city,
    note: note || '',
    status: 'pending',
    createdAt: serverTimestamp(),
  });
}

// Real check-in requests land here so nothing gets lost in one phone's local state.
export async function submitVisitRequest({ task, timing }) {
  return addDoc(collection(db, 'visitRequests'), {
    task,
    timing,
    status: 'requested',
    createdAt: serverTimestamp(),
  });
}
