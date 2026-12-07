document.addEventListener("DOMContentLoaded", () => {

  /* ================= LANGUAGE ================= */
  const buttons = document.querySelectorAll(".lang-toggle-nav button");
  const elements = document.querySelectorAll("[data-en]");

  function setLang(lang) {
    elements.forEach(el => {
      const value = el.dataset[lang];
      if (!value) return;

      if (value.includes("<")) el.innerHTML = value;
      else el.textContent = value;
    });
    buttons.forEach(b => b.classList.remove("active"));
    const activeBtn = document.querySelector(`[data-lang="${lang}"]`);
    if (activeBtn) activeBtn.classList.add("active");
    localStorage.setItem("lang", lang);
  }

  setLang(localStorage.getItem("lang") || "en");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  /* ================= MOBILE MENU ================= */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });
  }

  /* ================= HEADER SCROLL EFFECT ================= */
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    });
  }
 const counters = document.querySelectorAll(".countup");

  function formatNumber(num) {
    if (num >= 10000000) return (num / 10000000).toFixed(1).replace(/\.0$/, "") + " Cr+";
    if (num >= 100000)   return (num / 100000).toFixed(1).replace(/\.0$/, "") + " L+";
    if (num >= 1000)     return (num / 1000).toFixed(1).replace(/\.0$/, "") + " K+";
    return num + "+";
  }

  function runCounter(el) {
    // Cooldown lock (prevents repeated triggers while still visible)
    if (el.dataset.animating === "1") return;
    el.dataset.animating = "1";

    const target = parseInt(el.dataset.target || "0", 10);
    el.textContent = "0+";

    const duration = 1200;
    const start = performance.now();

    function animate(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);

      const value = Math.floor(target * eased);
      el.textContent = formatNumber(value);

      if (t < 1) requestAnimationFrame(animate);
      else {
        el.textContent = formatNumber(target);

        // ✅ release lock after 1 second
        setTimeout(() => {
          el.dataset.animating = "0";
        }, 1000);
      }
    }

    requestAnimationFrame(animate);
  }

  if ("IntersectionObserver" in window && counters.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) runCounter(entry.target);
      });
    }, {
      threshold: 0.4,
      rootMargin: "0px 0px -80px 0px"
    });

    counters.forEach(c => observer.observe(c));
  } else {
    counters.forEach(runCounter);
  }



  /* ================= SERVICE CARD REVEAL ================= */
  const serviceCards = document.querySelectorAll(".service-card");

  if (serviceCards.length) {
    const serviceObserver = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, i * 140);
          serviceObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    serviceCards.forEach(card => {
      card.style.opacity = "0";
      card.style.transform = "translateY(40px)";
      card.style.transition = "0.6s ease";
      serviceObserver.observe(card);
    });
  }

  /* ================= TESTIMONIAL SLIDER ================= */
  const track = document.querySelector(".testimonial-track");
  const cards = document.querySelectorAll(".testimonial-card");
  const dotsContainer = document.querySelector(".testimonial-dots");

  if (track && cards.length && dotsContainer) {
    let index = 0;

    function getVisibleCount() {
      if (window.innerWidth <= 600) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    let visible = getVisibleCount();

    function createDots() {
      dotsContainer.innerHTML = "";
      const pages = Math.ceil(cards.length / visible);

      for (let i = 0; i < pages; i++) {
        const dot = document.createElement("span");
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => moveTo(i));
        dotsContainer.appendChild(dot);
      }
    }

    function moveTo(i) {
      const cardWidth = cards[0].offsetWidth + 24;
      track.style.transform = `translateX(-${i * cardWidth * visible}px)`;

      index = i;
      document.querySelectorAll(".testimonial-dots span").forEach((dot, d) => {
        dot.classList.toggle("active", d === i);
      });
    }

    function autoSlide() {
      const pages = Math.ceil(cards.length / visible);
      index = (index + 1) % pages;
      moveTo(index);
    }

    createDots();
    const timer = setInterval(autoSlide, 4000);

    window.addEventListener("resize", () => {
      const newVisible = getVisibleCount();
      if (newVisible !== visible) {
        visible = newVisible;
        createDots();
        moveTo(0);
      }
    });
  }

  /* ================= BACK TO TOP ================= */
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("show", window.scrollY > 300);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ================= REVEAL ANIMATION ================= */
  const items = document.querySelectorAll(".reveal");

  if (items.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(el => io.observe(el));
  }

});

document.addEventListener("DOMContentLoaded", () => {

  // Open Modal
  const orderPVCBtn = document.getElementById("orderPVCBtn");
  const pvcModal = document.getElementById("pvcModal");
  const closeModal = document.getElementsByClassName("close")[0];

  // Initially ensure the modal is hidden and prevent it from being shown at page load
  pvcModal.style.display = "none"; // Hide modal by default
  pvcModal.style.opacity = "0"; // Ensure opacity is 0 (hidden)

  // When the user clicks the button, open the modal
  orderPVCBtn.onclick = function () {
    pvcModal.style.display = "flex"; // Display modal when button is clicked
    setTimeout(() => pvcModal.style.opacity = "1", 10); // Fade in effect
  };

  // When the user clicks on <span> (x), close the modal
  closeModal.onclick = function () {
    pvcModal.style.opacity = "0"; // Fade out effect
    setTimeout(() => pvcModal.style.display = "none", 300); // Hide modal after fade out
  };

  // When the user clicks anywhere outside of the modal, close it
  window.onclick = function (event) {
    if (event.target === pvcModal) {
      pvcModal.style.opacity = "0"; // Fade out effect
      setTimeout(() => pvcModal.style.display = "none", 300); // Hide modal after fade out
    }
  };

  /* ================= LANGUAGE ================= */
  const buttons = document.querySelectorAll(".lang-toggle-nav button");
  const elements = document.querySelectorAll("[data-en]");

  function setLang(lang) {
    elements.forEach(el => {
      const value = el.dataset[lang];
      if (!value) return;

      if (value.includes("<")) el.innerHTML = value;
      else el.textContent = value;
    });
    buttons.forEach(b => b.classList.remove("active"));
    const activeBtn = document.querySelector(`[data-lang="${lang}"]`);
    if (activeBtn) activeBtn.classList.add("active");
    localStorage.setItem("lang", lang);
  }

  setLang(localStorage.getItem("lang") || "en");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      setLang(btn.dataset.lang);
      pvcModal.style.display = "none"; // Close the modal when language is changed
    });
  });

});

document.addEventListener("DOMContentLoaded", () => {

  // ✅ FAQ ACCORDION FIX (works for your current HTML)
  document.querySelectorAll('.accordion-item').forEach((item) => {
    const header = item.querySelector('.accordion-header');
    const bodyEl = item.querySelector('.accordion-body');
    const icon = item.querySelector('.accordion-icon');

    if (!header || !bodyEl) return;

    // start closed
    bodyEl.style.maxHeight = "0px";

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // close all
      document.querySelectorAll('.accordion-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        const openBody = openItem.querySelector('.accordion-body');
        const openIcon = openItem.querySelector('.accordion-icon');
        if (openBody) openBody.style.maxHeight = "0px";
        if (openIcon) openIcon.textContent = '+';
      });

      // open clicked
      if (!isOpen) {
        item.classList.add('open');
        bodyEl.style.maxHeight = bodyEl.scrollHeight + "px";
        if (icon) icon.textContent = '-';
      } else {
        item.classList.remove('open');
        bodyEl.style.maxHeight = "0px";
        if (icon) icon.textContent = '+';
      }
    });
  });

});

document.addEventListener("DOMContentLoaded", () => {

  const hubRoot = document.querySelector(".scheme-hub");
  if (!hubRoot) return;

  // Tabs
  const hubTabs = hubRoot.querySelectorAll(".hub-tab");
  const hubPanels = hubRoot.querySelectorAll(".hub-panel");

  function filterHubCards(q){
    q = (q || "").toLowerCase();
    hubRoot.querySelectorAll(".hub-panel.active .hub-card").forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(q) ? "" : "none";
    });
  }

  if (hubTabs.length && hubPanels.length) {
    hubTabs.forEach(btn => {
      btn.addEventListener("click", () => {
        hubTabs.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const tab = btn.dataset.tab;
        hubPanels.forEach(p => p.classList.toggle("active", p.dataset.panel === tab));

        const s = hubRoot.querySelector("#hubSearch");
        if (s) { s.value = ""; filterHubCards(""); }
      });
    });
  }

  const hubSearch = hubRoot.querySelector("#hubSearch");
  if (hubSearch){
    hubSearch.addEventListener("input", (e) => filterHubCards(e.target.value));
  }

  // ------------------ DATA: 10 links per category ------------------
  const HUB_LINKS = {
    mahadbt: {
      title: { en: "MahaDBT Schemes (Latest Links)", mr: "महाDBT योजना (नवीन लिंक)" },
      links: [
        { t: "MahaDBT Portal – Home", u: "https://mahadbt.maharashtra.gov.in/", d: "2026-01-26" },
        { t: "Aaple Sarkar – Services", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-24" },
        { t: "GR Portal (Maharashtra)", u: "https://gr.maharashtra.gov.in/", d: "2026-01-22" },
        { t: "MahaOnline – Citizen Services", u: "https://mahaonline.gov.in/", d: "2026-01-21" },
        { t: "Maharashtra Govt – Official", u: "https://www.maharashtra.gov.in/", d: "2026-01-20" },
        { t: "MahaIT – eGov", u: "https://mahait.org/", d: "2026-01-18" },
        { t: "MahaBhumi – Land Records", u: "https://mahabhumi.gov.in/", d: "2026-01-16" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-14" },
        { t: "UMANG App", u: "https://www.umang.gov.in/", d: "2026-01-12" },
        { t: "India.gov – Schemes", u: "https://www.india.gov.in/my-government/schemes", d: "2026-01-10" },
      ]
    },

    central: {
      title: { en: "Central Govt Schemes (Latest Links)", mr: "केंद्र सरकार योजना (नवीन लिंक)" },
      links: [
        { t: "National Portal of India", u: "https://www.india.gov.in/", d: "2026-01-26" },
        { t: "MyGov Updates", u: "https://www.mygov.in/", d: "2026-01-24" },
        { t: "PM-KISAN", u: "https://pmkisan.gov.in/", d: "2026-01-22" },
        { t: "Ayushman Bharat", u: "https://www.ayushmanbharat.gov.in/", d: "2026-01-20" },
        { t: "Jan Suraksha (PMSBY/PMJJBY/APY)", u: "https://jansuraksha.gov.in/", d: "2026-01-18" },
        { t: "PMAY (Urban)", u: "https://pmaymis.gov.in/", d: "2026-01-17" },
        { t: "PMJDY", u: "https://pmjdy.gov.in/", d: "2026-01-15" },
        { t: "eShram", u: "https://eshram.gov.in/", d: "2026-01-13" },
        { t: "EPFO", u: "https://www.epfindia.gov.in/", d: "2026-01-11" },
        { t: "NCS (Career)", u: "https://www.ncs.gov.in/", d: "2026-01-09" },
      ]
    },

    state: {
      title: { en: "State Govt Schemes (Latest Links)", mr: "राज्य सरकार योजना (नवीन लिंक)" },
      links: [
        { t: "Maharashtra Govt Official", u: "https://www.maharashtra.gov.in/", d: "2026-01-26" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-24" },
        { t: "GR Portal", u: "https://gr.maharashtra.gov.in/", d: "2026-01-22" },
        { t: "MahaOnline", u: "https://mahaonline.gov.in/", d: "2026-01-20" },
        { t: "MahaIT", u: "https://mahait.org/", d: "2026-01-18" },
        { t: "MahaDBT", u: "https://mahadbt.maharashtra.gov.in/", d: "2026-01-16" },
        { t: "MahaBhumi", u: "https://mahabhumi.gov.in/", d: "2026-01-14" },
        { t: "Parivahan (DL/RC)", u: "https://parivahan.gov.in/", d: "2026-01-12" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-10" },
        { t: "UMANG", u: "https://www.umang.gov.in/", d: "2026-01-08" },
      ]
    },

    education: {
      title: { en: "Education Schemes (Latest Links)", mr: "शैक्षणिक योजना (नवीन लिंक)" },
      links: [
        { t: "National Scholarship Portal (NSP)", u: "https://nsp.gov.in/", d: "2026-01-26" },
        { t: "MahaDBT Scholarship", u: "https://mahadbt.maharashtra.gov.in/", d: "2026-01-24" },
        { t: "Ministry of Education", u: "https://www.education.gov.in/", d: "2026-01-22" },
        { t: "UGC", u: "https://www.ugc.gov.in/", d: "2026-01-20" },
        { t: "AICTE", u: "https://www.aicte-india.org/", d: "2026-01-18" },
        { t: "CBSE", u: "https://www.cbse.gov.in/", d: "2026-01-16" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-14" },
        { t: "UMANG", u: "https://www.umang.gov.in/", d: "2026-01-12" },
        { t: "India.gov – Education", u: "https://www.india.gov.in/topics/education", d: "2026-01-10" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-08" },
      ]
    },

    scholarship: {
      title: { en: "Scholarships (Latest Links)", mr: "शिष्यवृत्ती (नवीन लिंक)" },
      links: [
        { t: "NSP Portal", u: "https://nsp.gov.in/", d: "2026-01-26" },
        { t: "MahaDBT Portal", u: "https://mahadbt.maharashtra.gov.in/", d: "2026-01-24" },
        { t: "UGC Scholarships", u: "https://www.ugc.gov.in/", d: "2026-01-22" },
        { t: "AICTE Scholarships", u: "https://www.aicte-india.org/", d: "2026-01-20" },
        { t: "Ministry of Education", u: "https://www.education.gov.in/", d: "2026-01-18" },
        { t: "DigiLocker Docs", u: "https://www.digilocker.gov.in/", d: "2026-01-16" },
        { t: "UMANG Services", u: "https://www.umang.gov.in/", d: "2026-01-14" },
        { t: "India.gov Schemes", u: "https://www.india.gov.in/my-government/schemes", d: "2026-01-12" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-10" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-08" },
      ]
    },

    farmer: {
      title: { en: "Farmer Schemes (Latest Links)", mr: "शेतकरी योजना (नवीन लिंक)" },
      links: [
        { t: "PM-KISAN", u: "https://pmkisan.gov.in/", d: "2026-01-26" },
        { t: "PMFBY Crop Insurance", u: "https://pmfby.gov.in/", d: "2026-01-24" },
        { t: "Soil Health Card", u: "https://soilhealth.dac.gov.in/", d: "2026-01-22" },
        { t: "eNAM", u: "https://enam.gov.in/", d: "2026-01-20" },
        { t: "Agri Dept (MoA)", u: "https://agricoop.nic.in/", d: "2026-01-18" },
        { t: "NABARD", u: "https://www.nabard.org/", d: "2026-01-16" },
        { t: "India.gov Agriculture", u: "https://www.india.gov.in/topics/agriculture", d: "2026-01-14" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-12" },
        { t: "MahaDBT", u: "https://mahadbt.maharashtra.gov.in/", d: "2026-01-10" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-08" },
      ]
    },

    // SERVICES
    pan: {
      title: { en: "PAN Services (Latest Links)", mr: "पॅन सेवा (नवीन लिंक)" },
      links: [
        { t: "NSDL PAN", u: "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html", d: "2026-01-26" },
        { t: "UTIITSL PAN", u: "https://www.utiitsl.com/", d: "2026-01-24" },
        { t: "Income Tax Portal", u: "https://www.incometax.gov.in/", d: "2026-01-22" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-20" },
        { t: "UMANG", u: "https://www.umang.gov.in/", d: "2026-01-18" },
        { t: "India.gov Services", u: "https://www.india.gov.in/", d: "2026-01-16" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-14" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-12" },
        { t: "MyGov", u: "https://www.mygov.in/", d: "2026-01-10" },
        { t: "National Portal", u: "https://www.india.gov.in/", d: "2026-01-08" },
      ]
    },

    aadhaar: {
      title: { en: "Aadhaar Services (Latest Links)", mr: "आधार सेवा (नवीन लिंक)" },
      links: [
        { t: "UIDAI", u: "https://uidai.gov.in/", d: "2026-01-26" },
        { t: "MyAadhaar", u: "https://myaadhaar.uidai.gov.in/", d: "2026-01-24" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-22" },
        { t: "UMANG", u: "https://www.umang.gov.in/", d: "2026-01-20" },
        { t: "India.gov", u: "https://www.india.gov.in/", d: "2026-01-18" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-16" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-14" },
        { t: "MyGov", u: "https://www.mygov.in/", d: "2026-01-12" },
        { t: "National Portal", u: "https://www.india.gov.in/", d: "2026-01-10" },
        { t: "Passport Seva", u: "https://passportindia.gov.in/", d: "2026-01-08" },
      ]
    },

    insurance: {
      title: { en: "Insurance Services (Latest Links)", mr: "विमा सेवा (नवीन लिंक)" },
      links: [
        { t: "IRDAI", u: "https://irdai.gov.in/", d: "2026-01-26" },
        { t: "Ayushman Bharat", u: "https://www.ayushmanbharat.gov.in/", d: "2026-01-24" },
        { t: "Jan Suraksha", u: "https://jansuraksha.gov.in/", d: "2026-01-22" },
        { t: "PMFBY", u: "https://pmfby.gov.in/", d: "2026-01-20" },
        { t: "MyGov", u: "https://www.mygov.in/", d: "2026-01-18" },
        { t: "India.gov Schemes", u: "https://www.india.gov.in/my-government/schemes", d: "2026-01-16" },
        { t: "UMANG", u: "https://www.umang.gov.in/", d: "2026-01-14" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-12" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-10" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-08" },
      ]
    },

    loan: {
      title: { en: "Loan Assistance (Latest Links)", mr: "कर्ज सहाय्य (नवीन लिंक)" },
      links: [
        { t: "SIDBI", u: "https://www.sidbi.in/", d: "2026-01-26" },
        { t: "MUDRA", u: "https://www.mudra.org.in/", d: "2026-01-24" },
        { t: "PMEGP", u: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp", d: "2026-01-22" },
        { t: "PM SVANidhi", u: "https://pmsvanidhi.mohua.gov.in/", d: "2026-01-20" },
        { t: "Stand-Up India", u: "https://www.standupmitra.in/", d: "2026-01-18" },
        { t: "India.gov Schemes", u: "https://www.india.gov.in/my-government/schemes", d: "2026-01-16" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-14" },
        { t: "MahaDBT", u: "https://mahadbt.maharashtra.gov.in/", d: "2026-01-12" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-10" },
        { t: "MyGov", u: "https://www.mygov.in/", d: "2026-01-08" },
      ]
    },

    banking: {
      title: { en: "Banking Services (Latest Links)", mr: "बँकिंग सेवा (नवीन लिंक)" },
      links: [
        { t: "NPCI", u: "https://www.npci.org.in/", d: "2026-01-26" },
        { t: "RBI", u: "https://www.rbi.org.in/", d: "2026-01-24" },
        { t: "PMJDY", u: "https://pmjdy.gov.in/", d: "2026-01-22" },
        { t: "BHIM UPI", u: "https://www.bhimupi.org.in/", d: "2026-01-20" },
        { t: "India.gov Services", u: "https://www.india.gov.in/", d: "2026-01-18" },
        { t: "UMANG", u: "https://www.umang.gov.in/", d: "2026-01-16" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-14" },
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-12" },
        { t: "Maharashtra Govt", u: "https://www.maharashtra.gov.in/", d: "2026-01-10" },
        { t: "MyGov", u: "https://www.mygov.in/", d: "2026-01-08" },
      ]
    },

    onlineforms: {
      title: { en: "Online Forms (Latest Links)", mr: "ऑनलाइन फॉर्म (नवीन लिंक)" },
      links: [
        { t: "Aaple Sarkar", u: "https://aaplesarkar.maharashtra.gov.in/", d: "2026-01-26" },
        { t: "MahaOnline", u: "https://mahaonline.gov.in/", d: "2026-01-24" },
        { t: "Passport Seva", u: "https://passportindia.gov.in/", d: "2026-01-22" },
        { t: "Parivahan", u: "https://parivahan.gov.in/", d: "2026-01-20" },
        { t: "NVSP Voter Services", u: "https://www.nvsp.in/", d: "2026-01-18" },
        { t: "Income Tax e-Filing", u: "https://www.incometax.gov.in/", d: "2026-01-16" },
        { t: "DigiLocker", u: "https://www.digilocker.gov.in/", d: "2026-01-14" },
        { t: "UMANG", u: "https://www.umang.gov.in/", d: "2026-01-12" },
        { t: "National Portal", u: "https://www.india.gov.in/", d: "2026-01-10" },
        { t: "MyGov", u: "https://www.mygov.in/", d: "2026-01-08" },
      ]
    }
  };

  // ------------------ MODAL LOGIC ------------------
  const modal = document.getElementById("hubModal");
  const modalTitle = document.getElementById("hubModalTitle");
  const modalList = document.getElementById("hubModalList");
  const modalSearch = document.getElementById("hubModalSearch");

  function getLang(){
    return localStorage.getItem("lang") || "en";
  }

  function setPlaceholderByLang(el){
    const lang = getLang();
    const key = lang === "mr" ? "mrPlaceholder" : "enPlaceholder";
    if (el.dataset && el.dataset[key]) el.setAttribute("placeholder", el.dataset[key]);
  }

  function openModal(key){
    if (!modal || !modalTitle || !modalList || !modalSearch) return;
    const item = HUB_LINKS[key];
    if (!item) return;

    const lang = getLang();
    modalTitle.textContent = item.title[lang] || item.title.en;

    // sort latest first
    const sorted = [...item.links].sort((a,b)=> new Date(b.d) - new Date(a.d));

    // render
    modalList.innerHTML = sorted.map(x => `
      <li data-date="${x.d}">
        <a href="${x.u}" target="_blank" rel="noopener">${x.t}</a>
        <span class="date-badge">${formatDate(x.d)}</span>
      </li>
    `).join("");

    // reset search
    modalSearch.value = "";
    setPlaceholderByLang(modalSearch);

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // focus search for fast use
    setTimeout(()=> modalSearch.focus(), 50);
  }

  function closeModal(){
    if (!modal) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function formatDate(iso){
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
  }

  // click on cards
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".hub-card[data-open]");
    if (card){
      e.preventDefault();
      openModal(card.dataset.open);
      return;
    }

    // close actions
    if (e.target.closest("[data-close='1']")) closeModal();
  });

  // ESC close
  document.addEventListener("keydown", (e) => {
    if (!modal) return;
    if (e.key === "Escape" && modal.classList.contains("show")) closeModal();
  });

  // search filter inside modal
  modalSearch?.addEventListener("input", (e) => {
    const q = (e.target.value || "").toLowerCase();
    modalList.querySelectorAll("li").forEach(li => {
      li.style.display = li.innerText.toLowerCase().includes(q) ? "" : "none";
    });
  });

  // If you have language toggle, call this after switching lang:
  // setPlaceholderByLang(modalSearch);

});
