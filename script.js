/* ClaimPro - Claim Processing System (Frontend-Only with localStorage) */

const STORAGE_KEYS = {
  CLAIMS: 'claimpro_claims_v1',
  DOCS: 'claimpro_docs_v1',
  REVIEWS: 'claimpro_reviews_v1',
  SETTLEMENTS: 'claimpro_settlements_v1',
  NOTIFS: 'claimpro_notifs_v1',
  USER: 'claimpro_user_v1',
  THEME: 'claimpro_theme_v1'
};

const STATUS_LABELS = {
  'filed': 'Filed',
  'under-review': 'Under Review',
  'pending': 'Pending',
  'approved': 'Approved',
  'rejected': 'Rejected',
  'settled': 'Settled'
};

const DEFAULT_CLAIMS = [
  {
    id: 1,
    claim_number: 'CLM-2026-001',
    policy_number: 'POL-2026-101',
    claimant_name: 'John Smith',
    email: 'john.smith@example.com',
    incident_date: '2026-06-15',
    claim_type: 'Health',
    amount: 25000,
    description: 'Emergency hospitalization and surgical procedure.',
    status: 'under-review',
    filed_date: '2026-06-20',
    history: [
      { date: '2026-06-20', text: 'Claim filed by John Smith' },
      { date: '2026-06-21', text: 'Assigned to Claims Adjuster for review' }
    ],
    notes: ['Hospital discharge summary attached.']
  },
  {
    id: 2,
    claim_number: 'CLM-2026-002',
    policy_number: 'POL-2026-102',
    claimant_name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    incident_date: '2026-06-10',
    claim_type: 'Auto',
    amount: 15000,
    description: 'Rear-end collision at downtown intersection.',
    status: 'filed',
    filed_date: '2026-06-22',
    history: [{ date: '2026-06-22', text: 'Claim filed by Sarah Johnson' }],
    notes: []
  },
  {
    id: 3,
    claim_number: 'CLM-2026-003',
    policy_number: 'POL-2026-103',
    claimant_name: 'Michael Chen',
    email: 'm.chen@example.com',
    incident_date: '2026-06-02',
    claim_type: 'Property',
    amount: 42000,
    description: 'Storm roof damage and water intrusion in living room.',
    status: 'approved',
    filed_date: '2026-06-05',
    history: [
      { date: '2026-06-05', text: 'Claim filed by Michael Chen' },
      { date: '2026-06-08', text: 'Approved by Senior Reviewer' }
    ],
    notes: ['Contractor estimate verified.']
  },
  {
    id: 4,
    claim_number: 'CLM-2026-004',
    policy_number: 'POL-2026-104',
    claimant_name: 'Priya Nair',
    email: 'priya.nair@example.com',
    incident_date: '2026-05-20',
    claim_type: 'Health',
    amount: 18500,
    description: 'Outpatient diagnostic imaging and specialist care.',
    status: 'settled',
    filed_date: '2026-05-22',
    history: [
      { date: '2026-05-22', text: 'Claim filed by Priya Nair' },
      { date: '2026-05-25', text: 'Approved for full coverage' },
      { date: '2026-05-28', text: 'Settlement of $18,500 paid' }
    ],
    notes: ['EFT payment completed.']
  },
  {
    id: 5,
    claim_number: 'CLM-2026-005',
    policy_number: 'POL-2026-105',
    claimant_name: 'David Wilson',
    email: 'd.wilson@example.com',
    incident_date: '2026-06-12',
    claim_type: 'Auto',
    amount: 8200,
    description: 'Windshield and bumper replacement.',
    status: 'pending',
    filed_date: '2026-06-14',
    history: [
      { date: '2026-06-14', text: 'Claim filed by David Wilson' },
      { date: '2026-06-16', text: 'Marked Pending: awaiting police report' }
    ],
    notes: ['Requested police report from claimant.']
  },
  {
    id: 6,
    claim_number: 'CLM-2026-006',
    policy_number: 'POL-2026-106',
    claimant_name: 'Elena Rostova',
    email: 'elena.r@example.com',
    incident_date: '2026-06-01',
    claim_type: 'Life',
    amount: 50000,
    description: 'Policy rider claim submission.',
    status: 'rejected',
    filed_date: '2026-06-03',
    history: [
      { date: '2026-06-03', text: 'Claim filed by Elena Rostova' },
      { date: '2026-06-07', text: 'Rejected: incident outside policy coverage period' }
    ],
    notes: ['Coverage exclusion clause 4.2 applies.']
  }
];

const DEFAULT_DOCS = [
  { id: 1, claim_id: 1, document_name: 'Hospital_Discharge_Summary.pdf', file_type: 'Medical Report', upload_date: '2026-06-20', description: 'Official discharge and billing summary' },
  { id: 2, claim_id: 2, document_name: 'Accident_Photos.zip', file_type: 'Photo Evidence', upload_date: '2026-06-22', description: 'Scene and vehicle damage photos' },
  { id: 3, claim_id: 3, document_name: 'Roof_Repair_Estimate.pdf', file_type: 'Repair Estimate', upload_date: '2026-06-05', description: 'Licensed contractor quote' },
  { id: 4, claim_id: 4, document_name: 'Diagnostic_Invoice.pdf', file_type: 'Invoice / Receipt', upload_date: '2026-05-22', description: 'Paid clinic invoice' }
];

const DEFAULT_SETTLEMENTS = [
  { id: 1, claim_id: 4, settlement_amount: 18500, payment_date: '2026-05-28', payment_status: 'Paid', notes: 'EFT Reference #EFT-88412' }
];

const DEFAULT_NOTIFS = [
  'New claim CLM-2026-002 filed by Sarah Johnson.',
  'Claim CLM-2026-003 approved and ready for settlement.',
  'Claim CLM-2026-005 is awaiting police report.'
];

// State
let claims = loadData(STORAGE_KEYS.CLAIMS, DEFAULT_CLAIMS);
let documents = loadData(STORAGE_KEYS.DOCS, DEFAULT_DOCS);
let reviews = loadData(STORAGE_KEYS.REVIEWS, []);
let settlements = loadData(STORAGE_KEYS.SETTLEMENTS, DEFAULT_SETTLEMENTS);
let notifications = loadData(STORAGE_KEYS.NOTIFS, DEFAULT_NOTIFS);
let currentUser = loadData(STORAGE_KEYS.USER, null);

let statusChartInstance = null;
let typeChartInstance = null;

function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveAll() {
  localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
  localStorage.setItem(STORAGE_KEYS.DOCS, JSON.stringify(documents));
  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  localStorage.setItem(STORAGE_KEYS.SETTLEMENTS, JSON.stringify(settlements));
  localStorage.setItem(STORAGE_KEYS.NOTIFS, JSON.stringify(notifications));
}

function formatCurrency(val) {
  return '$' + Number(val || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function todayISO() {
  return new Date().toISOString().split('T')[0];
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function addNotification(msg) {
  notifications.unshift(msg);
  if (notifications.length > 12) notifications.pop();
  saveAll();
  renderNotifications();
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initAuth();
  initNavigation();
  initWizard();
  initFilters();
  initModals();
  initReports();
  renderAll();
});

// Theme
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME);
  if (saved === 'dark') document.body.classList.add('dark-mode');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem(STORAGE_KEYS.THEME, document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    renderCharts();
  });
}

// Auth
function initAuth() {
  const overlay = document.getElementById('auth-overlay');
  if (!currentUser) {
    overlay.classList.remove('hidden');
  } else {
    updateUserUI();
  }

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const isLogin = tab.dataset.authTab === 'login';
      document.getElementById('login-form').classList.toggle('hidden', !isLogin);
      document.getElementById('register-form').classList.toggle('hidden', isLogin);
    });
  });

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const name = email.split('@')[0].replace(/[._]/g, ' ');
    currentUser = { name: name || 'Claims Adjuster', email, role: 'Claims Adjuster' };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    overlay.classList.add('hidden');
    updateUserUI();
    showToast(`Welcome back, ${currentUser.name}!`);
  });

  document.getElementById('demo-login-btn').addEventListener('click', () => {
    currentUser = { name: 'Alex Morgan', email: 'alex.morgan@claimpro.com', role: 'Senior Claims Adjuster' };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    overlay.classList.add('hidden');
    updateUserUI();
    showToast('Signed in as Demo Adjuster');
  });

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    currentUser = {
      name: document.getElementById('reg-name').value.trim(),
      email: document.getElementById('reg-email').value.trim(),
      role: document.getElementById('reg-role').value
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    overlay.classList.add('hidden');
    updateUserUI();
    showToast('Account created and signed in!');
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    currentUser = null;
    overlay.classList.remove('hidden');
  });
}

function updateUserUI() {
  if (!currentUser) return;
  document.getElementById('sidebar-user-name').textContent = currentUser.name;
  document.getElementById('sidebar-user-role').textContent = currentUser.role;
  const initials = currentUser.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('sidebar-avatar').textContent = initials || 'CP';
}

// Navigation
function initNavigation() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');

  const closeSidebar = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  };

  document.getElementById('hamburger-btn').addEventListener('click', () => {
    sidebar.classList.add('open');
    backdrop.classList.add('open');
  });
  document.getElementById('sidebar-close').addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.section);
      closeSidebar();
    });
  });

  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.goto));
  });

  document.getElementById('quick-file-btn').addEventListener('click', () => navigateTo('file-claim'));

  document.getElementById('global-search').addEventListener('input', (e) => {
    const q = e.target.value.trim();
    if (q) {
      navigateTo('claims');
      document.getElementById('filter-search').value = q;
      renderClaimsTable();
    }
  });

  // Notifications dropdown
  const notifBtn = document.getElementById('notif-btn');
  const notifDropdown = document.getElementById('notif-dropdown');
  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('hidden');
  });
  document.addEventListener('click', () => notifDropdown.classList.add('hidden'));
  document.getElementById('clear-notifs').addEventListener('click', () => {
    notifications = [];
    saveAll();
    renderNotifications();
  });
}

function navigateTo(sectionId) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === sectionId);
  });

  const titles = {
    'dashboard': 'Dashboard',
    'file-claim': 'File a Claim',
    'claims': 'Claim List',
    'review': 'Review & Approval',
    'settlement': 'Settlement Processing',
    'documents': 'Document Management',
    'reports': 'Reports & Analytics'
  };
  document.getElementById('page-title').textContent = titles[sectionId] || 'ClaimPro';
  renderAll();
}

// Multi-step Claim Filing Wizard
function initWizard() {
  let step = 1;
  const setStep = (next) => {
    step = next;
    document.querySelectorAll('.wizard-step').forEach(el => {
      el.classList.toggle('active', Number(el.dataset.wizardStep) === step);
    });
    document.querySelectorAll('.stepper .step').forEach(el => {
      const s = Number(el.dataset.step);
      el.classList.toggle('active', s === step);
      el.classList.toggle('completed', s < step);
    });
    if (step === 3) populateWizardSummary();
  };

  document.getElementById('wizard-next-1').addEventListener('click', () => {
    const policy = document.getElementById('fc-policy').value.trim();
    const claimant = document.getElementById('fc-claimant').value.trim();
    const email = document.getElementById('fc-email').value.trim();
    if (!policy || !claimant || !email) {
      showToast('Please fill in Policy Number, Claimant Name, and Email.');
      return;
    }
    setStep(2);
  });

  document.getElementById('wizard-prev-2').addEventListener('click', () => setStep(1));
  document.getElementById('wizard-next-2').addEventListener('click', () => {
    const type = document.getElementById('fc-type').value;
    const date = document.getElementById('fc-incident-date').value;
    const amount = document.getElementById('fc-amount').value;
    const desc = document.getElementById('fc-description').value.trim();
    if (!type || !date || !amount || !desc) {
      showToast('Please complete all required incident fields.');
      return;
    }
    setStep(3);
  });

  document.getElementById('wizard-prev-3').addEventListener('click', () => setStep(2));

  document.getElementById('claim-wizard-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const newId = claims.length ? Math.max(...claims.map(c => c.id)) + 1 : 1;
    const claimNum = `CLM-2026-${String(newId).padStart(3, '0')}`;
    const today = todayISO();

    const newClaim = {
      id: newId,
      claim_number: claimNum,
      policy_number: document.getElementById('fc-policy').value.trim(),
      claimant_name: document.getElementById('fc-claimant').value.trim(),
      email: document.getElementById('fc-email').value.trim(),
      incident_date: document.getElementById('fc-incident-date').value,
      claim_type: document.getElementById('fc-type').value,
      amount: Number(document.getElementById('fc-amount').value),
      description: document.getElementById('fc-description').value.trim(),
      status: 'filed',
      filed_date: today,
      history: [{ date: today, text: `Claim filed by ${document.getElementById('fc-claimant').value.trim()}` }],
      notes: []
    };

    claims.unshift(newClaim);

    const docName = document.getElementById('fc-doc-name').value.trim();
    const fileInput = document.getElementById('fc-file-input');
    const finalDocName = docName || (fileInput.files[0] ? fileInput.files[0].name : '');
    if (finalDocName) {
      documents.unshift({
        id: documents.length ? Math.max(...documents.map(d => d.id)) + 1 : 1,
        claim_id: newId,
        document_name: finalDocName,
        file_type: document.getElementById('fc-doc-type').value,
        upload_date: today,
        description: `Uploaded during filing of ${claimNum}`
      });
    }

    saveAll();
    addNotification(`New claim ${claimNum} filed by ${newClaim.claimant_name}.`);
    showToast(`Claim ${claimNum} submitted successfully!`);
    e.target.reset();
    setStep(1);
    navigateTo('claims');
  });
}

function populateWizardSummary() {
  const summary = document.getElementById('wizard-summary');
  summary.innerHTML = `
    <div><strong>Policy #:</strong> ${document.getElementById('fc-policy').value}</div>
    <div><strong>Claimant:</strong> ${document.getElementById('fc-claimant').value}</div>
    <div><strong>Type:</strong> ${document.getElementById('fc-type').value}</div>
    <div><strong>Amount:</strong> ${formatCurrency(document.getElementById('fc-amount').value)}</div>
    <div><strong>Incident Date:</strong> ${document.getElementById('fc-incident-date').value}</div>
  `;
}

// Filters
function initFilters() {
  ['filter-search', 'filter-status', 'filter-type', 'filter-date'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderClaimsTable);
  });
  document.getElementById('reset-filters').addEventListener('click', () => {
    document.getElementById('filter-search').value = '';
    document.getElementById('filter-status').value = 'all';
    document.getElementById('filter-type').value = 'all';
    document.getElementById('filter-date').value = '';
    renderClaimsTable();
  });
}

// Modals
function initModals() {
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeModal).classList.add('hidden');
    });
  });

  // Review Form
  document.getElementById('review-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const claimId = Number(document.getElementById('review-claim-id').value);
    const decision = document.getElementById('review-decision').value;
    const comments = document.getElementById('review-comments').value.trim();
    const claim = claims.find(c => c.id === claimId);
    if (!claim) return;

    claim.status = decision;
    claim.history.push({ date: todayISO(), text: `Status changed to ${STATUS_LABELS[decision]}: ${comments}` });
    claim.notes.push(`[Review] ${comments}`);
    reviews.unshift({
      id: reviews.length + 1,
      claim_id: claimId,
      reviewer: currentUser ? currentUser.name : 'Adjuster',
      comments,
      status: decision,
      date: todayISO()
    });

    saveAll();
    addNotification(`Claim ${claim.claim_number} marked as ${STATUS_LABELS[decision]}.`);
    showToast(`Claim ${claim.claim_number} ${STATUS_LABELS[decision]}!`);
    document.getElementById('review-modal').classList.add('hidden');
    e.target.reset();
    renderAll();
  });

  // Settlement Form
  document.getElementById('settlement-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const claimId = Number(document.getElementById('settle-claim-id').value);
    const amount = Number(document.getElementById('settle-amount').value);
    const date = document.getElementById('settle-date').value;
    const status = document.getElementById('settle-status').value;
    const notes = document.getElementById('settle-notes').value.trim();

    const claim = claims.find(c => c.id === claimId);
    if (!claim) return;

    const existing = settlements.find(s => s.claim_id === claimId);
    if (existing) {
      existing.settlement_amount = amount;
      existing.payment_date = date;
      existing.payment_status = status;
      existing.notes = notes;
    } else {
      settlements.unshift({
        id: settlements.length + 1,
        claim_id: claimId,
        settlement_amount: amount,
        payment_date: date,
        payment_status: status,
        notes
      });
    }

    if (status === 'Paid') {
      claim.status = 'settled';
      claim.history.push({ date, text: `Settlement of ${formatCurrency(amount)} paid.` });
    }

    saveAll();
    addNotification(`Settlement for ${claim.claim_number} (${formatCurrency(amount)}) updated to ${status}.`);
    showToast(`Settlement saved for ${claim.claim_number}`);
    document.getElementById('settlement-modal').classList.add('hidden');
    renderAll();
  });

  // Upload Document Modal
  document.getElementById('open-upload-doc-btn').addEventListener('click', () => {
    const select = document.getElementById('doc-claim-select');
    select.innerHTML = claims.map(c => `<option value="${c.id}">${c.claim_number} - ${c.claimant_name}</option>`).join('');
    document.getElementById('upload-doc-modal').classList.remove('hidden');
  });

  document.getElementById('upload-doc-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const claimId = Number(document.getElementById('doc-claim-select').value);
    const docName = document.getElementById('doc-name').value.trim();
    const category = document.getElementById('doc-category').value;
    const desc = document.getElementById('doc-desc').value.trim();

    documents.unshift({
      id: documents.length ? Math.max(...documents.map(d => d.id)) + 1 : 1,
      claim_id: claimId,
      document_name: docName,
      file_type: category,
      upload_date: todayISO(),
      description: desc || 'Uploaded via Document Management'
    });

    saveAll();
    showToast(`Document "${docName}" uploaded.`);
    document.getElementById('upload-doc-modal').classList.add('hidden');
    e.target.reset();
    renderAll();
  });
}

// Reports
function initReports() {
  document.getElementById('print-report-btn').addEventListener('click', () => window.print());
  document.getElementById('export-csv-btn').addEventListener('click', exportCSV);
}

function exportCSV() {
  const headers = ['Claim Number', 'Policy Number', 'Claimant', 'Type', 'Status', 'Claimed Amount', 'Settled Amount', 'Filed Date'];
  const rows = claims.map(c => {
    const s = settlements.find(st => st.claim_id === c.id);
    return [
      c.claim_number,
      c.policy_number,
      `"${c.claimant_name}"`,
      c.claim_type,
      STATUS_LABELS[c.status],
      c.amount,
      s ? s.settlement_amount : 0,
      c.filed_date
    ].join(',');
  });

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `claimpro_report_${todayISO()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSV report exported!');
}

// Render Functions
function renderAll() {
  renderDashboardKPIs();
  renderCharts();
  renderRecentClaims();
  renderClaimsTable();
  renderReviewQueue();
  renderSettlementsTable();
  renderDocumentsTable();
  renderReports();
  renderNotifications();
}

function renderNotifications() {
  const list = document.getElementById('notif-list');
  const count = document.getElementById('notif-count');
  count.textContent = notifications.length;
  count.style.display = notifications.length ? 'flex' : 'none';
  list.innerHTML = notifications.length
    ? notifications.map(n => `<li>${n}</li>`).join('')
    : '<li>No new notifications.</li>';
}

function renderDashboardKPIs() {
  const total = claims.length;
  const pending = claims.filter(c => ['filed', 'under-review', 'pending'].includes(c.status)).length;
  const decided = claims.filter(c => ['approved', 'settled', 'rejected'].includes(c.status));
  const approvedCount = claims.filter(c => ['approved', 'settled'].includes(c.status)).length;
  const approvalRate = decided.length ? Math.round((approvedCount / decided.length) * 100) : 0;
  const totalSettled = settlements
    .filter(s => s.payment_status === 'Paid')
    .reduce((sum, s) => sum + Number(s.settlement_amount), 0);

  document.getElementById('kpi-total').textContent = total;
  document.getElementById('kpi-pending').textContent = pending;
  document.getElementById('kpi-approval').textContent = `${approvalRate}%`;
  document.getElementById('kpi-settled').textContent = formatCurrency(totalSettled);
  document.getElementById('nav-review-badge').textContent = pending;
}

function renderCharts() {
  if (typeof Chart === 'undefined') return;
  const isDark = document.body.classList.contains('dark-mode');
  const textColor = isDark ? '#E2E8F0' : '#334155';

  const statusCounts = Object.keys(STATUS_LABELS).map(st => claims.filter(c => c.status === st).length);
  const statusCtx = document.getElementById('statusChart').getContext('2d');
  if (statusChartInstance) statusChartInstance.destroy();
  statusChartInstance = new Chart(statusCtx, {
    type: 'doughnut',
    data: {
      labels: Object.values(STATUS_LABELS),
      datasets: [{
        data: statusCounts,
        backgroundColor: ['#7C3AED', '#3B82F6', '#F59E0B', '#10B981', '#EF4444', '#16A34A']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
    }
  });

  const types = ['Health', 'Auto', 'Property', 'Life'];
  const typeTotals = types.map(t => claims.filter(c => c.claim_type === t).reduce((s, c) => s + Number(c.amount), 0));
  const typeCtx = document.getElementById('typeChart').getContext('2d');
  if (typeChartInstance) typeChartInstance.destroy();
  typeChartInstance = new Chart(typeCtx, {
    type: 'bar',
    data: {
      labels: types,
      datasets: [{
        label: 'Claimed Amount ($)',
        data: typeTotals,
        backgroundColor: '#7C3AED',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: textColor } },
        y: { ticks: { color: textColor } }
      }
    }
  });
}

function renderRecentClaims() {
  const tbody = document.getElementById('recent-claims-body');
  tbody.innerHTML = claims.slice(0, 5).map(c => `
    <tr>
      <td><strong>${c.claim_number}</strong></td>
      <td>${c.claimant_name}</td>
      <td>${c.claim_type}</td>
      <td>${formatCurrency(c.amount)}</td>
      <td>${c.filed_date}</td>
      <td><span class="badge badge-${c.status}">${STATUS_LABELS[c.status]}</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="openClaimDetail(${c.id})">View</button></td>
    </tr>
  `).join('');
}

function renderClaimsTable() {
  const search = document.getElementById('filter-search').value.toLowerCase().trim();
  const status = document.getElementById('filter-status').value;
  const type = document.getElementById('filter-type').value;
  const date = document.getElementById('filter-date').value;

  const filtered = claims.filter(c => {
    const matchSearch = !search ||
      c.claim_number.toLowerCase().includes(search) ||
      c.claimant_name.toLowerCase().includes(search) ||
      c.policy_number.toLowerCase().includes(search);
    const matchStatus = status === 'all' || c.status === status;
    const matchType = type === 'all' || c.claim_type === type;
    const matchDate = !date || c.filed_date === date;
    return matchSearch && matchStatus && matchType && matchDate;
  });

  const tbody = document.getElementById('claims-table-body');
  tbody.innerHTML = filtered.length ? filtered.map(c => `
    <tr>
      <td><strong>${c.claim_number}</strong></td>
      <td>${c.policy_number}</td>
      <td>${c.claimant_name}</td>
      <td>${c.claim_type}</td>
      <td>${formatCurrency(c.amount)}</td>
      <td>${c.filed_date}</td>
      <td><span class="badge badge-${c.status}">${STATUS_LABELS[c.status]}</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openClaimDetail(${c.id})">Details</button>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="8">No claims match your filters.</td></tr>';
}

function renderReviewQueue() {
  const queue = claims.filter(c => ['filed', 'under-review', 'pending'].includes(c.status));
  const container = document.getElementById('review-queue-list');
  container.innerHTML = queue.length ? queue.map(c => `
    <div class="review-card">
      <div class="review-card-top">
        <strong>${c.claim_number}</strong>
        <span class="badge badge-${c.status}">${STATUS_LABELS[c.status]}</span>
      </div>
      <div><strong>Claimant:</strong> ${c.claimant_name} (${c.claim_type})</div>
      <div><strong>Amount:</strong> ${formatCurrency(c.amount)}</div>
      <p class="subtitle">${c.description}</p>
      <div class="btn-group">
        <button class="btn btn-outline btn-sm" onclick="openClaimDetail(${c.id})">Inspect</button>
        <button class="btn btn-primary btn-sm" onclick="openReviewModal(${c.id})">Review &amp; Decide</button>
      </div>
    </div>
  `).join('') : '<p class="subtitle">All claims have been reviewed!</p>';
}

function renderSettlementsTable() {
  const eligible = claims.filter(c => ['approved', 'settled'].includes(c.status));
  const tbody = document.getElementById('settlement-table-body');
  tbody.innerHTML = eligible.length ? eligible.map(c => {
    const s = settlements.find(st => st.claim_id === c.id);
    return `
      <tr>
        <td><strong>${c.claim_number}</strong></td>
        <td>${c.claimant_name}</td>
        <td>${formatCurrency(c.amount)}</td>
        <td>${s ? formatCurrency(s.settlement_amount) : '-'}</td>
        <td><span class="badge ${s && s.payment_status === 'Paid' ? 'badge-settled' : 'badge-pending'}">${s ? s.payment_status : 'Awaiting Payout'}</span></td>
        <td>${s ? s.payment_date : '-'}</td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="openSettlementModal(${c.id})">
            ${s ? 'Update' : 'Process Payout'}
          </button>
        </td>
      </tr>
    `;
  }).join('') : '<tr><td colspan="7">No approved claims ready for settlement.</td></tr>';
}

function renderDocumentsTable() {
  const tbody = document.getElementById('documents-table-body');
  tbody.innerHTML = documents.length ? documents.map(d => {
    const claim = claims.find(c => c.id === d.claim_id);
    return `
      <tr>
        <td><i class="fas fa-file-alt"></i> <strong>${d.document_name}</strong></td>
        <td>${claim ? claim.claim_number : 'N/A'}</td>
        <td>${d.file_type}</td>
        <td>${d.upload_date}</td>
        <td>${d.description || '-'}</td>
        <td>
          <button class="btn btn-outline btn-sm" onclick="previewDocument(${d.id})">Preview</button>
        </td>
      </tr>
    `;
  }).join('') : '<tr><td colspan="6">No documents uploaded yet.</td></tr>';
}

function renderReports() {
  const totalClaimed = claims.reduce((s, c) => s + Number(c.amount), 0);
  const totalSettled = settlements.filter(s => s.payment_status === 'Paid').reduce((s, st) => s + Number(st.settlement_amount), 0);
  document.getElementById('report-summary-cards').innerHTML = `
    <div class="kpi-card"><div class="kpi-body"><span class="kpi-label">Total Claims</span><h3>${claims.length}</h3></div></div>
    <div class="kpi-card"><div class="kpi-body"><span class="kpi-label">Total Claimed</span><h3>${formatCurrency(totalClaimed)}</h3></div></div>
    <div class="kpi-card"><div class="kpi-body"><span class="kpi-label">Total Paid Out</span><h3>${formatCurrency(totalSettled)}</h3></div></div>
  `;

  document.getElementById('reports-table-body').innerHTML = claims.map(c => {
    const s = settlements.find(st => st.claim_id === c.id);
    return `
      <tr>
        <td><strong>${c.claim_number}</strong></td>
        <td>${c.claimant_name}</td>
        <td>${c.claim_type}</td>
        <td><span class="badge badge-${c.status}">${STATUS_LABELS[c.status]}</span></td>
        <td>${formatCurrency(c.amount)}</td>
        <td>${s ? formatCurrency(s.settlement_amount) : '$0'}</td>
        <td>${c.filed_date}</td>
      </tr>
    `;
  }).join('');
}

// Global Modal Openers
window.openClaimDetail = function(claimId) {
  const c = claims.find(x => x.id === claimId);
  if (!c) return;
  const docs = documents.filter(d => d.claim_id === claimId);

  document.getElementById('detail-title').textContent = `${c.claim_number} — ${c.claimant_name}`;
  document.getElementById('detail-body').innerHTML = `
    <div class="form-grid">
      <div><strong>Policy #:</strong> ${c.policy_number}</div>
      <div><strong>Status:</strong> <span class="badge badge-${c.status}">${STATUS_LABELS[c.status]}</span></div>
      <div><strong>Type:</strong> ${c.claim_type}</div>
      <div><strong>Amount:</strong> ${formatCurrency(c.amount)}</div>
      <div><strong>Incident Date:</strong> ${c.incident_date}</div>
      <div><strong>Filed Date:</strong> ${c.filed_date}</div>
    </div>
    <p style="margin-bottom:14px;"><strong>Description:</strong> ${c.description}</p>

    <h4>Attached Documents (${docs.length})</h4>
    <ul style="margin:8px 0 16px 18px; font-size:0.88rem;">
      ${docs.length ? docs.map(d => `<li>${d.document_name} (${d.file_type}) — <button class="text-btn" onclick="previewDocument(${d.id})">Preview</button></li>`).join('') : '<li>No documents attached.</li>'}
    </ul>

    <h4>Processing Timeline</h4>
    <div class="timeline">
      ${(c.history || []).map(h => `<div class="timeline-item"><strong>${h.date}:</strong> ${h.text}</div>`).join('')}
    </div>

    <h4>Notes &amp; Comments</h4>
    <ul style="margin:8px 0 12px 18px; font-size:0.86rem;">
      ${(c.notes || []).length ? c.notes.map(n => `<li>${n}</li>`).join('') : '<li>No notes yet.</li>'}
    </ul>
    <div style="display:flex; gap:8px;">
      <input type="text" id="new-note-input" placeholder="Add a claim note..." style="flex:1; padding:8px 12px; border:1px solid var(--border); border-radius:8px; background:var(--bg); color:var(--text);" />
      <button class="btn btn-primary btn-sm" onclick="addClaimNote(${c.id})">Add Note</button>
    </div>
  `;
  document.getElementById('detail-modal').classList.remove('hidden');
};

window.addClaimNote = function(claimId) {
  const input = document.getElementById('new-note-input');
  const text = input.value.trim();
  if (!text) return;
  const c = claims.find(x => x.id === claimId);
  if (!c) return;
  c.notes = c.notes || [];
  c.notes.push(text);
  saveAll();
  showToast('Note added.');
  openClaimDetail(claimId);
};

window.openReviewModal = function(claimId) {
  const c = claims.find(x => x.id === claimId);
  if (!c) return;
  document.getElementById('review-claim-id').value = claimId;
  document.getElementById('review-modal-title').textContent = `Review ${c.claim_number}`;
  document.getElementById('review-modal').classList.remove('hidden');
};

window.openSettlementModal = function(claimId) {
  const c = claims.find(x => x.id === claimId);
  if (!c) return;
  const s = settlements.find(st => st.claim_id === claimId);
  document.getElementById('settle-claim-id').value = claimId;
  document.getElementById('settle-amount').value = s ? s.settlement_amount : c.amount;
  document.getElementById('settle-date').value = s ? s.payment_date : todayISO();
  document.getElementById('settle-status').value = s ? s.payment_status : 'Paid';
  document.getElementById('settle-notes').value = s ? s.notes : '';
  document.getElementById('settlement-modal').classList.remove('hidden');
};

window.previewDocument = function(docId) {
  const d = documents.find(x => x.id === docId);
  if (!d) return;
  const c = claims.find(x => x.id === d.claim_id);
  document.getElementById('preview-doc-title').textContent = d.document_name;
  document.getElementById('preview-doc-body').innerHTML = `
    <div style="background:var(--bg); border:1px dashed var(--border); border-radius:10px; padding:24px; text-align:center;">
      <i class="fas fa-file-pdf" style="font-size:3rem; color:var(--primary); margin-bottom:12px;"></i>
      <h4>${d.document_name}</h4>
      <p class="subtitle">Category: ${d.file_type} • Uploaded: ${d.upload_date}</p>
      <p style="margin-top:10px; font-size:0.88rem;">Linked Claim: <strong>${c ? c.claim_number : 'N/A'}</strong></p>
      <p style="margin-top:6px; font-size:0.85rem; color:var(--text-muted);">${d.description || ''}</p>
    </div>
  `;
  document.getElementById('doc-preview-modal').classList.remove('hidden');
};
