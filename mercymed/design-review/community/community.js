"use strict";

const copy = {
  "ru": {
    "title": "MercyMed — семейная клиника в Бишкеке",
    "skip": "К содержанию",
    "brand": "Семейная клиника",
    "place": "Бишкек, Кыргызстан",
    "home": "MercyMed — на главную",
    "services": "Услуги",
    "team": "Команда",
    "about": "О клинике",
    "contact": "Контакты",
    "book": "Запись на приём",
    "menu": "Меню",
    "langs": "Язык сайта",
    "nav": "Основное меню",
    "intro": "Международная семейная клиника",
    "hero1": "Врачи",
    "hero2": "для всей семьи",
    "sub": "В MercyMed врачи из Кыргызстана и других стран вместе принимают детей и взрослых. Начните с консультации, даже если пока не знаете, к кому обратиться.",
    "explore": "Познакомиться с командой",
    "prev": "Предыдущий врач",
    "next": "Следующий врач",
    "finder": "С чем мы поможем",
    "findlead": "Выберите, что привело вас в клинику. Внутри каждого раздела — несколько примеров, с чем можно обратиться.",
    "allservices": "Все услуги",
    "service1": "Мне нужен семейный врач",
    "service1t": "Семейная медицина и профилактика",
    "service1d": "Семейный врач обсудит ваши жалобы, поможет с профилактическим осмотром и объяснит, нужны ли дополнительные обследования.",
    "service2": "Хочу привести ребёнка",
    "service2t": "Педиатрия",
    "service2d": "Педиатр принимает детей и подростков. На консультации можно обсудить самочувствие ребёнка и ваши вопросы о его здоровье.",
    "service3": "Хочу обсудить женское здоровье",
    "service3t": "Гинекология",
    "service3d": "К гинекологу можно обратиться за консультацией по вопросам женского здоровья.",
    "service4": "Мне нужно обследование",
    "service4t": "Диагностика и анализы",
    "service4d": "В клинике доступны УЗИ, ЭКГ, проверка зрения и слуха, лабораторные анализы. Начните с консультации врача, чтобы выбрать подходящее исследование.",
    "outtag": "Выездные клиники",
    "outtitle": "Когда врач приезжает к пациенту",
    "outtext": "Команда MercyMed выезжает в регионы Кыргызстана и проводит консультации для людей, которым трудно добраться до врача. Выездная работа началась ещё до открытия клиники в Бишкеке.",
    "outlink": "О выездных клиниках",
    "outalt": "Команда выездной клиники во время встречи с жителями",
    "visit": "Перед первым визитом",
    "where": "Где нас найти",
    "whered": "Клиника находится в микрорайоне Тунгуч, рядом с «Аю Гранд». Подробности уточните в регистратуре.",
    "wherel": "Контакты клиники",
    "langq": "На каком языке проходит приём?",
    "langd": "Язык консультации зависит от врача. При записи укажите, на каком языке вам удобно говорить.",
    "langl": "Обсудить с регистратурой",
    "init": "Как записаться?",
    "initd": "Реальное время приёма подтверждает регистратура. На сайте можно посмотреть, как устроен запрос на запись.",
    "initl": "Посмотреть демо",
    "social": "Instagram клиники",
    "footer": "Семейная клиника в Бишкеке",
    "demo": "Учебная версия · Запись в деморежиме",
    "medical": "Медицинские переводы ожидают проверки клиникой.",
    "caption": "Команда MercyMed",
    "doctors": [
      [
        "Ирина Пак",
        "Педиатрия и семейная медицина"
      ],
      [
        "Нэнси Яу",
        "Педиатрия"
      ],
      [
        "Симбат Садырбаева",
        "Гинекология"
      ]
    ]
  },
  "ky": {
    "title": "MercyMed — Бишкектеги үй-бүлөлүк клиника",
    "skip": "Мазмунга өтүү",
    "brand": "Үй-бүлөлүк клиника",
    "place": "Бишкек, Кыргызстан",
    "home": "MercyMed — башкы бет",
    "services": "Кызматтар",
    "team": "Команда",
    "about": "Клиника жөнүндө",
    "contact": "Байланыш",
    "book": "Кабыл алууга жазылуу",
    "menu": "Меню",
    "langs": "Сайттын тили",
    "nav": "Негизги меню",
    "intro": "Эл аралык үй-бүлөлүк клиника",
    "hero1": "Бүт үй-бүлө",
    "hero2": "үчүн дарыгерлер",
    "sub": "MercyMed клиникасында Кыргызстандан жана башка өлкөлөрдөн келген дарыгерлер балдарды жана чоңдорду кабыл алышат. Кимге кайрылууну билбей турсаңыз, кеңеш алуудан баштаңыз.",
    "explore": "Команда менен таанышуу",
    "prev": "Мурунку дарыгер",
    "next": "Кийинки дарыгер",
    "finder": "Сизге кантип жардам беребиз?",
    "findlead": "Клиникага кайрылууңуздун себебин тандаңыз. Ар бир бөлүмдө кайсы суроолор менен кайрылсаңыз болору жазылган.",
    "allservices": "Бардык кызматтар",
    "service1": "Мага үй-бүлөлүк дарыгер керек",
    "service1t": "Үй-бүлөлүк медицина жана алдын алуу",
    "service1d": "Үй-бүлөлүк дарыгер даттанууларыңызды угуп, алдын ала текшерүү жүргүзөт жана кошумча текшерүү керектелсе, аны түшүндүрүп берет.",
    "service2": "Баламды дарыгерге көрсөткүм келет",
    "service2t": "Педиатрия",
    "service2d": "Педиатр балдарды жана өспүрүмдөрдү кабыл алат. Кабыл алууда балаңыздын абалын талкуулап, ден соолугу тууралуу суроолоруңузду берсеңиз болот.",
    "service3": "Аялдардын ден соолугу боюнча кеңеш керек",
    "service3t": "Гинекология",
    "service3d": "Аялдардын ден соолугуна байланыштуу суроолор боюнча гинекологго кайрылсаңыз болот.",
    "service4": "Текшерүүдөн өтүшүм керек",
    "service4t": "Диагностика жана анализдер",
    "service4d": "Клиникада УЗИ, ЭКГ, көрүүнү жана угууну текшерүү, лабораториялык анализдер бар. Кайсы текшерүү керектигин дарыгер менен талкуулаңыз.",
    "outtag": "Көчмө клиникалар",
    "outtitle": "Дарыгер бейтапка барганда",
    "outtext": "MercyMed командасы Кыргызстандын аймактарына барып, дарыгерге жетүүсү кыйын болгон адамдарга кеңеш берет. Көчмө кызмат Бишкектеги клиника ачылганга чейин эле башталган.",
    "outlink": "Көчмө клиникалар жөнүндө",
    "outalt": "Көчмө клиниканын командасы аймактын тургундары менен жолугушууда",
    "visit": "Биринчи кабыл алууга чейин",
    "where": "Бизди кайдан табасыз?",
    "whered": "Клиника Тунгуч кичирайонунда, «Аю Грандга» жакын жайгашкан. Жолду каттоо бөлүмүнөн тактаңыз.",
    "wherel": "Клиниканын байланыштары",
    "langq": "Кабыл алуу кайсы тилде өтөт?",
    "langd": "Кеңеш берүүнүн тили дарыгерге жараша болот. Жазылганда кайсы тилде сүйлөшүү ыңгайлуу экенин айтыңыз.",
    "langl": "Каттоо бөлүмүнө кайрылуу",
    "init": "Кантип жазылам?",
    "initd": "Кабыл алуунун так убактысын каттоо бөлүмү ырастайт. Сайттан суроо-талап кантип берилерин көрө аласыз.",
    "initl": "Демону көрүү",
    "social": "Клиниканын Instagram барагы",
    "footer": "Бишкектеги үй-бүлөлүк клиника",
    "demo": "Окуу версиясы · Демо жазылуу",
    "medical": "Медициналык котормолор клиниканын текшерүүсүн күтөт.",
    "caption": "MercyMed командасы",
    "doctors": [
      [
        "Ирина Пак",
        "Педиатрия жана үй-бүлөлүк медицина"
      ],
      [
        "Нэнси Яу",
        "Педиатрия"
      ],
      [
        "Симбат Садырбаева",
        "Гинекология"
      ]
    ]
  },
  "en": {
    "title": "MercyMed — Family clinic in Bishkek",
    "skip": "Skip to content",
    "brand": "Family clinic",
    "place": "Bishkek, Kyrgyzstan",
    "home": "MercyMed home",
    "services": "Services",
    "team": "Our team",
    "about": "About",
    "contact": "Contact",
    "book": "Request a visit",
    "menu": "Menu",
    "langs": "Site language",
    "nav": "Main navigation",
    "intro": "International family clinic",
    "hero1": "Doctors for",
    "hero2": "the whole family",
    "sub": "At MercyMed, doctors from Kyrgyzstan and abroad care for children and adults together. If you’re unsure who to see, start with a consultation.",
    "explore": "Meet the team",
    "prev": "Previous doctor",
    "next": "Next doctor",
    "finder": "How can we help?",
    "findlead": "Choose what brings you here. Each section gives a few examples of what you can discuss at a visit.",
    "allservices": "Browse all services",
    "service1": "I need a family doctor",
    "service1t": "Family medicine and prevention",
    "service1d": "A family doctor can discuss your symptoms, help with a preventive check-up and explain whether you need further tests.",
    "service2": "I’m bringing my child",
    "service2t": "Pediatrics",
    "service2d": "Our pediatricians see children and teenagers. A visit is a chance to talk about how your child is feeling and ask questions about their health.",
    "service3": "I want to discuss women’s health",
    "service3t": "Gynecology",
    "service3d": "You can meet with a gynecologist to discuss questions about women’s health.",
    "service4": "I need a test",
    "service4t": "Diagnostics and laboratory",
    "service4d": "The clinic offers ultrasound, ECG, vision and hearing tests, and laboratory testing. Speak with a doctor first to choose the right test.",
    "outtag": "Mobile clinics",
    "outtitle": "When the doctor comes to you",
    "outtext": "MercyMed’s team travels to regions of Kyrgyzstan to see people who have difficulty reaching a doctor. This work began before the Bishkek clinic opened.",
    "outlink": "About mobile clinics",
    "outalt": "Mobile clinic team meeting local residents during a visit",
    "visit": "Before your first visit",
    "where": "Where to find us",
    "whered": "The clinic is in Tunguch, near Ayu Grand. Reception can confirm directions before you travel.",
    "wherel": "Clinic contacts",
    "langq": "Which language can I use?",
    "langd": "The languages available depend on the clinician. Tell reception which language you prefer when arranging a visit.",
    "langl": "Ask reception",
    "init": "How do I book?",
    "initd": "Reception confirms real appointment times. You can preview the steps for requesting a visit on this site.",
    "initl": "Try the demo",
    "social": "Clinic Instagram",
    "footer": "Family clinic in Bishkek",
    "demo": "Class project · Demo booking",
    "medical": "Medical translations are awaiting the clinic’s review.",
    "caption": "The MercyMed team",
    "doctors": [
      [
        "Irina Pak",
        "Pediatrics and family medicine"
      ],
      [
        "Nancy Yau",
        "Pediatrics"
      ],
      [
        "Simbat Sadyrbaeva",
        "Gynecology"
      ]
    ]
  }
};

const portraits = ["irina-pak.jpg", "nancy-yau.jpg", "simbat-sadyrbaeva.jpg"];
let selectedDoctor = 0;
const requestedLanguage = new URLSearchParams(location.search).get("lang");
let language = Object.hasOwn(copy, requestedLanguage) ? requestedLanguage : "ru";

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".mainnav");
function closeMenu(restoreFocus) {
  if (!navigation.classList.contains("open")) return;
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  if (restoreFocus) menuButton.focus();
}
menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu(true);
});
document.addEventListener("click", event => {
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu(false);
});
window.matchMedia("(min-width: 951px)").addEventListener("change", () => closeMenu(false));

function showDoctor() {
  const [name, role] = copy[language].doctors[selectedDoctor];
  const photo = document.getElementById("portrait-img");
  photo.src = "../clinic/assets/img/" + portraits[selectedDoctor];
  photo.alt = name;
  document.getElementById("doc-name").textContent = name;
  document.getElementById("doc-role").textContent = role;
  document.getElementById("photo-count").textContent = (selectedDoctor + 1) + " / " + portraits.length;
}
function moveDoctor(step) {
  selectedDoctor = (selectedDoctor + step + portraits.length) % portraits.length;
  showDoctor();
}
document.getElementById("prev-doctor").addEventListener("click", () => moveDoctor(-1));
document.getElementById("next-doctor").addEventListener("click", () => moveDoctor(1));

function changeLanguage(next, updateUrl) {
  language = next;
  const labels = copy[language];
  document.documentElement.lang = language;
  document.title = labels.title;
  document.getElementById("language").value = language;
  document.querySelectorAll("[data-copy]").forEach(el => el.textContent = labels[el.dataset.copy]);
  document.querySelectorAll("[data-label]").forEach(el => el.setAttribute("aria-label", labels[el.dataset.label]));
  document.querySelectorAll("[data-alt]").forEach(el => el.alt = labels[el.dataset.alt]);
  document.querySelectorAll("[data-page]").forEach(el => el.href = "../clinic/" + el.dataset.page + ".html?lang=" + language);
  document.querySelectorAll("[data-home]").forEach(el => {
    el.href = "index.html?lang=" + language;
    el.setAttribute("aria-label", labels.home);
  });
  if (updateUrl) {
    const address = new URL(location.href);
    address.searchParams.set("lang", language);
    try { history.replaceState(null, "", address); } catch { /* Direct file previews can restrict URL updates. */ }
  }
  showDoctor();
}
document.getElementById("language").addEventListener("change", event => changeLanguage(event.target.value, true));
changeLanguage(language, false);
