/**
 * Community food ratings in Firestore.
 * - Everyone can read aggregates
 * - Only signed-in travellers (Firebase Auth + name/mobile session) can write
 */
import {
  doc,
  getDoc,
  setDoc,
  runTransaction,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import {
  signInAnonymously,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { auth, db, firebaseReady } from './firebase-init.js';

const SUMMARY_COL = 'foodRatings';
const VOTES_COL = 'foodRatingVotes';

function simpleHash(text) {
  let hash = 2166136261;
  const input = String(text || '');
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function placeKey(cityKey, foodId) {
  const city = String(cityKey || 'unknown').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const food = String(foodId || 'place').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `${city}__${food}`.replace(/^-+|-+$/g, '');
}

function voteDocId(key, mobile) {
  return `${key}__${simpleHash(mobile)}`;
}

export async function ensureTravellerAuth() {
  if (!firebaseReady || !auth) {
    throw new Error('Firebase is not configured.');
  }
  if (auth.currentUser) return auth.currentUser;
  const cred = await signInAnonymously(auth);
  return cred.user;
}

export async function clearTravellerAuth() {
  if (!firebaseReady || !auth) return;
  if (auth.currentUser) await signOut(auth);
}

export function emptySummary() {
  return { goodCount: 0, badCount: 0, totalCount: 0, myRating: '', placeName: '', cityKey: '' };
}

export async function loadRatingSummary(key, mobile = '') {
  const summary = emptySummary();
  if (!firebaseReady || !db || !key) return summary;

  try {
    const snap = await getDoc(doc(db, SUMMARY_COL, key));
    if (snap.exists()) {
      const data = snap.data() || {};
      summary.goodCount = Number(data.goodCount) || 0;
      summary.badCount = Number(data.badCount) || 0;
      summary.totalCount = Number(data.totalCount) || (summary.goodCount + summary.badCount);
      summary.placeName = data.placeName || '';
      summary.cityKey = data.cityKey || '';
    }
  } catch (error) {
    console.warn('Could not load food rating summary', error);
  }

  if (mobile) {
    try {
      const voteSnap = await getDoc(doc(db, VOTES_COL, voteDocId(key, mobile)));
      if (voteSnap.exists()) {
        const value = voteSnap.data()?.value;
        if (value === 'good' || value === 'bad') summary.myRating = value;
      }
    } catch (error) {
      console.warn('Could not load personal food rating', error);
    }
  }

  return summary;
}

export async function submitFoodRating({
  key,
  cityKey,
  placeName,
  value,
  profile
}) {
  if (value !== 'good' && value !== 'bad') {
    throw new Error('Choose Good or Bad.');
  }
  if (!profile?.mobile || !/^[6-9][0-9]{9}$/.test(profile.mobile)) {
    throw new Error('Log in with your name and mobile to rate.');
  }
  if (!firebaseReady || !db || !auth) {
    throw new Error('Firebase is not configured.');
  }

  const user = await ensureTravellerAuth();
  const summaryRef = doc(db, SUMMARY_COL, key);
  const voteRef = doc(db, VOTES_COL, voteDocId(key, profile.mobile));

  const result = await runTransaction(db, async (tx) => {
    const [summarySnap, voteSnap] = await Promise.all([tx.get(summaryRef), tx.get(voteRef)]);
    let goodCount = summarySnap.exists() ? Number(summarySnap.data().goodCount) || 0 : 0;
    let badCount = summarySnap.exists() ? Number(summarySnap.data().badCount) || 0 : 0;
    const previous = voteSnap.exists() ? voteSnap.data()?.value : '';

    if (previous === 'good') goodCount = Math.max(0, goodCount - 1);
    if (previous === 'bad') badCount = Math.max(0, badCount - 1);
    if (value === 'good') goodCount += 1;
    if (value === 'bad') badCount += 1;

    const totalCount = goodCount + badCount;
    tx.set(summaryRef, {
      cityKey: cityKey || '',
      placeName: placeName || '',
      placeKey: key,
      goodCount,
      badCount,
      totalCount,
      updatedAt: serverTimestamp()
    }, { merge: true });

    tx.set(voteRef, {
      placeKey: key,
      cityKey: cityKey || '',
      placeName: placeName || '',
      value,
      uid: user.uid,
      mobileHash: simpleHash(profile.mobile),
      name: String(profile.name || '').trim().slice(0, 80),
      updatedAt: serverTimestamp()
    }, { merge: true });

    return { goodCount, badCount, totalCount, myRating: value };
  });

  return result;
}

function communityLabel(summary) {
  const total = summary.totalCount || (summary.goodCount + summary.badCount);
  if (!total) return 'No community ratings yet';
  return `Community: ${summary.goodCount} Good · ${summary.badCount} Bad (${total})`;
}

function setMeterFromSummary(widget, summary) {
  const total = summary.totalCount || (summary.goodCount + summary.badCount);
  const marker = widget.querySelector('.food-meter-marker');
  if (!marker) return;
  if (summary.myRating === 'good') {
    widget.dataset.rating = 'good';
  } else if (summary.myRating === 'bad') {
    widget.dataset.rating = 'bad';
  } else if (total > 0) {
    const ratio = summary.goodCount / total;
    widget.dataset.rating = ratio >= 0.5 ? 'good' : 'bad';
    marker.style.left = `${Math.round(ratio * 94) + 3}%`;
    return;
  } else {
    widget.dataset.rating = '';
  }
  marker.style.left = '';
}

function renderWidget(widget, {
  summary,
  canRate,
  busy = false,
  message = ''
}) {
  const status = widget.querySelector('.food-rating-status');
  const community = widget.querySelector('.food-rating-community');
  const buttons = widget.querySelectorAll('.food-rating-button');

  buttons.forEach((button) => {
    const selected = button.dataset.value === summary.myRating;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.disabled = !canRate || busy;
  });
  widget.classList.toggle('is-locked', !canRate);
  widget.classList.toggle('is-busy', busy);

  if (community) community.textContent = communityLabel(summary);
  setMeterFromSummary(widget, summary);

  if (status) {
    if (message) status.textContent = message;
    else if (!canRate) status.textContent = 'Log in with your name and mobile to rate';
    else if (summary.myRating) status.textContent = 'Your rating is saved for everyone';
    else status.textContent = 'Choose Good or Bad';
  }
}

export function installFoodRatingWidgets(getProfile) {
  const cards = document.querySelectorAll(
    '[id$="-food-cards"] .temple-card, #food-cards .temple-card, #ck-food-cards .temple-card, #banaras-food-cards .temple-card'
  );

  cards.forEach((card) => {
    if (card.querySelector('.food-rating')) return;
    const list = card.closest('[id$="-food-cards"], #food-cards, #ck-food-cards, #banaras-food-cards');
    const nameEl = card.querySelector('.card-name2');
    if (!list || !nameEl) return;

    const cityKey = list.id === 'ck-food-cards' ? 'chakrata'
      : list.id === 'banaras-food-cards' ? 'banaras'
      : list.id === 'food-cards' ? 'mussoorie'
      : list.id.replace(/-food-cards$/, '');
    const placeName = nameEl.textContent.trim();
    const foodId = placeName.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'place';
    const key = placeKey(cityKey, foodId);

    const widget = document.createElement('div');
    widget.className = 'food-rating';
    widget.dataset.placeKey = key;
    widget.setAttribute('role', 'group');
    widget.setAttribute('aria-label', `Rate ${placeName}`);
    widget.innerHTML = `
      <div class="food-rating-title">How was this food?</div>
      <div class="food-rating-community" aria-live="polite">Loading ratings…</div>
      <div class="food-meter" aria-hidden="true">
        <span class="food-meter-segment"></span><span class="food-meter-segment"></span>
        <span class="food-meter-segment"></span><span class="food-meter-segment"></span>
        <span class="food-meter-segment"></span><span class="food-meter-marker"></span>
      </div>
      <div class="food-meter-labels" aria-hidden="true"><span>LOW</span><span>HIGH</span></div>
      <div class="food-rating-options">
        <button class="food-rating-button" type="button" data-value="bad" aria-pressed="false">Bad</button>
        <button class="food-rating-button" type="button" data-value="good" aria-pressed="false">Good</button>
      </div>
      <div class="food-rating-status" aria-live="polite"></div>
    `;
    card.appendChild(widget);

    let summary = emptySummary();

    const refresh = async (message = '') => {
      const profile = typeof getProfile === 'function' ? getProfile() : null;
      const canRate = !!(profile && profile.mobile);
      summary = await loadRatingSummary(key, profile?.mobile || '');
      renderWidget(widget, { summary, canRate, message });
    };

    widget.querySelectorAll('.food-rating-button').forEach((button) => {
      button.addEventListener('click', async () => {
        const profile = typeof getProfile === 'function' ? getProfile() : null;
        if (!profile?.mobile) {
          renderWidget(widget, {
            summary,
            canRate: false,
            message: 'Log in with your name and mobile to rate'
          });
          return;
        }

        const value = button.dataset.value;
        renderWidget(widget, { summary, canRate: true, busy: true, message: 'Saving…' });
        try {
          summary = {
            ...summary,
            ...(await submitFoodRating({
              key,
              cityKey,
              placeName,
              value,
              profile
            }))
          };
          renderWidget(widget, {
            summary,
            canRate: true,
            message: 'Your rating is saved for everyone'
          });
        } catch (error) {
          console.error(error);
          const msg = /operation-not-allowed/i.test(String(error?.code || error?.message || ''))
            ? 'Enable Anonymous Auth in Firebase Console (Authentication → Sign-in method).'
            : (error.message || 'Could not save rating. Try again.');
          renderWidget(widget, { summary, canRate: true, message: msg });
        }
      });
    });

    refresh();
  });
}

// Bridge for classic app.js
window.SafarFoodRatings = {
  ensureTravellerAuth,
  clearTravellerAuth,
  installFoodRatingWidgets,
  loadRatingSummary,
  submitFoodRating,
  placeKey,
  onAuthStateChanged: (cb) => {
    if (!firebaseReady || !auth) return () => {};
    return onAuthStateChanged(auth, cb);
  }
};
