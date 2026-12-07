/* ================= SERVICE MODAL ================= */
const serviceModal = document.getElementById('serviceModal');
const serviceModalTitle = document.getElementById('serviceModalTitle');
const serviceModalList = document.getElementById('serviceModalList');
const closeServiceModal = document.getElementById('closeServiceModal');

const serviceDetails = {
  loans: {
    title: '💰 Loans',
    points: [
      'Personal loans with easy documentation',
      'Business loans for small & medium enterprises',
      'Vehicle loans (2-wheeler & 4-wheeler)',
      'Gold loans with quick approval',
      'Competitive interest rates & guidance'
    ]
  },
  banking: {
    title: '🏦 Banking',
    points: [
      'Savings & current account opening',
      'Money transfer (IMPS / NEFT / RTGS)',
      'Cash deposit & withdrawal support',
      'Balance enquiry & mini statements',
      'Banking assistance for rural customers'
    ]
  },
  insurance: {
    title: '🛡️ Insurance',
    points: [
      'Life insurance plans',
      'Health insurance for family & individuals',
      'Vehicle insurance (2W / 4W)',
      'Policy renewal & claim assistance',
      'Trusted insurance partner support'
    ]
  },
  aeps: {
    title: '💳 AEPS',
    points: [
      'Aadhaar based cash withdrawal',
      'Balance enquiry through Aadhaar',
      'Mini statement services',
      'Secure biometric authentication',
      'Useful for non-ATM areas'
    ]
  },
  g2c: {
    title: '🧾 G2C Services',
    points: [
      'PAN card application & correction',
      'ITR filing assistance',
      'Income, caste & domicile certificates',
      'Government form filling',
      'Online application tracking support'
    ]
  },
  rto: {
    title: '🚗 RTO Services',
    points: [
      'Driving licence application & renewal',
      'Learning licence services',
      'Vehicle registration assistance',
      'RC related updates',
      'RTO form filling & guidance'
    ]
  },
  bill: {
    title: '💡 Bill Payments',
    points: [
      'Electricity bill payment',
      'Gas bill payment',
      'Mobile & DTH recharge',
      'Fast & secure transactions',
      'Receipt provided instantly'
    ]
  },
  investment: {
    title: '📈 Investment',
    points: [
      'Gold investment options',
      'SIP planning & registration',
      'Fixed deposit assistance',
      'Savings & wealth planning guidance',
      'Low-risk investment options'
    ]
  },
  online: {
    title: '💻 Online Services',
    points: [
      'Government online applications',
      'Form filling & submission',
      'Online registrations',
      'Digital document upload support',
      'Error-free application assistance'
    ]
  },
  education: {
    title: '🎓 Education',
    points: [
      'Exam form filling',
      'Admission & scholarship forms',
      'Fee payment assistance',
      'Online education services',
      'Student-friendly guidance'
    ]
  },
  healthcare: {
    title: '🏥 Healthcare',
    points: [
      'Ayurveda product availability',
      'Telemedicine consultation support',
      'Health related online services',
      'Wellness & care guidance',
      'Affordable healthcare solutions'
    ]
  },
  other: {
    title: '📦 Other Services',
    points: [
      'Courier booking assistance',
      'E-commerce delivery support',
      'Utility service help',
      'Local service facilitation',
      'One-stop solution for daily needs'
    ]
  }
};

function openServiceModal(key) {
  const data = serviceDetails[key];
  if (!data) return;

  serviceModalTitle.textContent = data.title;
  serviceModalList.innerHTML = data.points.map(p => `<li>${p}</li>`).join('');
  serviceModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeServiceModalFn() {
  serviceModal.classList.remove('show');
  document.body.style.overflow = '';
}

if (closeServiceModal) {
  closeServiceModal.addEventListener('click', closeServiceModalFn);
}
serviceModal.addEventListener('click', e => {
  if (e.target === serviceModal) closeServiceModalFn();
});

// Auto-attach to any button with data-service-modal
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-service-modal]');
  if (btn) {
    openServiceModal(btn.dataset.serviceModal);
  }
});
