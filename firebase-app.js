import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, doc, setDoc, getDoc, collection, query, orderBy, limit, getDocs, updateDoc, increment } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyABI9P0IZ_a27AMlFMm0nxAHjyvbVaPpsM",
  authDomain: "igcse-review.firebaseapp.com",
  projectId: "igcse-review",
  storageBucket: "igcse-review.firebasestorage.app",
  messagingSenderId: "278015760921",
  appId: "1:278015760921:web:21a2b11e52506240b9a888"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'igcse_salt_2024');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

window.Auth = {
  currentUser: null,

  switchTab(tab) {
    document.querySelectorAll('.auth-tab').forEach((t, i) => {
      t.classList.toggle('active', (i === 0) === (tab === 'login'));
    });
    document.getElementById('auth-login').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('auth-register').style.display = tab === 'register' ? 'block' : 'none';
    document.getElementById('auth-error').textContent = '';
  },

  showError(msg) {
    document.getElementById('auth-error').textContent = msg;
    document.getElementById('auth-loading').style.display = 'none';
  },

  showLoading(show) {
    document.getElementById('auth-loading').style.display = show ? 'block' : 'none';
    document.getElementById('auth-error').textContent = '';
  },

  async register() {
    const username = document.getElementById('reg-username').value.trim();
    const password = document.getElementById('reg-password').value;
    const password2 = document.getElementById('reg-password2').value;

    if (username.length < 2) return this.showError('用户名至少2个字符');
    if (!/^[a-zA-Z0-9\u4e00-\u9fa5_]+$/.test(username)) return this.showError('用户名只能包含字母、数字、中文、下划线');
    if (password.length < 6) return this.showError('密码至少6位');
    if (password !== password2) return this.showError('两次密码不一致');

    this.showLoading(true);
    try {
      const userRef = doc(db, 'users', username);
      const snap = await getDoc(userRef);
      if (snap.exists()) return this.showError('用户名已被占用');

      const hashed = await hashPassword(password);
      await setDoc(userRef, {
        username, password: hashed, createdAt: Date.now(),
        totalScore: 0, totalQuestions: 0, subjectScores: {}
      });
      this.showLoading(false);
      this.currentUser = { username };
      localStorage.setItem('igcse_user', username);
      this.onLoginSuccess();
    } catch(e) {
      console.error(e);
      this.showError('注册失败：' + e.message);
    }
  },

  async login() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    if (!username) return this.showError('请输入用户名');
    if (!password) return this.showError('请输入密码');

    this.showLoading(true);
    try {
      const userRef = doc(db, 'users', username);
      const snap = await getDoc(userRef);
      if (!snap.exists()) return this.showError('用户名不存在');

      const hashed = await hashPassword(password);
      if (snap.data().password !== hashed) return this.showError('密码错误');

      this.showLoading(false);
      this.currentUser = { username, ...snap.data() };
      localStorage.setItem('igcse_user', username);
      this.onLoginSuccess();
    } catch(e) {
      console.error(e);
      this.showError('登录失败：' + e.message);
    }
  },

  async tryAutoLogin() {
    const saved = localStorage.getItem('igcse_user');
    if (!saved) return false;
    try {
      const snap = await getDoc(doc(db, 'users', saved));
      if (!snap.exists()) { localStorage.removeItem('igcse_user'); return false; }
      this.currentUser = { username: saved, ...snap.data() };
      return true;
    } catch(e) { return false; }
  },

  onLoginSuccess() {
    window.Progress.load();
    window.App.renderHome();
    window.App.showView('home');
  },

  logout() {
    if (!confirm('确定要退出登录吗？')) return;
    this.currentUser = null;
    localStorage.removeItem('igcse_user');
    window.App.showView('auth');
  }
};

window.FireDB = {
  async saveScore(username, subjectId, topicId, pct, correct, total) {
    try {
      const userRef = doc(db, 'users', username);
      const snap = await getDoc(userRef);
      const updates = {
        totalQuestions: increment(total),
        [`subjectScores.${subjectId}.attempts`]: increment(1),
      };
      if (snap.exists()) {
        const data = snap.data();
        const subj = data.subjectScores?.[subjectId] || {};
        const newBest = Math.max(subj.bestPct || 0, pct);
        updates[`subjectScores.${subjectId}.bestPct`] = newBest;
        const allSubjects = { ...data.subjectScores, [subjectId]: { ...subj, bestPct: newBest } };
        const vals = Object.values(allSubjects).map(s => s.bestPct || 0).filter(v => v > 0);
        updates.totalScore = vals.length > 0 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
      }
      await updateDoc(userRef, updates);
    } catch(e) { console.warn('Score save failed:', e); }
  },

  async getLeaderboard(type = 'total', limitCount = 20) {
    try {
      const usersRef = collection(db, 'users');
      const field = type === 'total' ? 'totalScore' : `subjectScores.${type}.bestPct`;
      const q = query(usersRef, orderBy(field, 'desc'), limit(limitCount));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ username: d.id, ...d.data() }));
    } catch(e) {
      console.warn('Leaderboard fetch failed:', e);
      return [];
    }
  }
};

// 自动登录检查
document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('auth-loading').style.display = 'block';
  document.getElementById('auth-loading').textContent = '正在连接...';
  const autoLogged = await window.Auth.tryAutoLogin();
  if (autoLogged) {
    window.Auth.onLoginSuccess();
  } else {
    document.getElementById('auth-loading').style.display = 'none';
  }
});
