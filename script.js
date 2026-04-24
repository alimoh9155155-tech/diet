/**
 * مخطط الحمية الغذائية - ملف JavaScript الكامل
 * Diet Planner - Complete JavaScript Logic
 * ==========================================
 */

'use strict';

// =============================================
// قاعدة بيانات الأغذية المدمجة
// =============================================
const FOOD_DB = [
  // === نباتي ===
  { name: 'سبانخ', cat: 'نباتي', cal: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
  { name: 'بروكلي', cat: 'نباتي', cal: 34, protein: 2.8, carbs: 7, fat: 0.4 },
  { name: 'كوسا', cat: 'نباتي', cal: 17, protein: 1.2, carbs: 3.1, fat: 0.3 },
  { name: 'فلفل أخضر', cat: 'نباتي', cal: 20, protein: 0.9, carbs: 4.6, fat: 0.2 },
  { name: 'ذرة', cat: 'نباتي', cal: 86, protein: 3.2, carbs: 19, fat: 1.2 },
  { name: 'بازيلاء خضراء', cat: 'نباتي', cal: 81, protein: 5, carbs: 14, fat: 0.4 },
  { name: 'قرنبيط', cat: 'نباتي', cal: 25, protein: 1.9, carbs: 5, fat: 0.3 },
  // === بقوليات ===
  { name: 'عدس', cat: 'بقوليات', cal: 116, protein: 9, carbs: 20, fat: 0.4 },
  { name: 'حمص مطبوخ', cat: 'بقوليات', cal: 164, protein: 8.9, carbs: 27, fat: 2.6 },
  { name: 'فاصوليا بيضاء', cat: 'بقوليات', cal: 127, protein: 8.7, carbs: 22.8, fat: 0.5 },
  { name: 'فول مدمس', cat: 'بقوليات', cal: 110, protein: 7.6, carbs: 19.6, fat: 0.5 },
  { name: 'فاصوليا حمراء', cat: 'بقوليات', cal: 127, protein: 8.7, carbs: 22.8, fat: 0.5 },
  { name: 'فاصوليا خضراء', cat: 'بقوليات', cal: 31, protein: 1.8, carbs: 7, fat: 0.1 },
  { name: 'سويا', cat: 'بقوليات', cal: 173, protein: 16.6, carbs: 9.9, fat: 9 },
  // === لحوم ===
  { name: 'دجاج مشوي (صدر)', cat: 'لحوم', cal: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: 'دجاج مسلوق', cat: 'لحوم', cal: 153, protein: 30, carbs: 0, fat: 3.2 },
  { name: 'لحم بقر مفروم', cat: 'لحوم', cal: 215, protein: 26, carbs: 0, fat: 12 },
  { name: 'لحم خروف', cat: 'لحوم', cal: 258, protein: 25, carbs: 0, fat: 17 },
  { name: 'سمك سلمون', cat: 'لحوم', cal: 208, protein: 20, carbs: 0, fat: 13 },
  { name: 'سمك تونة (معلب)', cat: 'لحوم', cal: 116, protein: 25.5, carbs: 0, fat: 1 },
  { name: 'سمك بلطي', cat: 'لحوم', cal: 96, protein: 20, carbs: 0, fat: 1.5 },
  { name: 'بيض', cat: 'لحوم', cal: 155, protein: 13, carbs: 1.1, fat: 11 },
  { name: 'كبدة دجاج', cat: 'لحوم', cal: 172, protein: 27, carbs: 1, fat: 6 },
  { name: 'جمبري', cat: 'لحوم', cal: 85, protein: 18, carbs: 0.9, fat: 1 },
  // === فاكهة ===
  { name: 'تفاح', cat: 'فاكهة', cal: 52, protein: 0.3, carbs: 14, fat: 0.2 },
  { name: 'موز', cat: 'فاكهة', cal: 89, protein: 1.1, carbs: 23, fat: 0.3 },
  { name: 'تمر', cat: 'فاكهة', cal: 282, protein: 2.5, carbs: 75, fat: 0.4 },
  { name: 'برتقال', cat: 'فاكهة', cal: 47, protein: 0.9, carbs: 12, fat: 0.1 },
  { name: 'عنب', cat: 'فاكهة', cal: 69, protein: 0.7, carbs: 18, fat: 0.2 },
  { name: 'مانجو', cat: 'فاكهة', cal: 60, protein: 0.8, carbs: 15, fat: 0.4 },
  { name: 'بطيخ', cat: 'فاكهة', cal: 30, protein: 0.6, carbs: 7.6, fat: 0.2 },
  { name: 'فراولة', cat: 'فاكهة', cal: 32, protein: 0.7, carbs: 7.7, fat: 0.3 },
  { name: 'كيوي', cat: 'فاكهة', cal: 61, protein: 1.1, carbs: 15, fat: 0.5 },
  { name: 'رمان', cat: 'فاكهة', cal: 83, protein: 1.7, carbs: 19, fat: 1.2 },
  { name: 'إجاص', cat: 'فاكهة', cal: 57, protein: 0.4, carbs: 15, fat: 0.1 },
  { name: 'خوخ', cat: 'فاكهة', cal: 39, protein: 0.9, carbs: 10, fat: 0.3 },
  // === مكسرات ===
  { name: 'لوز', cat: 'مكسرات', cal: 579, protein: 21, carbs: 22, fat: 50 },
  { name: 'جوز', cat: 'مكسرات', cal: 654, protein: 15, carbs: 14, fat: 65 },
  { name: 'كاجو', cat: 'مكسرات', cal: 553, protein: 18, carbs: 30, fat: 44 },
  { name: 'فستق حلبي', cat: 'مكسرات', cal: 562, protein: 20, carbs: 28, fat: 45 },
  { name: 'بندق', cat: 'مكسرات', cal: 628, protein: 15, carbs: 17, fat: 61 },
  { name: 'فول سوداني', cat: 'مكسرات', cal: 567, protein: 26, carbs: 16, fat: 49 },
  { name: 'بذور السمسم', cat: 'مكسرات', cal: 573, protein: 17, carbs: 23, fat: 50 },
  { name: 'بذور الكتان', cat: 'مكسرات', cal: 534, protein: 18, carbs: 29, fat: 42 },
  { name: 'بذور اليقطين', cat: 'مكسرات', cal: 559, protein: 30, carbs: 11, fat: 49 },
  // === ألبان ===
  { name: 'حليب كامل الدسم', cat: 'ألبان', cal: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
  { name: 'حليب خالي الدسم', cat: 'ألبان', cal: 34, protein: 3.4, carbs: 5, fat: 0.2 },
  { name: 'لبن زبادي', cat: 'ألبان', cal: 59, protein: 3.5, carbs: 5, fat: 3.3 },
  { name: 'زبادي يوناني', cat: 'ألبان', cal: 97, protein: 9, carbs: 3.6, fat: 5 },
  { name: 'جبن أبيض', cat: 'ألبان', cal: 264, protein: 14, carbs: 3.4, fat: 21 },
  { name: 'جبن شيدر', cat: 'ألبان', cal: 402, protein: 25, carbs: 1.3, fat: 33 },
  { name: 'جبن قريش', cat: 'ألبان', cal: 98, protein: 11, carbs: 3.4, fat: 4.3 },
  { name: 'قشطة', cat: 'ألبان', cal: 195, protein: 2.8, carbs: 3, fat: 19 },
  { name: 'زبدة', cat: 'ألبان', cal: 717, protein: 0.9, carbs: 0.1, fat: 81 },
  // === خضروات ===
  { name: 'خيار', cat: 'خضروات', cal: 16, protein: 0.7, carbs: 3.6, fat: 0.1 },
  { name: 'طماطة', cat: 'خضروات', cal: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
  { name: 'خس', cat: 'خضروات', cal: 15, protein: 1.4, carbs: 2.9, fat: 0.2 },
  { name: 'جزر', cat: 'خضروات', cal: 41, protein: 0.9, carbs: 10, fat: 0.2 },
  { name: 'بطاطا', cat: 'خضروات', cal: 77, protein: 2, carbs: 17, fat: 0.1 },
  { name: 'بطاطا حلوة', cat: 'خضروات', cal: 86, protein: 1.6, carbs: 20, fat: 0.1 },
  { name: 'بصل', cat: 'خضروات', cal: 40, protein: 1.1, carbs: 9.3, fat: 0.1 },
  { name: 'ثوم', cat: 'خضروات', cal: 149, protein: 6.4, carbs: 33, fat: 0.5 },
  { name: 'فطر', cat: 'خضروات', cal: 22, protein: 3.1, carbs: 3.3, fat: 0.3 },
  { name: 'باذنجان', cat: 'خضروات', cal: 25, protein: 1, carbs: 6, fat: 0.2 },
  // === حبوب ===
  { name: 'رز أبيض مطبوخ', cat: 'حبوب', cal: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  { name: 'رز بني مطبوخ', cat: 'حبوب', cal: 123, protein: 2.7, carbs: 26, fat: 1 },
  { name: 'برغل مطبوخ', cat: 'حبوب', cal: 83, protein: 3, carbs: 19, fat: 0.2 },
  { name: 'خبز أبيض', cat: 'حبوب', cal: 266, protein: 9, carbs: 51, fat: 3.2 },
  { name: 'خبز أسمر', cat: 'حبوب', cal: 247, protein: 13, carbs: 41, fat: 4.2 },
  { name: 'خبز عربي', cat: 'حبوب', cal: 275, protein: 9.1, carbs: 56, fat: 1.2 },
  { name: 'شعير', cat: 'حبوب', cal: 354, protein: 12, carbs: 73, fat: 2.3 },
  { name: 'شوفان', cat: 'حبوب', cal: 389, protein: 17, carbs: 66, fat: 7 },
  { name: 'كينوا', cat: 'حبوب', cal: 120, protein: 4.4, carbs: 21, fat: 1.9 },
  { name: 'مكرونة مطبوخة', cat: 'حبوب', cal: 158, protein: 5.8, carbs: 31, fat: 0.9 },
  { name: 'كسكس', cat: 'حبوب', cal: 112, protein: 3.8, carbs: 23, fat: 0.2 },
  // === دهون ===
  { name: 'زيت زيتون', cat: 'دهون', cal: 884, protein: 0, carbs: 0, fat: 100 },
  { name: 'زيت نباتي', cat: 'دهون', cal: 884, protein: 0, carbs: 0, fat: 100 },
  { name: 'زيت جوز الهند', cat: 'دهون', cal: 862, protein: 0, carbs: 0, fat: 100 },
  { name: 'سمن بلدي', cat: 'دهون', cal: 717, protein: 0.9, carbs: 0.1, fat: 81 },
  { name: 'طحينة', cat: 'دهون', cal: 595, protein: 17, carbs: 21, fat: 54 },
  { name: 'زبدة الفول السوداني', cat: 'دهون', cal: 588, protein: 25, carbs: 20, fat: 50 },
  { name: 'أفوكادو', cat: 'دهون', cal: 160, protein: 2, carbs: 9, fat: 15 },
  // === مشروبات ===
  { name: 'ماء', cat: 'مشروبات', cal: 0, protein: 0, carbs: 0, fat: 0 },
  { name: 'حليب بالكاكاو', cat: 'مشروبات', cal: 83, protein: 3.4, carbs: 12, fat: 2.3 },
  { name: 'عصير برتقال طبيعي', cat: 'مشروبات', cal: 45, protein: 0.7, carbs: 10, fat: 0.2 },
  { name: 'شاي بدون سكر', cat: 'مشروبات', cal: 1, protein: 0, carbs: 0.3, fat: 0 },
  { name: 'قهوة سوداء', cat: 'مشروبات', cal: 2, protein: 0.3, carbs: 0, fat: 0 },
  { name: 'لبن مخفوق', cat: 'مشروبات', cal: 61, protein: 3.5, carbs: 5, fat: 3.3 },
  { name: 'عصير تفاح', cat: 'مشروبات', cal: 46, protein: 0.1, carbs: 11.3, fat: 0.1 },
];

// =============================================
// البيانات العالمية (الحالة)
// =============================================
let profile = {};
let meals = { breakfast: [], lunch: [], dinner: [], snack: [] };
let weightHistory = [];
let dailyNotes = '';
let calcResults = {};

const MEALS_MAP = {
  breakfast: 'الفطور',
  lunch: 'الغداء',
  dinner: 'العشاء',
  snack: 'سناك'
};

// =============================================
// تهيئة التطبيق عند التحميل
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  setTodayDate();
  loadFromStorage();
  initNavTabs();
  renderFoodDB();
  populateFoodSelects();
  renderWeightTable();
  updateDashboard();
  updateMealCalBadges();
  initWeightForm();
  initAutoSave();          // ← حفظ تلقائي فوري عند أي تغيير
});

// =============================================
// التاريخ الحالي في الهيدر
// =============================================
function setTodayDate() {
  const el = document.getElementById('headerDate');
  if (!el) return;
  const now = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  el.textContent = now.toLocaleDateString('ar-SA', opts);
}

// =============================================
// التنقل بين التبويبات
// =============================================
function initNavTabs() {
  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      // Remove active from all
      buttons.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
      // Activate clicked
      btn.classList.add('active');
      const tab = document.getElementById('tab-' + tabId);
      if (tab) tab.classList.add('active');
    });
  });
}

// =============================================
// LocalStorage: حفظ وتحميل
// =============================================
function saveToStorage() {
  localStorage.setItem('dp_profile', JSON.stringify(profile));
  localStorage.setItem('dp_meals', JSON.stringify(meals));
  localStorage.setItem('dp_weight', JSON.stringify(weightHistory));
  localStorage.setItem('dp_notes', dailyNotes);
  localStorage.setItem('dp_calc', JSON.stringify(calcResults));
}

function loadFromStorage() {
  try {
    const p = localStorage.getItem('dp_profile');
    if (p) {
      profile = JSON.parse(p);
      fillProfileForm();
    }

    const m = localStorage.getItem('dp_meals');
    if (m) {
      meals = JSON.parse(m);
      renderAllMeals();          // يعرض الوجبات المحفوظة
      updateDayTotals();         // يستعيد الإجماليات
    }

    const w = localStorage.getItem('dp_weight');
    if (w) weightHistory = JSON.parse(w);

    const n = localStorage.getItem('dp_notes');
    if (n) {
      dailyNotes = n;
      const notesEl = document.getElementById('dailyNotes');
      if (notesEl) notesEl.value = dailyNotes;
    }

    const c = localStorage.getItem('dp_calc');
    if (c) {
      calcResults = JSON.parse(c);
      if (calcResults.bmr) {
        displayCalcResults();    // يُظهر نتائج السعرات
        updateGuide();           // يُحدِّث دليل الوزن
      }
    }
  } catch (e) {
    console.warn('خطأ في تحميل البيانات:', e);
  }
}

// =============================================
// الملف الشخصي
// =============================================
function fillProfileForm() {
  const fields = ['name', 'age', 'gender', 'weight', 'target', 'height', 'activity', 'status', 'goal'];
  fields.forEach(f => {
    const el = document.getElementById('prof-' + f);
    if (el && profile[f] !== undefined) el.value = profile[f];
  });
}

function saveProfile() {
  profile.name = document.getElementById('prof-name').value.trim();
  profile.age = parseFloat(document.getElementById('prof-age').value);
  profile.gender = document.getElementById('prof-gender').value;
  profile.weight = parseFloat(document.getElementById('prof-weight').value);
  profile.target = parseFloat(document.getElementById('prof-target').value);
  profile.height = parseFloat(document.getElementById('prof-height').value);
  profile.activity = document.getElementById('prof-activity').value;
  profile.status = document.getElementById('prof-status').value;
  profile.goal = document.getElementById('prof-goal').value;

  if (!profile.name || !profile.age || !profile.gender || !profile.weight || !profile.height || !profile.activity) {
    showAlert('profileAlert', '⚠️ يرجى ملء جميع الحقول الإلزامية.', 'warning');
    return;
  }

  saveToStorage();
  showAlert('profileAlert', '✅ تم حفظ الملف الشخصي بنجاح!', 'success');
  updateDashboard();
  showToast('✅ تم حفظ الملف الشخصي');
}

function showAlert(id, msg, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  el.style.background = type === 'success' ? '#dcfce7' : '#fef9c3';
  el.style.border = type === 'success' ? '1.5px solid #22c55e' : '1.5px solid #f59e0b';
  el.style.color = type === 'success' ? '#166534' : '#92400e';
  el.style.borderRadius = '12px';
  el.style.padding = '10px 16px';
  setTimeout(() => { el.style.display = 'none'; }, 4000);
}

// =============================================
// حساب السعرات الحرارية (Mifflin-St Jeor)
// =============================================
function calculateCalories() {
  // جلب قيم الحقول مباشرة إن لم يتم حفظ الملف
  const weight = parseFloat(document.getElementById('prof-weight').value) || profile.weight;
  const height = parseFloat(document.getElementById('prof-height').value) || profile.height;
  const age = parseFloat(document.getElementById('prof-age').value) || profile.age;
  const gender = document.getElementById('prof-gender').value || profile.gender;
  const activity = document.getElementById('prof-activity').value || profile.activity;
  const status = document.getElementById('prof-status').value || profile.status;

  if (!weight || !height || !age || !gender || !activity) {
    showAlert('profileAlert', '⚠️ يرجى ملء جميع الحقول ثم احسب السعرات.', 'warning');
    return;
  }

  // BMR - Mifflin-St Jeor
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // TDEE
  const activityMap = { low: 1.2, medium: 1.55, high: 1.725 };
  const multiplier = activityMap[activity] || 1.2;
  let tdee = bmr * multiplier;

  // حالات خاصة
  if (status === 'breastfeeding') tdee += 400;

  const lose = tdee - 500;
  const gain = tdee + 300;

  calcResults = {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    lose: Math.round(lose),
    maintain: Math.round(tdee),
    gain: Math.round(gain),
    status: status
  };

  saveToStorage();
  displayCalcResults();
  updateDashboard();
  showToast('✅ تم حساب السعرات بنجاح');

  // الانتقال للوحة التحكم
  document.querySelector('[data-tab="dashboard"]').click();
}

function displayCalcResults() {
  if (!calcResults.bmr) return;
  document.getElementById('res-bmr').textContent = calcResults.bmr.toLocaleString('ar') + ' سعرة';
  document.getElementById('res-tdee').textContent = calcResults.tdee.toLocaleString('ar') + ' سعرة';
  document.getElementById('res-lose').textContent = calcResults.lose.toLocaleString('ar') + ' سعرة';
  document.getElementById('res-maintain').textContent = calcResults.maintain.toLocaleString('ar') + ' سعرة';
  document.getElementById('res-gain').textContent = calcResults.gain.toLocaleString('ar') + ' سعرة';

  document.getElementById('calcResultsBox').style.display = 'block';

  // تحذير المراهقين
  const teenWarn = document.getElementById('teenWarning');
  if (calcResults.status === 'teen') {
    teenWarn.style.display = 'block';
  } else {
    teenWarn.style.display = 'none';
  }
}

// =============================================
// لوحة التحكم - تحديث البيانات
// =============================================
function updateDashboard() {
  // الوزن الحالي والمستهدف
  const currentWeight = profile.weight || '--';
  const targetWeight = profile.target || '--';
  document.getElementById('dc-weight').textContent = currentWeight;
  document.getElementById('dc-target').textContent = targetWeight;

  if (profile.weight && profile.target) {
    const remaining = Math.abs(profile.weight - profile.target).toFixed(1);
    document.getElementById('dc-remaining').textContent = remaining;
  } else {
    document.getElementById('dc-remaining').textContent = '--';
  }

  // السعرات المطلوبة بناء على الهدف
  let required = null;
  if (calcResults.bmr) {
    const goal = profile.goal || 'maintain';
    required = goal === 'lose' ? calcResults.lose : goal === 'gain' ? calcResults.gain : calcResults.maintain;
  }
  document.getElementById('dc-required').textContent = required ? required.toLocaleString('ar') : '--';

  // احتساب ما تم استهلاكه
  const totals = calcDayTotals();
  document.getElementById('dc-consumed').textContent = Math.round(totals.cal).toLocaleString('ar');

  // الفرق
  if (required !== null) {
    const diff = required - Math.round(totals.cal);
    const diffEl = document.getElementById('dc-diff');
    diffEl.textContent = Math.abs(diff).toLocaleString('ar');
    const card = document.getElementById('dc-diff-card');
    if (diff >= 0) {
      card.style.borderColor = 'var(--clr-primary)';
      card.querySelector('.card-label').textContent = 'متبقٍ من الهدف';
    } else {
      card.style.borderColor = 'var(--clr-rose)';
      card.querySelector('.card-label').textContent = 'تجاوزت الهدف بـ';
    }
  } else {
    document.getElementById('dc-diff').textContent = '--';
  }

  // Progress Bar
  if (required !== null && required > 0) {
    const pct = Math.min(100, Math.round((totals.cal / required) * 100));
    document.getElementById('calorieProgressFill').style.width = pct + '%';
    document.getElementById('calorieProgressLabel').textContent = pct + '%';
  }

  // Macros
  document.getElementById('dash-protein').textContent = totals.protein.toFixed(1) + ' جم';
  document.getElementById('dash-carbs').textContent = totals.carbs.toFixed(1) + ' جم';
  document.getElementById('dash-fat').textContent = totals.fat.toFixed(1) + ' جم';

  // Weight summary
  updateWeightSummary();
}

// =============================================
// ملء قوائم اختيار الأطعمة في الوجبات
// =============================================
function populateFoodSelects() {
  const mealIds = ['breakfast', 'lunch', 'dinner', 'snack'];
  mealIds.forEach(meal => {
    const sel = document.getElementById('sel-' + meal);
    if (!sel) return;
    sel.innerHTML = '<option value="">-- اختر الطعام --</option>';
    // تجميع حسب الفئة
    const cats = [...new Set(FOOD_DB.map(f => f.cat))];
    cats.forEach(cat => {
      const group = document.createElement('optgroup');
      group.label = cat;
      FOOD_DB.filter(f => f.cat === cat).forEach(food => {
        const opt = document.createElement('option');
        opt.value = food.name;
        opt.textContent = food.name + ' (' + food.cal + ' سعرة/100جم)';
        group.appendChild(opt);
      });
      sel.appendChild(group);
    });
  });
}

// =============================================
// إضافة طعام إلى وجبة
// =============================================
function addFoodToMeal(meal) {
  const sel = document.getElementById('sel-' + meal);
  const qtyEl = document.getElementById('qty-' + meal);
  const foodName = sel ? sel.value : '';
  const qty = qtyEl ? parseFloat(qtyEl.value) : 0;

  if (!foodName) { showToast('⚠️ اختر طعاماً أولاً'); return; }
  if (!qty || qty <= 0) { showToast('⚠️ أدخل الكمية بالجرام'); return; }

  const food = FOOD_DB.find(f => f.name === foodName);
  if (!food) return;

  const factor = qty / 100;
  const entry = {
    id: Date.now(),
    name: food.name,
    qty: qty,
    cal: food.cal * factor,
    protein: food.protein * factor,
    carbs: food.carbs * factor,
    fat: food.fat * factor
  };

  meals[meal].push(entry);
  saveToStorage();
  renderMealItems(meal);
  updateMealCalBadges();
  updateDayTotals();
  updateDashboard();

  // Reset inputs
  if (sel) sel.value = '';
  if (qtyEl) qtyEl.value = '';

  showToast('✅ تمت إضافة ' + food.name);
}

// =============================================
// عرض عناصر الوجبة
// =============================================
function renderMealItems(meal) {
  const list = document.getElementById('list-' + meal);
  if (!list) return;
  list.innerHTML = '';
  meals[meal].forEach(item => {
    const div = document.createElement('div');
    div.className = 'meal-food-item';
    div.innerHTML = `
      <span class="mfi-name">${item.name} <small style="color:var(--clr-text-muted)">(${item.qty}جم)</small></span>
      <span class="mfi-cal">${Math.round(item.cal)} سعرة</span>
      <button class="btn-danger" onclick="removeFoodFromMeal('${meal}', ${item.id})" title="حذف">✕</button>
    `;
    list.appendChild(div);
  });
}

function renderAllMeals() {
  Object.keys(meals).forEach(meal => renderMealItems(meal));
  updateMealCalBadges();
  updateDayTotals();
}

// =============================================
// حذف طعام من وجبة
// =============================================
function removeFoodFromMeal(meal, id) {
  meals[meal] = meals[meal].filter(i => i.id !== id);
  saveToStorage();
  renderMealItems(meal);
  updateMealCalBadges();
  updateDayTotals();
  updateDashboard();
}

// =============================================
// حساب مجاميع اليوم
// =============================================
function calcDayTotals() {
  let cal = 0, protein = 0, carbs = 0, fat = 0;
  Object.values(meals).forEach(mealArr => {
    mealArr.forEach(item => {
      cal += item.cal;
      protein += item.protein;
      carbs += item.carbs;
      fat += item.fat;
    });
  });
  return { cal, protein, carbs, fat };
}

function updateDayTotals() {
  const t = calcDayTotals();
  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setEl('total-cal-day', Math.round(t.cal).toLocaleString('ar'));
  setEl('total-protein-day', t.protein.toFixed(1) + ' جم');
  setEl('total-carbs-day', t.carbs.toFixed(1) + ' جم');
  setEl('total-fat-day', t.fat.toFixed(1) + ' جم');

  // تحذير السعرات المنخفضة
  const warnEl = document.getElementById('lowCalWarning');
  if (warnEl) {
    const minCal = profile.gender === 'female' ? 1200 : 1500;
    const hasFood = t.cal > 0;
    warnEl.style.display = (hasFood && t.cal < minCal) ? 'block' : 'none';
  }
}

function updateMealCalBadges() {
  Object.keys(meals).forEach(meal => {
    const badge = document.getElementById('cal-' + meal);
    if (!badge) return;
    const total = meals[meal].reduce((s, i) => s + i.cal, 0);
    badge.textContent = Math.round(total).toLocaleString('ar') + ' سعرة';
  });
}

// =============================================
// إعادة تعيين وجبات اليوم
// =============================================
function resetDailyMeals() {
  if (!confirm('هل تريد حذف جميع وجبات اليوم؟')) return;
  meals = { breakfast: [], lunch: [], dinner: [], snack: [] };
  saveToStorage();
  renderAllMeals();
  updateDashboard();
  showToast('🔄 تم إعادة تعيين الوجبات');
}

// =============================================
// قاعدة بيانات الأغذية - عرض وتصفية
// =============================================
function renderFoodDB(filter = '', cat = '') {
  const tbody = document.getElementById('foodDBBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const filtered = FOOD_DB.filter(f => {
    const matchName = filter === '' || f.name.includes(filter);
    const matchCat = cat === '' || f.cat === cat;
    return matchName && matchCat;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--clr-text-muted)">لا توجد نتائج مطابقة</td></tr>';
    return;
  }

  filtered.forEach(food => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${food.name}</strong></td>
      <td><span class="cat-badge">${food.cat}</span></td>
      <td style="font-weight:700;color:var(--clr-primary-dark)">${food.cal}</td>
      <td style="color:var(--clr-blue)">${food.protein}</td>
      <td style="color:var(--clr-orange)">${food.carbs}</td>
      <td style="color:var(--clr-rose)">${food.fat}</td>
    `;
    tbody.appendChild(tr);
  });
}

function filterFoodDB() {
  const search = document.getElementById('foodSearch')?.value.trim() || '';
  const cat = document.getElementById('catFilter')?.value || '';
  renderFoodDB(search, cat);
}

// =============================================
// متابعة الوزن
// =============================================
function initWeightForm() {
  const dateEl = document.getElementById('wt-date');
  if (dateEl) {
    dateEl.value = new Date().toISOString().split('T')[0];
  }
  // تعيين اليوم الحالي
  const dayEl = document.getElementById('wt-day');
  if (dayEl) {
    const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const today = days[new Date().getDay()];
    dayEl.value = today;
  }
}

function addWeightEntry() {
  const day = document.getElementById('wt-day')?.value;
  const date = document.getElementById('wt-date')?.value;
  const val = parseFloat(document.getElementById('wt-val')?.value);
  const notes = document.getElementById('wt-notes')?.value.trim();

  if (!day || !date || !val || val <= 0) {
    showToast('⚠️ يرجى ملء اليوم والتاريخ والوزن');
    return;
  }

  const entry = { id: Date.now(), day, date, weight: val, notes: notes || '' };
  weightHistory.push(entry);
  // ترتيب حسب التاريخ
  weightHistory.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveToStorage();
  renderWeightTable();
  updateWeightSummary();
  updateDashboard();

  // Update profile current weight with latest
  profile.weight = val;
  fillProfileForm();
  saveToStorage();

  document.getElementById('wt-val').value = '';
  document.getElementById('wt-notes').value = '';
  showToast('✅ تمت إضافة قراءة الوزن');
}

function renderWeightTable() {
  const tbody = document.getElementById('weightTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  if (weightHistory.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--clr-text-muted)">لا توجد بيانات وزن بعد</td></tr>';
    return;
  }

  weightHistory.forEach((entry, idx) => {
    const prev = idx > 0 ? weightHistory[idx - 1].weight : null;
    const diff = prev !== null ? (entry.weight - prev).toFixed(1) : '--';
    let diffText = diff;
    let diffClass = '';
    if (diff !== '--') {
      const num = parseFloat(diff);
      if (num > 0) { diffText = '+' + diff + ' كجم'; diffClass = 'diff-positive'; }
      else if (num < 0) { diffText = diff + ' كجم'; diffClass = 'diff-negative'; }
      else { diffText = '0 كجم'; }
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${entry.day}</td>
      <td>${formatDate(entry.date)}</td>
      <td style="font-weight:700">${entry.weight} كجم</td>
      <td class="${diffClass}" style="font-weight:700">${diffText}</td>
      <td style="color:var(--clr-text-muted)">${entry.notes || '—'}</td>
      <td><button class="btn-danger" onclick="deleteWeightEntry(${entry.id})">🗑️ حذف</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteWeightEntry(id) {
  if (!confirm('هل تريد حذف هذه القراءة؟')) return;
  weightHistory = weightHistory.filter(e => e.id !== id);
  saveToStorage();
  renderWeightTable();
  updateWeightSummary();
  updateDashboard();
  showToast('🗑️ تم حذف القراءة');
}

function updateWeightSummary() {
  if (weightHistory.length === 0) {
    ['ws-current', 'ws-diff', 'ws-total', 'ws-togoal'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '--';
    });
    return;
  }

  const latest = weightHistory[weightHistory.length - 1];
  const first = weightHistory[0];

  document.getElementById('ws-current').textContent = latest.weight + ' كجم';

  if (weightHistory.length > 1) {
    const prev = weightHistory[weightHistory.length - 2];
    const diff = (latest.weight - prev.weight).toFixed(1);
    const wsDiff = document.getElementById('ws-diff');
    if (wsDiff) {
      wsDiff.textContent = (diff > 0 ? '+' : '') + diff + ' كجم';
      wsDiff.className = 'ws-val ' + (diff > 0 ? 'diff-positive' : 'diff-negative');
    }
  } else {
    const el = document.getElementById('ws-diff');
    if (el) el.textContent = 'لا يوجد سابق';
  }

  const totalChange = (latest.weight - first.weight).toFixed(1);
  const wsTotal = document.getElementById('ws-total');
  if (wsTotal) {
    wsTotal.textContent = (totalChange > 0 ? '+' : '') + totalChange + ' كجم';
    wsTotal.className = 'ws-val ' + (totalChange > 0 ? 'diff-positive' : 'diff-negative');
  }

  if (profile.target) {
    const toGoal = Math.abs(latest.weight - profile.target).toFixed(1);
    document.getElementById('ws-togoal').textContent = toGoal + ' كجم';
  } else {
    document.getElementById('ws-togoal').textContent = 'لم يُحدد هدف';
  }
}

// =============================================
// تصدير الوزن كـ CSV
// =============================================
function exportWeightCSV() {
  if (weightHistory.length === 0) {
    showToast('⚠️ لا توجد بيانات للتصدير');
    return;
  }
  let csv = 'اليوم,التاريخ,الوزن (كجم),الملاحظات\n';
  weightHistory.forEach(e => {
    csv += `${e.day},${e.date},${e.weight},"${e.notes || ''}"\n`;
  });

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'سجل_الوزن_' + new Date().toLocaleDateString('ar').replace(/\//g, '-') + '.csv';
  a.click();
  URL.revokeObjectURL(url);
  showToast('📥 تم تصدير ملف CSV');
}

// =============================================
// الملاحظات
// =============================================
function saveNotes() {
  dailyNotes = document.getElementById('dailyNotes')?.value || '';
  saveToStorage();
  const alert = document.getElementById('notesAlert');
  if (alert) {
    alert.style.display = 'block';
    alert.style.cssText = 'display:block;background:#dcfce7;border:1.5px solid #22c55e;color:#166534;border-radius:12px;padding:10px 16px;margin-top:14px;font-weight:600;font-size:0.88rem;';
    setTimeout(() => { alert.style.display = 'none'; }, 3000);
  }
  showToast('📝 تم حفظ الملاحظات');
}

function clearNotes() {
  if (!confirm('هل تريد مسح جميع الملاحظات؟')) return;
  dailyNotes = '';
  const el = document.getElementById('dailyNotes');
  if (el) el.value = '';
  saveToStorage();
  showToast('🗑️ تم مسح الملاحظات');
}

// =============================================
// طباعة التقرير
// =============================================
function printReport() {
  const t = calcDayTotals();
  const dateStr = new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const goal = profile.goal === 'lose' ? 'إنقاص الوزن' : profile.goal === 'gain' ? 'زيادة الوزن' : 'الحفاظ على الوزن';
  const required = calcResults.bmr
    ? (profile.goal === 'lose' ? calcResults.lose : profile.goal === 'gain' ? calcResults.gain : calcResults.maintain)
    : '--';

  let mealsHTML = '';
  Object.entries(MEALS_MAP).forEach(([key, label]) => {
    if (meals[key].length === 0) return;
    const mealCal = meals[key].reduce((s, i) => s + i.cal, 0);
    const rows = meals[key].map(i =>
      `<tr><td>${i.name}</td><td>${i.qty}جم</td><td>${Math.round(i.cal)}</td><td>${i.protein.toFixed(1)}</td><td>${i.carbs.toFixed(1)}</td><td>${i.fat.toFixed(1)}</td></tr>`
    ).join('');
    mealsHTML += `
      <h3 style="margin:16px 0 8px;color:#1f6b3a">${label} (${Math.round(mealCal)} سعرة)</h3>
      <table border="1" cellpadding="8" cellspacing="0" style="width:100%;border-collapse:collapse;margin-bottom:12px;font-size:13px">
        <thead style="background:#2d8a4e;color:white"><tr><th>الطعام</th><th>الكمية</th><th>السعرات</th><th>بروتين</th><th>كربو</th><th>دهون</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  });

  const weightRows = weightHistory.slice(-7).map((e, i, arr) => {
    const prev = i > 0 ? arr[i - 1].weight : null;
    const diff = prev !== null ? (e.weight - prev).toFixed(1) : '--';
    return `<tr><td>${e.day}</td><td>${e.date}</td><td>${e.weight}</td><td>${diff !== '--' ? (diff > 0 ? '+' : '') + diff : '--'}</td><td>${e.notes || '—'}</td></tr>`;
  }).join('');

  const printContent = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <title>تقرير الحمية الغذائية</title>
      <style>
        body { font-family: 'Cairo', Arial, sans-serif; direction: rtl; text-align: right; color: #1a2e1e; padding: 20px; }
        h1 { color: #1f6b3a; border-bottom: 3px solid #2d8a4e; padding-bottom: 10px; }
        h2 { color: #2d8a4e; margin: 20px 0 10px; }
        .info-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin: 16px 0; }
        .info-item { background: #edf7f0; padding: 10px; border-radius: 8px; }
        .info-label { font-size: 12px; color: #6b7f6e; }
        .info-val { font-size: 18px; font-weight: 700; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
        th, td { padding: 8px; border: 1px solid #d4e8d9; text-align: right; font-size: 13px; }
        th { background: #2d8a4e; color: white; }
        .total-row { background: #edf7f0; font-weight: 700; }
      </style>
    </head>
    <body>
      <h1>🥗 تقرير الحمية الغذائية</h1>
      <p><strong>التاريخ:</strong> ${dateStr}</p>
      <p><strong>الاسم:</strong> ${profile.name || '--'} | <strong>الهدف:</strong> ${goal}</p>

      <h2>📊 ملخص اليوم</h2>
      <div class="info-grid">
        <div class="info-item"><div class="info-label">السعرات المستهلكة</div><div class="info-val">${Math.round(t.cal)}</div></div>
        <div class="info-item"><div class="info-label">السعرات المطلوبة</div><div class="info-val">${required}</div></div>
        <div class="info-item"><div class="info-label">بروتين</div><div class="info-val">${t.protein.toFixed(1)} جم</div></div>
        <div class="info-item"><div class="info-label">كربوهيدرات</div><div class="info-val">${t.carbs.toFixed(1)} جم</div></div>
        <div class="info-item"><div class="info-label">دهون</div><div class="info-val">${t.fat.toFixed(1)} جم</div></div>
        <div class="info-item"><div class="info-label">الوزن الحالي</div><div class="info-val">${profile.weight || '--'} كجم</div></div>
      </div>

      <h2>🍽️ تفاصيل الوجبات</h2>
      ${mealsHTML || '<p style="color:#6b7f6e">لم يتم إدخال وجبات اليوم</p>'}

      ${weightHistory.length > 0 ? `
      <h2>⚖️ سجل الوزن (آخر 7 قراءات)</h2>
      <table>
        <thead><tr><th>اليوم</th><th>التاريخ</th><th>الوزن</th><th>الفرق</th><th>ملاحظات</th></tr></thead>
        <tbody>${weightRows}</tbody>
      </table>
      ` : ''}

      ${dailyNotes ? `<h2>📝 الملاحظات اليومية</h2><p style="background:#edf7f0;padding:12px;border-radius:8px">${dailyNotes.replace(/\n/g, '<br>')}</p>` : ''}

      <p style="margin-top:30px;font-size:12px;color:#6b7f6e;text-align:center">تم إنشاء هذا التقرير بواسطة تطبيق مخطط الحمية الغذائية</p>
    </body>
    </html>
  `;

  const win = window.open('', '_blank');
  win.document.write(printContent);
  win.document.close();
  win.onload = () => win.print();
}

// =============================================
// أدوات مساعدة
// =============================================
function formatDate(dateStr) {
  if (!dateStr) return '--';
  const d = new Date(dateStr);
  return d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'short', day: 'numeric' });
}

// =============================================
// Toast Notification
// =============================================
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toastMsg');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// =============================================
// الحفظ التلقائي الفوري
// Auto-Save on Every Change
// =============================================

/**
 * يضيف مستمعي أحداث على جميع حقول الملف الشخصي
 * وعلى منطقة الملاحظات، بحيث يتم الحفظ فوراً
 * دون الحاجة إلى الضغط على أي زر.
 */
function initAutoSave() {
  // حقول الملف الشخصي — حفظ عند أي تغيير
  const profileFields = [
    'prof-name', 'prof-age', 'prof-gender', 'prof-weight',
    'prof-target', 'prof-height', 'prof-activity', 'prof-status', 'prof-goal'
  ];

  profileFields.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    // 'input'  → يُطلَق لحظة الكتابة في الحقول النصية/الرقمية
    // 'change' → يُطلَق عند اختيار قيمة من القائمة المنسدلة
    el.addEventListener('input',  autoSaveProfile);
    el.addEventListener('change', autoSaveProfile);
  });

  // منطقة الملاحظات — حفظ لحظة الكتابة
  const notesEl = document.getElementById('dailyNotes');
  if (notesEl) {
    notesEl.addEventListener('input', () => {
      dailyNotes = notesEl.value;
      saveToStorage();
    });
  }
}

/**
 * يقرأ قيم الملف الشخصي من الحقول مباشرةً
 * ويحفظها في localStorage دون أي تحقق إلزامي.
 * يُستدعى تلقائياً عند كل تغيير في الحقل.
 */
function autoSaveProfile() {
  profile.name     = document.getElementById('prof-name')?.value.trim()     || profile.name     || '';
  profile.age      = parseFloat(document.getElementById('prof-age')?.value)  || profile.age      || null;
  profile.gender   = document.getElementById('prof-gender')?.value           || profile.gender   || '';
  profile.weight   = parseFloat(document.getElementById('prof-weight')?.value) || profile.weight || null;
  profile.target   = parseFloat(document.getElementById('prof-target')?.value) || profile.target || null;
  profile.height   = parseFloat(document.getElementById('prof-height')?.value) || profile.height || null;
  profile.activity = document.getElementById('prof-activity')?.value         || profile.activity || '';
  profile.status   = document.getElementById('prof-status')?.value           || profile.status   || 'normal';
  profile.goal     = document.getElementById('prof-goal')?.value             || profile.goal     || 'maintain';

  saveToStorage();
  updateDashboard();   // يُحدِّث الأرقام في لوحة التحكم فوراً
}

// =============================================
// مسح جميع البيانات المحفوظة
// =============================================
function clearAllData() {
  if (!confirm('هل أنت متأكد أنك تريد مسح جميع البيانات المحفوظة؟ لا يمكن التراجع عن هذا الإجراء.')) return;

  // مسح localStorage بالكامل
  ['dp_profile', 'dp_meals', 'dp_weight', 'dp_notes', 'dp_calc'].forEach(k =>
    localStorage.removeItem(k)
  );

  // إعادة تعيين المتغيرات العالمية
  profile       = {};
  meals         = { breakfast: [], lunch: [], dinner: [], snack: [] };
  weightHistory = [];
  dailyNotes    = '';
  calcResults   = {};

  // إعادة تعيين حقول الملف الشخصي
  ['name','age','gender','weight','target','height','activity','status','goal'].forEach(f => {
    const el = document.getElementById('prof-' + f);
    if (el) el.value = '';
  });

  // إعادة تعيين الملاحظات
  const notesEl = document.getElementById('dailyNotes');
  if (notesEl) notesEl.value = '';

  // إعادة رسم الواجهة
  renderAllMeals();
  renderWeightTable();
  updateDayTotals();
  updateDashboard();
  updateGuide();

  // إخفاء نتائج الحسابات
  const calcBox = document.getElementById('calcResultsBox');
  if (calcBox) calcBox.style.display = 'none';

  showToast('🗑️ تم مسح جميع البيانات المحفوظة بنجاح');
}

// =============================================
// تحميل PDF
// =============================================
function downloadPDF() {
  // التحقق من توفر jsPDF
  if (typeof window.jspdf === 'undefined' && typeof window.jsPDF === 'undefined') {
    showToast('⚠️ جاري تحميل مكتبة PDF...');
    setTimeout(downloadPDF, 1500);
    return;
  }

  const { jsPDF } = window.jspdf || window;
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

  // لأن jsPDF الافتراضي لا يدعم الخط العربي نستخدم نص مقلوب مع الخط المدمج
  // وسنبني تقريراً نظيفاً بالنصوص العربية المعكوسة لضمان الظهور الصحيح.
  // الطريقة الأكثر توافقاً: فتح HTML مُعدّ وطباعته كـ PDF من المتصفح
  // لتجنب مشكلة الخطوط، نستخدم طريقة printReport مُحسَّنة بزر الطباعة كـ PDF

  const t = calcDayTotals();
  const dateStr = new Date().toLocaleDateString('ar-SA', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  const goal = profile.goal === 'lose' ? 'إنقاص الوزن'
             : profile.goal === 'gain' ? 'زيادة الوزن'
             : 'الحفاظ على الوزن';
  const required = calcResults.bmr
    ? (profile.goal === 'lose' ? calcResults.lose
     : profile.goal === 'gain' ? calcResults.gain
     : calcResults.maintain)
    : '--';

  let mealsHTML = '';
  Object.entries(MEALS_MAP).forEach(([key, label]) => {
    if (meals[key].length === 0) return;
    const mealCal = meals[key].reduce((s, i) => s + i.cal, 0);
    const rows = meals[key].map(i =>
      `<tr>
        <td style="padding:8px;border:1px solid #d4e8d9">${i.name}</td>
        <td style="padding:8px;border:1px solid #d4e8d9;text-align:center">${i.qty} جم</td>
        <td style="padding:8px;border:1px solid #d4e8d9;text-align:center;font-weight:700;color:#1f6b3a">${Math.round(i.cal)}</td>
        <td style="padding:8px;border:1px solid #d4e8d9;text-align:center;color:#3b82f6">${i.protein.toFixed(1)}</td>
        <td style="padding:8px;border:1px solid #d4e8d9;text-align:center;color:#f97316">${i.carbs.toFixed(1)}</td>
        <td style="padding:8px;border:1px solid #d4e8d9;text-align:center;color:#f43f5e">${i.fat.toFixed(1)}</td>
      </tr>`
    ).join('');
    mealsHTML += `
      <div style="margin-bottom:20px">
        <h3 style="color:#1f6b3a;font-size:15px;margin-bottom:8px;border-right:4px solid #2d8a4e;padding-right:10px">
          ${label} &mdash; إجمالي: ${Math.round(mealCal)} سعرة
        </h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr style="background:#2d8a4e;color:white">
              <th style="padding:8px;border:1px solid #1f6b3a;text-align:right">الطعام</th>
              <th style="padding:8px;border:1px solid #1f6b3a">الكمية</th>
              <th style="padding:8px;border:1px solid #1f6b3a">السعرات</th>
              <th style="padding:8px;border:1px solid #1f6b3a">بروتين (جم)</th>
              <th style="padding:8px;border:1px solid #1f6b3a">كربو (جم)</th>
              <th style="padding:8px;border:1px solid #1f6b3a">دهون (جم)</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
          <tfoot>
            <tr style="background:#edf7f0;font-weight:700">
              <td style="padding:8px;border:1px solid #d4e8d9" colspan="2">الإجمالي</td>
              <td style="padding:8px;border:1px solid #d4e8d9;text-align:center">${Math.round(mealCal)}</td>
              <td style="padding:8px;border:1px solid #d4e8d9;text-align:center">${meals[key].reduce((s,i)=>s+i.protein,0).toFixed(1)}</td>
              <td style="padding:8px;border:1px solid #d4e8d9;text-align:center">${meals[key].reduce((s,i)=>s+i.carbs,0).toFixed(1)}</td>
              <td style="padding:8px;border:1px solid #d4e8d9;text-align:center">${meals[key].reduce((s,i)=>s+i.fat,0).toFixed(1)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    `;
  });

  const weightRows = weightHistory.slice(-10).map((e, i, arr) => {
    const prev = i > 0 ? arr[i - 1].weight : null;
    const diff = prev !== null ? (e.weight - prev).toFixed(1) : '--';
    const diffText = diff !== '--' ? (parseFloat(diff) > 0 ? '+' + diff : diff) + ' كجم' : '--';
    const diffColor = diff !== '--' ? (parseFloat(diff) > 0 ? '#f43f5e' : '#2d8a4e') : '#6b7f6e';
    return `<tr>
      <td style="padding:7px 10px;border:1px solid #d4e8d9">${e.day}</td>
      <td style="padding:7px 10px;border:1px solid #d4e8d9">${e.date}</td>
      <td style="padding:7px 10px;border:1px solid #d4e8d9;font-weight:700">${e.weight} كجم</td>
      <td style="padding:7px 10px;border:1px solid #d4e8d9;color:${diffColor};font-weight:700">${diffText}</td>
      <td style="padding:7px 10px;border:1px solid #d4e8d9;color:#6b7f6e">${e.notes || '—'}</td>
    </tr>`;
  }).join('');

  const htmlContent = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>تقرير الحمية الغذائية - ${dateStr}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Cairo', 'Segoe UI', Arial, sans-serif;
      direction: rtl;
      text-align: right;
      color: #1a2e1e;
      background: #f8faf8;
      padding: 0;
      font-size: 14px;
    }
    .page {
      max-width: 210mm;
      margin: 0 auto;
      background: white;
      padding: 28px 36px;
      min-height: 297mm;
    }
    .header {
      background: linear-gradient(135deg, #1f6b3a, #2d8a4e, #3fad65);
      color: white;
      padding: 24px 28px;
      border-radius: 16px;
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .header-icon { font-size: 3rem; }
    .header-title { font-size: 1.7rem; font-weight: 900; }
    .header-sub { font-size: 0.85rem; opacity: 0.85; margin-top: 4px; }
    .section {
      margin-bottom: 28px;
      page-break-inside: avoid;
    }
    .section-title {
      font-size: 15px;
      font-weight: 900;
      color: #1f6b3a;
      margin-bottom: 14px;
      padding-bottom: 8px;
      border-bottom: 2px solid #2d8a4e;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .info-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 4px;
    }
    .info-item {
      background: #edf7f0;
      border: 1.5px solid #d4e8d9;
      border-radius: 12px;
      padding: 14px 16px;
    }
    .info-label { font-size: 11px; color: #6b7f6e; font-weight: 600; margin-bottom: 4px; }
    .info-val { font-size: 1.3rem; font-weight: 900; color: #1f6b3a; }
    .info-val.blue { color: #3b82f6; }
    .info-val.orange { color: #f97316; }
    .info-val.rose { color: #f43f5e; }
    .info-val.purple { color: #8b5cf6; }
    .highlight-box {
      background: linear-gradient(135deg, #edf7f0, #d1fae5);
      border: 2px solid #2d8a4e;
      border-radius: 14px;
      padding: 16px 20px;
      margin-bottom: 20px;
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
    }
    .hl-item { display: flex; flex-direction: column; gap: 3px; }
    .hl-label { font-size: 11px; color: #6b7f6e; font-weight: 600; }
    .hl-val { font-size: 1.1rem; font-weight: 900; color: #1f6b3a; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th { background: #2d8a4e; color: white; padding: 9px 10px; text-align: right; border: 1px solid #1f6b3a; font-weight: 700; }
    td { padding: 7px 10px; border: 1px solid #d4e8d9; }
    tr:nth-child(even) { background: #f8fdf9; }
    .empty-msg { color: #6b7f6e; font-style: italic; font-size: 13px; padding: 12px 0; }
    .footer {
      margin-top: 40px;
      text-align: center;
      font-size: 11px;
      color: #6b7f6e;
      border-top: 1.5px solid #d4e8d9;
      padding-top: 14px;
    }
    @media print {
      body { background: white; }
      .page { padding: 20px 28px; }
      @page { margin: 15mm; size: A4; }
    }
  </style>
</head>
<body>
<div class="page">

  <!-- Header -->
  <div class="header">
    <div class="header-icon">🥗</div>
    <div>
      <div class="header-title">تقرير الحمية الغذائية</div>
      <div class="header-sub">📅 ${dateStr}</div>
      ${profile.name ? `<div class="header-sub" style="margin-top:3px">👤 ${profile.name} &nbsp;|&nbsp; 🎯 ${goal}</div>` : ''}
    </div>
  </div>

  <!-- Highlight bar: Weight & Target -->
  <div class="highlight-box">
    <div class="hl-item">
      <span class="hl-label">⚖️ الوزن الحالي</span>
      <span class="hl-val">${profile.weight ? profile.weight + ' كجم' : '--'}</span>
    </div>
    <div class="hl-item">
      <span class="hl-label">🏆 الوزن المستهدف</span>
      <span class="hl-val">${profile.target ? profile.target + ' كجم' : '--'}</span>
    </div>
    ${profile.weight && profile.target ? `
    <div class="hl-item">
      <span class="hl-label">📏 المتبقي للهدف</span>
      <span class="hl-val" style="color:#f43f5e">${Math.abs(profile.weight - profile.target).toFixed(1)} كجم</span>
    </div>` : ''}
    <div class="hl-item">
      <span class="hl-label">🔥 السعرات المستهلكة اليوم</span>
      <span class="hl-val" style="color:#f97316">${Math.round(t.cal).toLocaleString('ar')}</span>
    </div>
    <div class="hl-item">
      <span class="hl-label">🎯 السعرات المطلوبة</span>
      <span class="hl-val">${required !== '--' ? Number(required).toLocaleString('ar') : '--'}</span>
    </div>
  </div>

  <!-- Macros Summary -->
  <div class="section">
    <div class="section-title">📊 ملخص العناصر الغذائية اليوم</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">إجمالي السعرات الحرارية</div>
        <div class="info-val">${Math.round(t.cal).toLocaleString('ar')} <small style="font-size:0.7rem;font-weight:600;color:#6b7f6e">سعرة</small></div>
      </div>
      <div class="info-item">
        <div class="info-label">البروتين</div>
        <div class="info-val blue">${t.protein.toFixed(1)} <small style="font-size:0.7rem;font-weight:600;color:#6b7f6e">جم</small></div>
      </div>
      <div class="info-item">
        <div class="info-label">الكربوهيدرات</div>
        <div class="info-val orange">${t.carbs.toFixed(1)} <small style="font-size:0.7rem;font-weight:600;color:#6b7f6e">جم</small></div>
      </div>
      <div class="info-item">
        <div class="info-label">الدهون</div>
        <div class="info-val rose">${t.fat.toFixed(1)} <small style="font-size:0.7rem;font-weight:600;color:#6b7f6e">جم</small></div>
      </div>
      ${calcResults.bmr ? `
      <div class="info-item">
        <div class="info-label">معدل الأيض الأساسي (BMR)</div>
        <div class="info-val purple">${calcResults.bmr.toLocaleString('ar')} <small style="font-size:0.7rem;font-weight:600;color:#6b7f6e">سعرة</small></div>
      </div>
      <div class="info-item">
        <div class="info-label">إجمالي استهلاك الطاقة (TDEE)</div>
        <div class="info-val" style="color:#14b8a6">${calcResults.tdee.toLocaleString('ar')} <small style="font-size:0.7rem;font-weight:600;color:#6b7f6e">سعرة</small></div>
      </div>` : ''}
    </div>
  </div>

  <!-- Meals Details -->
  <div class="section">
    <div class="section-title">🍽️ تفاصيل الوجبات</div>
    ${mealsHTML || '<p class="empty-msg">لم يتم إدخال أي وجبات اليوم.</p>'}
  </div>

  ${weightHistory.length > 0 ? `
  <!-- Weight History -->
  <div class="section">
    <div class="section-title">⚖️ سجل الوزن (آخر 10 قراءات)</div>
    <table>
      <thead>
        <tr>
          <th>اليوم</th>
          <th>التاريخ</th>
          <th>الوزن</th>
          <th>الفرق</th>
          <th>ملاحظات</th>
        </tr>
      </thead>
      <tbody>${weightRows}</tbody>
    </table>
  </div>` : ''}

  ${dailyNotes ? `
  <!-- Daily Notes -->
  <div class="section">
    <div class="section-title">📝 الملاحظات اليومية</div>
    <div style="background:#edf7f0;border:1.5px solid #d4e8d9;border-radius:12px;padding:16px 18px;font-size:13px;line-height:1.8;white-space:pre-wrap">${dailyNotes}</div>
  </div>` : ''}

  <div class="footer">
    تم إنشاء هذا التقرير بواسطة <strong>مخطط الحمية الغذائية</strong> &mdash; ${dateStr}
  </div>
</div>

<script>
  window.onload = function() {
    document.title = 'تقرير الحمية الغذائية';
    window.print();
  };
<\/script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=900,height=700');
  if (!win) {
    showToast('⚠️ يرجى السماح بالنوافذ المنبثقة لتحميل التقرير');
    return;
  }
  win.document.write(htmlContent);
  win.document.close();
  showToast('📄 جاري فتح التقرير — اختر "حفظ كـ PDF" عند الطباعة');
}

// =============================================
// دليل السعرات وهدف الوزن - المنطق الكامل
// Weight Loss Guide - Complete Logic
// =============================================

/**
 * الثوابت المستخدمة في الحسابات
 * 7700 سعرة ≈ 1 كجم دهون
 */
const CAL_PER_KG = 7700;

const DEFICIT_LEVELS = [
  { key: 'maintain', label: 'الحفاظ على الوزن', deficit: 0,   badge: 'dt-b-maintain', icon: '⚖️' },
  { key: 'light',    label: 'نزول خفيف',         deficit: 300, badge: 'dt-b-light',   icon: '🐢' },
  { key: 'medium',   label: 'نزول متوسط',        deficit: 500, badge: 'dt-b-medium',  icon: '🚶' },
  { key: 'fast',     label: 'نزول سريع',          deficit: 750, badge: 'dt-b-fast',   icon: '🏃' },
];

/**
 * تحديث قسم الدليل بالكامل
 * يُستدعى عند حساب السعرات أو تغيير الوجبات
 */
function updateGuide() {
  const noData   = document.getElementById('guideNoData');
  const content  = document.getElementById('guideContent');

  // إذا لم يتم حساب BMR بعد، أظهر رسالة التنبيه
  if (!calcResults.bmr || !calcResults.tdee) {
    if (noData)  noData.style.display  = 'block';
    if (content) content.style.display = 'none';
    return;
  }

  if (noData)  noData.style.display  = 'none';
  if (content) content.style.display = 'block';

  renderGoalCards();
  renderDeficitTable();
  renderTimeline();
  renderSafetyWarnings();
  renderMealComparison();
  renderGuidePBars();
}

// --- 1. بطاقات أهداف السعرات ------------------------------------------
function renderGoalCards() {
  const tdee = calcResults.tdee;

  const ids = {
    maintain: 'gc-maintain',
    light:    'gc-light',
    medium:   'gc-medium',
    fast:     'gc-fast',
    gain:     'gc-gain',
  };

  const values = {
    maintain: tdee,
    light:    tdee - 300,
    medium:   tdee - 500,
    fast:     tdee - 750,
    gain:     tdee + 300,
  };

  // تطبيق الحد الأدنى للسلامة
  const minCal = (profile.gender === 'female') ? 1200 : 1500;

  Object.entries(ids).forEach(([key, elId]) => {
    const el = document.getElementById(elId);
    if (!el) return;
    let cal = Math.max(values[key], minCal);
    el.textContent = cal.toLocaleString('ar') + ' سعرة';
  });
}

// --- 2. جدول العجز الحراري والوزن المتوقع --------------------------------
function renderDeficitTable() {
  const tbody = document.getElementById('deficitTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const tdee   = calcResults.tdee;
  const minCal = (profile.gender === 'female') ? 1200 : 1500;

  DEFICIT_LEVELS.forEach(level => {
    const dailyCal   = Math.max(tdee - level.deficit, minCal);
    const weekCal    = dailyCal;
    const weekDeficit = level.deficit * 7;
    const kgPerWeek  = (level.deficit / CAL_PER_KG).toFixed(2);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="dt-badge ${level.badge}">${level.icon} ${level.label}</span></td>
      <td style="font-weight:700">${level.deficit > 0 ? level.deficit.toLocaleString('ar') + ' سعرة' : '—'}</td>
      <td>${level.deficit > 0 ? weekDeficit.toLocaleString('ar') + ' سعرة' : '—'}</td>
      <td style="font-weight:700;color:var(--clr-primary-dark)">${level.deficit > 0 ? '≈ ' + kgPerWeek + ' كجم' : 'لا تغيير'}</td>
      <td style="font-weight:900;color:var(--clr-primary)">${dailyCal.toLocaleString('ar')} سعرة</td>
    `;
    tbody.appendChild(tr);
  });
}

// --- 3. جدول التوقيت للوصول للوزن المستهدف --------------------------------
function renderTimeline() {
  const infoBar       = document.getElementById('wtInfoBar');
  const timelineCards = document.getElementById('timelineCards');
  if (!infoBar || !timelineCards) return;

  const current = profile.weight;
  const target  = profile.target;

  if (!current || !target) {
    infoBar.innerHTML       = '<p style="color:var(--clr-text-muted);font-size:0.9rem">لم يتم تحديد الوزن الحالي أو المستهدف في الملف الشخصي.</p>';
    timelineCards.innerHTML = '';
    return;
  }

  const diff    = Math.abs(current - target);
  const isLoss  = current > target;
  const diffDir = isLoss ? 'تحتاج لإنقاص' : 'تحتاج لزيادة';

  // Info bar
  infoBar.innerHTML = `
    <div class="wib-item">
      <span class="wib-label">الوزن الحالي</span>
      <span class="wib-val">${current} كجم</span>
    </div>
    <div class="wib-item">
      <span class="wib-label">الوزن المستهدف</span>
      <span class="wib-val">${target} كجم</span>
    </div>
    <div class="wib-item">
      <span class="wib-label">الفرق</span>
      <span class="wib-val" style="color:var(--clr-rose)">${diff.toFixed(1)} كجم</span>
    </div>
    <div class="wib-item">
      <span class="wib-label">الاتجاه</span>
      <span class="wib-val">${diffDir}</span>
    </div>
  `;

  // Timeline cards (3 deficit levels for loss, skip for gain)
  timelineCards.innerHTML = '';

  const timeLevels = isLoss
    ? [
        { label: 'نزول خفيف',  deficit: 300, cls: 'tc-light'  },
        { label: 'نزول متوسط', deficit: 500, cls: 'tc-medium' },
        { label: 'نزول سريع',  deficit: 750, cls: 'tc-fast'   },
      ]
    : [
        { label: 'زيادة تدريجية', deficit: -300, cls: 'tc-light'  },
      ];

  const minCal = (profile.gender === 'female') ? 1200 : 1500;

  timeLevels.forEach(lv => {
    const tdee    = calcResults.tdee;
    const cal     = isLoss
      ? Math.max(tdee - lv.deficit, minCal)
      : tdee + Math.abs(lv.deficit);

    // تقدير الأيام والأسابيع
    // الكيلوجرامات المطلوبة × 7700 ÷ العجز اليومي = الأيام
    const estimatedDays  = Math.round((diff * CAL_PER_KG) / Math.abs(lv.deficit));
    const estimatedWeeks = Math.ceil(estimatedDays / 7);

    const card = document.createElement('div');
    card.className = `tc-card ${lv.cls}`;
    card.innerHTML = `
      <div class="tc-title">${lv.label}</div>
      <div class="tc-weeks">${estimatedWeeks}</div>
      <div class="tc-weeks-label">أسبوع تقريباً</div>
      <div class="tc-days">≈ ${estimatedDays.toLocaleString('ar')} يوم</div>
      <div style="margin-top:8px;font-size:0.75rem;color:var(--clr-text-muted)">
        بعجز ${Math.abs(lv.deficit)} سعرة / يوم
      </div>
    `;
    timelineCards.appendChild(card);
  });

  // Note about formula
  const note = document.createElement('div');
  note.style.cssText = 'grid-column:1/-1;font-size:0.8rem;color:var(--clr-text-muted);background:var(--clr-primary-bg);padding:10px 14px;border-radius:var(--radius-md);font-weight:600;';
  note.textContent = `المعادلة: ${diff.toFixed(1)} كجم × 7700 ÷ العجز اليومي = عدد الأيام المقدَّر`;
  timelineCards.appendChild(note);
}

// --- 4. تحذيرات السلامة -----------------------------------------------
function renderSafetyWarnings() {
  const container = document.getElementById('safetyWarnings');
  if (!container) return;
  container.innerHTML = '';

  const warnings = [];
  const minCal   = profile.gender === 'female' ? 1200 : 1500;
  const tdee     = calcResults.tdee || 0;
  const status   = profile.status;
  const gender   = profile.gender;

  // تحذير الحد الأدنى للسعرات - نزول سريع
  const fastCal = tdee - 750;
  if (fastCal < minCal) {
    warnings.push({
      cls:  'sw-danger',
      icon: '🚫',
      text: `النزول السريع (عجز 750 سعرة) سيجعل سعراتك ${fastCal} سعرة، وهو أقل من الحد الأدنى الموصى به (${minCal} سعرة). يُنصح باختيار نزول متوسط أو خفيف.`
    });
  }

  // تحذير النزول المتوسط
  const medCal = tdee - 500;
  if (medCal < minCal && fastCal >= minCal) {
    warnings.push({
      cls:  'sw-warning',
      icon: '⚠️',
      text: `النزول المتوسط (عجز 500 سعرة) قد يقترب من الحد الأدنى الآمن للسعرات (${minCal} سعرة).`
    });
  }

  // تحذير الحد الأدنى المطلق
  if (gender === 'female') {
    warnings.push({
      cls:  'sw-info',
      icon: 'ℹ️',
      text: 'الحد الأدنى الموصى به للنساء البالغات هو 1200 سعرة حرارية يومياً للحفاظ على وظائف الجسم الحيوية.'
    });
  } else if (gender === 'male') {
    warnings.push({
      cls:  'sw-info',
      icon: 'ℹ️',
      text: 'الحد الأدنى الموصى به للرجال البالغين هو 1500 سعرة حرارية يومياً للحفاظ على الصحة العامة.'
    });
  }

  // تحذير المرضعة
  if (status === 'breastfeeding') {
    warnings.push({
      cls:  'sw-warning',
      icon: '🤱',
      text: 'لا يُنصح بعجز كبير أثناء الرضاعة الطبيعية. يُفضَّل عجز خفيف فقط (200-300 سعرة) مع استشارة طبيب. الأولوية لصحة الأم والطفل.'
    });
  }

  // تحذير المراهق
  if (status === 'teen') {
    warnings.push({
      cls:  'sw-danger',
      icon: '👩‍⚕️',
      text: 'يجب أن يكون أي نظام غذائي للمراهقين تحت إشراف طبيب أو أخصائي تغذية معتمد. تقييد السعرات بدون إشراف قد يضر بالنمو والصحة العامة.'
    });
  }

  // إذا لا توجد تحذيرات خطيرة
  if (warnings.filter(w => w.cls === 'sw-danger').length === 0) {
    warnings.unshift({
      cls:  'sw-all-good',
      icon: '✅',
      text: 'بناءً على بياناتك، يمكنك اتباع أي مستوى نزول وزن مع الالتزام بالحد الأدنى المذكور. استشر طبيبك دائماً قبل البدء بأي نظام غذائي.'
    });
  }

  warnings.forEach(w => {
    const div = document.createElement('div');
    div.className = `safety-warn-item ${w.cls}`;
    div.innerHTML = `<span class="sw-icon">${w.icon}</span><span>${w.text}</span>`;
    container.appendChild(div);
  });
}

// --- 5. مقارنة الوجبات بالهدف -----------------------------------------
function renderMealComparison() {
  if (!calcResults.bmr) return;

  const totals   = calcDayTotals();
  const consumed = Math.round(totals.cal);
  const goal     = profile.goal || 'maintain';
  const required = goal === 'lose'
    ? calcResults.lose
    : goal === 'gain'
      ? calcResults.gain
      : calcResults.maintain;

  const remain = Math.max(0, required - consumed);
  const over   = Math.max(0, consumed - required);

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setTxt('mc-required', required.toLocaleString('ar') + ' سعرة');
  setTxt('mc-consumed', consumed.toLocaleString('ar') + ' سعرة');
  setTxt('mc-remain',   remain > 0 ? remain.toLocaleString('ar') + ' سعرة' : 'وصلت للهدف ✅');
  setTxt('mc-over',     over   > 0 ? over.toLocaleString('ar')   + ' سعرة' : '—');

  // حالة اليوم
  const statusEl = document.getElementById('mc-status');
  if (statusEl) {
    if (consumed === 0) {
      statusEl.textContent = '📋 لم يتم إدخال وجبات اليوم بعد';
      statusEl.className = 'mc-status mcs-nodata';
    } else {
      const pct = consumed / required;
      if (pct >= 0.9 && pct <= 1.05) {
        statusEl.textContent = '🏆 ممتاز! أنت في نطاق هدفك اليومي';
        statusEl.className = 'mc-status mcs-excellent';
      } else if (pct < 0.9) {
        statusEl.textContent = `📉 أقل من المطلوب — تبقى ${remain.toLocaleString('ar')} سعرة`;
        statusEl.className = 'mc-status mcs-low';
      } else {
        statusEl.textContent = `📈 أعلى من المطلوب — تجاوزت الهدف بـ ${over.toLocaleString('ar')} سعرة`;
        statusEl.className = 'mc-status mcs-over';
      }
    }
  }
}

// --- 6. أشرطة التقدم البصري -------------------------------------------
function renderGuidePBars() {
  if (!calcResults.bmr) return;

  const goal     = profile.goal || 'maintain';
  const required = goal === 'lose'
    ? calcResults.lose
    : goal === 'gain'
      ? calcResults.gain
      : calcResults.maintain;

  const totals   = calcDayTotals();
  const consumed = Math.round(totals.cal);

  // --- شريط السعرات اليومية ---
  const calPct = required > 0
    ? Math.min(100, Math.round((consumed / required) * 100))
    : 0;

  const calFill = document.getElementById('pg-cal-fill');
  const calPctEl = document.getElementById('pg-cal-pct');
  const calFoot  = document.getElementById('pg-cal-foot');

  if (calFill)  calFill.style.width = calPct + '%';
  if (calPctEl) calPctEl.textContent = calPct + '%';
  if (calFoot)  calFoot.textContent =
    `${consumed.toLocaleString('ar')} من ${required.toLocaleString('ar')} سعرة`;

  // تغيير لون شريط السعرات بحسب الحالة
  if (calFill) {
    if (calPct > 105) {
      calFill.style.background = 'linear-gradient(90deg, var(--clr-rose), #f87171)';
    } else if (calPct >= 90) {
      calFill.style.background = 'linear-gradient(90deg, var(--clr-primary), #86efac)';
    } else {
      calFill.style.background = 'linear-gradient(90deg, var(--clr-blue), #93c5fd)';
    }
  }

  // --- شريط هدف الوزن ---
  const current = profile.weight;
  const target  = profile.target;

  if (current && target) {
    // نحتاج نقطة البداية: آخر وزن في التاريخ أو الوزن الأصلي
    const startWeight = weightHistory.length >= 2
      ? weightHistory[0].weight
      : current;

    const totalNeeded  = Math.abs(startWeight - target);
    const alreadyDone  = Math.abs(startWeight - current);
    const wtPct        = totalNeeded > 0
      ? Math.min(100, Math.round((alreadyDone / totalNeeded) * 100))
      : 100;

    const wtFill  = document.getElementById('pg-wt-fill');
    const wtPctEl = document.getElementById('pg-wt-pct');
    const wtFoot  = document.getElementById('pg-wt-foot');

    if (wtFill)  wtFill.style.width = wtPct + '%';
    if (wtPctEl) wtPctEl.textContent = wtPct + '%';
    if (wtFoot)  wtFoot.textContent =
      `${alreadyDone.toFixed(1)} كجم تم تغييرها من أصل ${totalNeeded.toFixed(1)} كجم — الوزن الحالي: ${current} كجم`;
  }

  // --- شريط النزول الأسبوعي ---
  if (weightHistory.length >= 2) {
    // آخر 7 أيام من السجل
    const now   = Date.now();
    const week  = 7 * 24 * 60 * 60 * 1000;
    const recent = weightHistory.filter(e => (now - new Date(e.date).getTime()) <= week);

    if (recent.length >= 2) {
      const oldestRecent = recent[0].weight;
      const latestRecent = recent[recent.length - 1].weight;
      const weekChange   = Math.abs(oldestRecent - latestRecent).toFixed(2);

      // هدف الأسبوع بناءً على العجز المختار (نزول متوسط = 0.45 كجم)
      const weekTarget = goal === 'lose' ? 0.45 : 0.27;
      const weekPct    = weekTarget > 0
        ? Math.min(100, Math.round((weekChange / weekTarget) * 100))
        : 0;

      const wkFill  = document.getElementById('pg-week-fill');
      const wkPctEl = document.getElementById('pg-week-pct');
      const wkFoot  = document.getElementById('pg-week-foot');

      if (wkFill)  wkFill.style.width = weekPct + '%';
      if (wkPctEl) wkPctEl.textContent = weekPct + '%';
      if (wkFoot)  wkFoot.textContent =
        `تغير ${weekChange} كجم هذا الأسبوع من هدف ${weekTarget} كجم`;
    } else {
      const wkFoot = document.getElementById('pg-week-foot');
      if (wkFoot) wkFoot.textContent = 'تحتاج قراءتَي وزن على الأقل في آخر 7 أيام';
    }
  } else {
    const wkFoot = document.getElementById('pg-week-foot');
    if (wkFoot) wkFoot.textContent = 'أضف قراءات وزن أسبوعية لعرض هذا التقدم';
  }
}

// =============================================
// ربط تحديث الدليل بباقي الوظائف
// Hook guide update into existing flow
// =============================================

/**
 * نعيد تعريف displayCalcResults لتشمل تحديث الدليل
 */
const _origDisplayCalcResults = displayCalcResults;
displayCalcResults = function() {
  _origDisplayCalcResults();
  updateGuide();
};

/**
 * نعيد تعريف updateDashboard لتشمل تحديث الدليل
 */
const _origUpdateDashboard = updateDashboard;
updateDashboard = function() {
  _origUpdateDashboard();
  updateGuide();
};

// تهيئة الدليل عند الضغط على تبويبه
document.addEventListener('DOMContentLoaded', () => {
  const guideBtn = document.getElementById('nav-guide');
  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      updateGuide();
    });
  }
});

