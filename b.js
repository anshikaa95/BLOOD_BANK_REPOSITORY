// Mobile menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  if (navLinks.classList.contains('active')) {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  }
}

// Login handler
function login(type) {
  showToast(`${type === 'customer' ? 'Patient' : 'Blood Bank'} login successful!`, 'success');
}

// Referral System
let userRefCode = localStorage.getItem('refCode') || '';
let refCount = parseInt(localStorage.getItem('refCount')) || 0;
let refPoints = parseInt(localStorage.getItem('refPoints')) || 0;

function generateRefCode() {
  const code = 'LF-' + Math.random().toString(36).substr(2, 6).toUpperCase();
  userRefCode = code;
  localStorage.setItem('refCode', code);
  document.getElementById('userRefCode').textContent = code;
  document.getElementById('refLinkCode').textContent = code;
  showToast('New referral code generated!', 'info');
}

function copyRefCode() {
  navigator.clipboard.writeText(`lifeflow.in/ref?code=${userRefCode}`);
  showToast('Code copied to clipboard!', 'success');
}

function applyRefCode() {
  const input = document.getElementById('applyRefInput').value.toUpperCase();
  if (input === userRefCode && userRefCode) {
    refPoints += 50;
    localStorage.setItem('refPoints', refPoints);
    document.getElementById('refStatus').innerHTML = '<div style="background:#4caf50;color:white;padding:1rem;border-radius:10px;">✅ Valid! +50 points earned</div>';
    updateRefStats();
  } else {
    document.getElementById('refStatus').innerHTML = '<div style="background:#f44336;color:white;padding:1rem;border-radius:10px;">❌ Invalid code</div>';
  }
}

function updateRefStats() {
  document.getElementById('refCount').textContent = refCount;
  document.getElementById('refPoints').textContent = refPoints;
}

// Blood Search
const bloodData = {
  'A+': ['Delhi (12 units)', 'Mumbai (8 units)', 'Bangalore (5 units)'],
  'A-': ['Delhi (3 units)', 'Chennai (2 units)'],
  'B+': ['Mumbai (10 units)', 'Kolkata (6 units)'],
  'O+': ['Available nationwide (High stock)']
};

document.querySelectorAll('.bg-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelector('.bg-btn.active').classList.remove('active');
    this.classList.add('active');
  });
});

function performSearch() {
  const bg = document.querySelector('.bg-btn.active').dataset.bg;
  const location = document.getElementById('searchLocation').value || 'nearby';
  const results = document.getElementById('searchResults');
  
  if (bloodData[bg]) {
    results.innerHTML = `
      <div style="background:#4caf50;color:white;padding:2rem;border-radius:15px;text-align:center;">
        <h3>✅ Found ${bloodData[bg].length} locations for ${bg}</h3>
        <ul style="text-align:left;">${bloodData[bg].map(loc => `<li>${loc}</li>`).join('')}</ul>
        <button class="btn-primary" onclick="showToast('Contacting donors...', 'info')">Contact Now</button>
      </div>
    `;
  } else {
    results.innerHTML = `
      <div style="background:#ff9800;color:white;padding:2rem;border-radius:15px;text-align:center;">
        <h3>⚠️ Low stock for ${bg}</h3>
        <p>Emergency request recommended</p>
      </div>
    `;
  }
}

// Toast notifications
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 100);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => document.body.removeChild(toast), 300);
  }, 3000);
}

// Modals (simplified)
function openModal(type) {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  content.innerHTML = `<h3>${type.toUpperCase()}</h3><p>Form would go here...</p><button onclick="closeModal()" class="btn-primary">Close</button>`;
  overlay.style.display = 'flex';
}
function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
}

// Init
if (userRefCode) {
  document.getElementById('userRefCode').textContent = userRefCode;
  document.getElementById('refLinkCode').textContent = userRefCode;
}
updateRefStats();
