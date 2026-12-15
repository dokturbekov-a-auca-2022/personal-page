/* Text for the "ultimate" version, merged over i18n.js. One booking label everywhere ("Book a visit"), the one-form booking
   with a WhatsApp message preview, and the new Home sections. Russian and Kyrgyz are drafts awaiting the clinic's review.
   The lab discount and the doctors' extra search tags come from Dr. Lukas's feedback session (2 Dec 2026) and still need
   reception to confirm them before launch. */
(function () {
  'use strict';
  const add = {
    en: {
      'cta.request': 'Book a visit', 'cta.requestShort': 'Book a visit', 'cta.bookThis': 'Book a visit', 'cta.whatsapp': 'Ask on WhatsApp',
      'home.hero.sub': 'From your baby’s first check-up to grandma’s blood pressure, doctors from Kyrgyzstan, the USA and Europe look after the whole family. Fill in one short form and reception confirms your time.',
      'bp.sub': 'Fill in the form and send it to our reception on WhatsApp. They confirm the exact time with you.',
      'docs.sub': 'Ten specialists, one team. Choose a doctor and the form fills in their name.',
      'dp.search': 'Try: allergy, ENT, headache, ultrasound…',
      'faq.a1': 'Fill in the short form on this website, or just ask on WhatsApp. Reception checks availability and confirms the time with you.',
      'faq.q7': 'Is there a discount on lab tests?', 'faq.a7': 'Yes. Our partner labs give a 30% discount and MercyMed passes all of it on to you. Ask reception about current terms.',
      'faq.q8': 'Where can I park?', 'faq.a8': 'Free parking for 50 cars right by the clinic, and a step-free ramp at the entrance.',

      'u.brand.l1': 'Medical centre', 'u.brand.l2': 'International clinic in Bishkek',
      'u.hero.tap': 'Choose a doctor to book with them', 'u.doc.aria': 'Book a visit with {name}',
      'u.why.title': 'What makes MercyMed different',
      'u.why.1.t': 'Local and international doctors', 'u.why.1.d': 'From Kyrgyzstan, the USA and Europe, working as one team',
      'u.why.2.t': 'Only the tests that help', 'u.why.2.d': 'A consultation first, then tests only if they answer your question',
      'u.why.3.t': '30% off lab tests', 'u.why.3.d': 'Our partner labs’ discount is passed on to you in full',
      'u.why.4.t': '10+ years of mobile clinics', 'u.why.4.d': 'Our team still travels to the regions of Kyrgyzstan',
      'u.svc.sub': 'Choose a service and the booking form opens with it.',

      'u.book.title': 'Book a visit', 'u.book.sub': 'Fill in the form and send it to our reception on WhatsApp. They confirm the exact time with you.',
      'u.f.who': 'Who is the visit for?', 'u.who.adult': 'An adult', 'u.who.child': 'A child', 'u.who.preg': 'Pregnancy',
      'u.f.service': 'What do you need?', 'u.f.pick': 'Choose a service','u.f.doctor': 'Doctor', 'u.f.optional': 'optional', 'u.f.day': 'Preferred day', 'u.f.details': 'Patient details',
      'u.f.name': 'Full name', 'u.f.dob': 'Date of birth', 'u.f.note': 'Note for reception',
      'u.f.sampleNote': 'First visit. Mornings suit us best.',
      'u.f.choose': 'Choose a service first, or pick “Not sure?”.',
      'u.pv.title': 'Your message to reception', 'u.pv.name': 'MercyMed reception', 'u.pv.status': 'Replies in working hours',
      'u.pv.send': 'Send on WhatsApp', 'u.pv.now': 'now',
      'u.msg.hi': 'Hello, MercyMed! I would like to book a visit.', 'u.msg.for': 'For', 'u.msg.service': 'Service', 'u.msg.doctor': 'Doctor', 'u.msg.when': 'When',
      'u.msg.patient': 'Patient', 'u.msg.born': 'born', 'u.msg.phone': 'Phone', 'u.msg.note': 'Note', 'u.msg.none': 'not chosen yet',
      'u.q.title': 'Just a question?', 'u.q.text': 'Write to reception on WhatsApp or call. No form needed.',
      'u.copy': 'Copy number', 'u.copied': 'Number copied', 'u.call': 'Call', 'u.bar': 'Quick actions', 'u.faq.more': 'All questions',

      'u.strip.pos': '{a}–{b} of {n}',
      'u.lab.title': 'Tests without overpaying',
      'u.lab.sub': 'MercyMed works with three partner laboratories and passes their 30% discount on to patients, so the clinic never earns from ordering tests.',
      'u.lab.off': 'off lab tests', 'u.lab.confirm': 'Ask reception about current terms and partner labs.',
      'u.ig.title': 'News and photos on Instagram', 'u.ig.sub': 'Follow @mercymed.kg for news and photos from the clinic and the team.', 'u.ig.count': '5,400+ followers', 'u.ig.btn': 'Open Instagram', 'u.ig.aria': 'Open @mercymed.kg on Instagram',
      'u.visit.title': 'Visit the clinic', 'u.visit.phone': 'Reception', 'u.odoctor': 'O-Doctor profile', 'u.visit.pay': 'Card, cash or QR code',

      'u.syn.note': 'General pediatricians also see children for allergies, ENT, neurology and headaches. Reception confirms the right doctor.',
      'u.pop': 'Popular:', 'u.pop.allergy': 'Allergy', 'u.pop.ent': 'ENT', 'u.pop.head': 'Headache', 'u.pop.us': 'Ultrasound', 'u.pop.preg': 'Pregnancy',
      'u.tags.peds': 'allergy, ENT, headaches'
    },
    ru: {
      'cta.whatsapp': 'Написать в WhatsApp',
      'home.hero.sub': 'От первого осмотра малыша до давления бабушки: врачи из Кыргызстана, США и Европы заботятся обо всей семье. Заполните одну короткую форму, и регистратура подтвердит время.',
      'bp.sub': 'Заполните форму и отправьте её в регистратуру через WhatsApp. С вами согласуют точное время.',
      'docs.sub': 'Десять специалистов, одна команда. Выберите врача, и форма подставит его имя.',
      'dp.search': 'Например: аллергия, ЛОР, головная боль, УЗИ…',
      'faq.a1': 'Заполните короткую форму на сайте или просто напишите в WhatsApp. Регистратура проверит свободное время и подтвердит его.',
      'faq.q7': 'Есть ли скидка на анализы?', 'faq.a7': 'Да. Партнёрские лаборатории дают скидку 30%, и MercyMed полностью передаёт её вам. Актуальные условия уточняйте в регистратуре.',
      'faq.q8': 'Где припарковаться?', 'faq.a8': 'Бесплатная парковка на 50 машин рядом с клиникой и пандус у входа.',

      'u.brand.l1': 'Медицинский центр', 'u.brand.l2': 'Международная клиника в Бишкеке',
      'u.hero.tap': 'Нажмите на врача, чтобы записаться к нему', 'u.doc.aria': 'Записаться к врачу: {name}',
      'u.why.title': 'Чем MercyMed отличается',
      'u.why.1.t': 'Местные и иностранные врачи', 'u.why.1.d': 'Из Кыргызстана, США и Европы, одной командой',
      'u.why.2.t': 'Только нужные анализы', 'u.why.2.d': 'Сначала консультация, анализы — только если они помогут ответить на ваш вопрос',
      'u.why.3.t': 'Скидка 30% на анализы', 'u.why.3.d': 'Скидку партнёрских лабораторий мы полностью передаём вам',
      'u.why.4.t': '10+ лет выездных клиник', 'u.why.4.d': 'Наша команда по-прежнему ездит в регионы Кыргызстана',
      'u.svc.sub': 'Выберите услугу, и форма записи откроется с ней.',

      'u.book.title': 'Записаться на приём', 'u.book.sub': 'Заполните форму и отправьте её в регистратуру через WhatsApp. С вами согласуют точное время.',
      'u.f.who': 'Для кого приём?', 'u.who.adult': 'Взрослый', 'u.who.child': 'Ребёнок', 'u.who.preg': 'Беременность',
      'u.f.service': 'Что вам нужно?', 'u.f.pick': 'Выберите услугу','u.f.doctor': 'Врач', 'u.f.optional': 'необязательно', 'u.f.day': 'Удобный день', 'u.f.details': 'Данные пациента',
      'u.f.name': 'Имя и фамилия', 'u.f.dob': 'Дата рождения', 'u.f.note': 'Комментарий для регистратуры',
      'u.f.sampleNote': 'Первый визит. Нам удобнее утром.',
      'u.f.choose': 'Сначала выберите услугу или «Не уверены?».',
      'u.pv.title': 'Ваше сообщение в регистратуру', 'u.pv.name': 'Регистратура MercyMed', 'u.pv.status': 'Отвечает в рабочее время',
      'u.pv.send': 'Отправить в WhatsApp', 'u.pv.now': 'сейчас',
      'u.msg.hi': 'Здравствуйте, MercyMed! Хочу записаться на приём.', 'u.msg.for': 'Для кого', 'u.msg.service': 'Услуга', 'u.msg.doctor': 'Врач', 'u.msg.when': 'Когда',
      'u.msg.patient': 'Пациент', 'u.msg.born': 'дата рождения', 'u.msg.phone': 'Телефон', 'u.msg.note': 'Комментарий', 'u.msg.none': 'пока не выбрано',
      'u.q.title': 'Просто вопрос?', 'u.q.text': 'Напишите в регистратуру в WhatsApp или позвоните. Форма не нужна.',
      'u.copy': 'Скопировать номер', 'u.copied': 'Номер скопирован', 'u.call': 'Позвонить', 'u.bar': 'Быстрые действия', 'u.faq.more': 'Все вопросы',

      'u.strip.pos': '{a}–{b} из {n}',
      'u.lab.title': 'Анализы без переплат',
      'u.lab.sub': 'MercyMed работает с тремя партнёрскими лабораториями и передаёт их скидку 30% пациентам, поэтому клиника не зарабатывает на назначении анализов.',
      'u.lab.off': 'скидка на анализы', 'u.lab.confirm': 'Актуальные условия и список лабораторий уточняйте в регистратуре.',
      'u.ig.title': 'Новости и фото в Instagram', 'u.ig.sub': 'Подписывайтесь на @mercymed.kg: новости и фото клиники и команды.', 'u.ig.count': '5 400+ подписчиков', 'u.ig.btn': 'Открыть Instagram', 'u.ig.aria': 'Открыть @mercymed.kg в Instagram',
      'u.visit.title': 'Приходите в клинику', 'u.visit.phone': 'Регистратура', 'u.odoctor': 'Профиль на O-Doctor', 'u.visit.pay': 'Карта, наличные или QR-код',

      'u.syn.note': 'Педиатры общей практики также принимают детей с аллергией, ЛОР-проблемами, неврологией и головной болью. Регистратура подскажет нужного врача.',
      'u.pop': 'Часто ищут:', 'u.pop.allergy': 'Аллергия', 'u.pop.ent': 'ЛОР', 'u.pop.head': 'Головная боль', 'u.pop.us': 'УЗИ', 'u.pop.preg': 'Беременность',
      'u.tags.peds': 'аллергия, ЛОР, головная боль'
    },
    ky: {
      'home.hero.sub': 'Ымыркайдын биринчи текшерүүсүнөн чоң эненин кан басымына чейин: Кыргызстандан, АКШдан жана Европадан келген дарыгерлер бүт үй-бүлөгө кам көрөт. Бир кыска форманы толтуруңуз, убакытты каттоо бөлүмү ырастайт.',
      'bp.sub': 'Форманы толтуруп, каттоо бөлүмүнө WhatsApp аркылуу жөнөтүңүз. Так убакытты сиз менен макулдашышат.',
      'docs.sub': 'Он адис, бир команда. Дарыгерди тандаңыз, форма анын атын өзү жазат.',
      'dp.search': 'Мисалы: аллергия, ЛОР, баш оору, УЗИ…',
      'faq.a1': 'Сайттагы кыска форманы толтуруңуз же жөн гана WhatsAppка жазыңыз. Каттоо бөлүмү бош убакытты текшерип, аны сиз менен ырастайт.',
      'faq.q7': 'Анализдерге арзандатуу барбы?', 'faq.a7': 'Ооба. Өнөктөш лабораториялар 30% арзандатуу берет, MercyMed аны толугу менен сизге берет. Учурдагы шарттарды каттоо бөлүмүнөн сураңыз.',
      'faq.q8': 'Унааны кайда токтотсо болот?', 'faq.a8': 'Клиниканын жанында 50 унаага акысыз токтотуучу жай жана кире беришинде пандус бар.',

      'u.brand.l1': 'Медициналык борбор', 'u.brand.l2': 'Бишкектеги эл аралык клиника',
      'u.hero.tap': 'Дарыгерге жазылуу үчүн сүрөтүн басыңыз', 'u.doc.aria': '{name}: кабыл алууга жазылуу',
      'u.why.title': 'MercyMed эмнеси менен айырмаланат',
      'u.why.1.t': 'Жергиликтүү жана чет элдик дарыгерлер', 'u.why.1.d': 'Кыргызстандан, АКШдан жана Европадан, бир команда болуп',
      'u.why.2.t': 'Керектүү анализдер гана', 'u.why.2.d': 'Адегенде консультация, анализ суроого жооп берсе гана',
      'u.why.3.t': 'Анализдерге 30% арзандатуу', 'u.why.3.d': 'Өнөктөш лабораториялардын арзандатуусу толугу менен сизге берилет',
      'u.why.4.t': '10+ жыл көчмө клиникалар', 'u.why.4.d': 'Командабыз дагы эле Кыргызстандын аймактарына барат',
      'u.svc.sub': 'Кызматты тандаңыз, жазылуу формасы аны менен ачылат.',

      'u.book.title': 'Кабыл алууга жазылуу', 'u.book.sub': 'Форманы толтуруп, каттоо бөлүмүнө WhatsApp аркылуу жөнөтүңүз. Так убакытты сиз менен макулдашышат.',
      'u.f.who': 'Кабыл алуу ким үчүн?', 'u.who.adult': 'Чоң киши', 'u.who.child': 'Бала', 'u.who.preg': 'Кош бойлуулук',
      'u.f.service': 'Сизге эмне керек?', 'u.f.pick': 'Кызматты тандаңыз','u.f.doctor': 'Дарыгер', 'u.f.optional': 'милдеттүү эмес', 'u.f.day': 'Ыңгайлуу күн', 'u.f.details': 'Бейтаптын маалыматы',
      'u.f.name': 'Аты-жөнү', 'u.f.dob': 'Туулган күнү', 'u.f.note': 'Каттоо бөлүмүнө эскертүү',
      'u.f.sampleNote': 'Биринчи келишибиз. Эртең менен ыңгайлуу.',
      'u.f.choose': 'Адегенде кызматты же «Билбей жатасызбы?» дегенди тандаңыз.',
      'u.pv.title': 'Каттоо бөлүмүнө билдирүүңүз', 'u.pv.name': 'MercyMed каттоо бөлүмү', 'u.pv.status': 'Иш убактысында жооп берет',
      'u.pv.send': 'WhatsApp аркылуу жөнөтүү', 'u.pv.now': 'азыр',
      'u.msg.hi': 'Саламатсызбы, MercyMed! Кабыл алууга жазылгым келет.', 'u.msg.for': 'Ким үчүн', 'u.msg.service': 'Кызмат', 'u.msg.doctor': 'Дарыгер', 'u.msg.when': 'Качан',
      'u.msg.patient': 'Бейтап', 'u.msg.born': 'туулган', 'u.msg.phone': 'Телефон', 'u.msg.note': 'Эскертүү', 'u.msg.none': 'азырынча тандалган жок',
      'u.q.title': 'Жөн гана суроо барбы?', 'u.q.text': 'Каттоо бөлүмүнө WhatsApp аркылуу жазыңыз же чалыңыз. Форма керек эмес.',
      'u.copy': 'Номерди көчүрүү', 'u.copied': 'Номер көчүрүлдү', 'u.call': 'Чалуу', 'u.bar': 'Тез аракеттер', 'u.faq.more': 'Бардык суроолор',

      'u.strip.pos': '{n} ичинен {a}–{b}',
      'u.lab.title': 'Ашыкча төлөмсүз анализдер',
      'u.lab.sub': 'MercyMed үч өнөктөш лаборатория менен иштейт жана алардын 30% арзандатуусун бейтаптарга берет, ошондуктан клиника анализ жазуудан киреше албайт.',
      'u.lab.off': 'анализдерге арзандатуу', 'u.lab.confirm': 'Учурдагы шарттарды жана лабораторияларды каттоо бөлүмүнөн сураңыз.',
      'u.ig.title': 'Жаңылыктар жана сүрөттөр Instagramда', 'u.ig.sub': '@mercymed.kg баракчасына жазылыңыз: клиниканын жана команданын жаңылыктары, сүрөттөрү.', 'u.ig.count': '5 400+ жазылуучу', 'u.ig.btn': 'Instagramды ачуу', 'u.ig.aria': '@mercymed.kg баракчасын Instagramда ачуу',
      'u.visit.title': 'Клиникага келиңиз', 'u.visit.phone': 'Каттоо бөлүмү', 'u.odoctor': 'O-Doctor профили', 'u.visit.pay': 'Карта, накталай же QR-код',

      'u.syn.note': 'Жалпы педиатрлар балдарды аллергия, ЛОР, неврология жана баш оору боюнча да кабыл алышат. Керектүү дарыгерди каттоо бөлүмү айтат.',
      'u.pop': 'Көп изделет:', 'u.pop.allergy': 'Аллергия', 'u.pop.ent': 'ЛОР', 'u.pop.head': 'Баш оору', 'u.pop.us': 'УЗИ', 'u.pop.preg': 'Кош бойлуулук',
      'u.tags.peds': 'аллергия, ЛОР, баш оору'
    }
  };
  Object.keys(add).forEach(l => Object.assign(window.I18N[l], add[l]));
})();

/* MercyMed identity layer: section headings with one phrase in the logo's red, the booking step for doctor and time,
   and the "Draft" tag on the booking slip */
(function () {
  const more = {
    en: {
      'u.h.svc': 'What we can <em>help with</em>',
      'u.h.book': '<em>Book</em> your visit online',
      'u.h.lab': 'Tests without <em>overpaying</em>',
      'u.h.faq': 'Questions before your <em>first visit</em>',
      'u.h.ig': 'News and photos on <em>Instagram</em>',
      'u.h.visit': '<em>Visit</em> the clinic',
      'u.f.when': 'Doctor and time',
      'u.slip.draft': 'Draft'
    },
    ru: {
      'u.h.svc': 'Чем мы можем <em>помочь</em>',
      'u.h.book': '<em>Запишитесь</em> на приём онлайн',
      'u.h.lab': 'Анализы <em>без переплат</em>',
      'u.h.faq': 'Вопросы перед <em>первым визитом</em>',
      'u.h.ig': 'Новости и фото в <em>Instagram</em>',
      'u.h.visit': '<em>Приходите</em> в клинику',
      'u.f.when': 'Врач и время',
      'u.slip.draft': 'Черновик'
    },
    ky: {
      'u.h.svc': 'Биз эмнеге <em>жардам</em> бере алабыз',
      'u.h.book': 'Кабыл алууга онлайн <em>жазылыңыз</em>',
      'u.h.lab': '<em>Ашыкча төлөмсүз</em> анализдер',
      'u.h.faq': '<em>Биринчи кабыл алууга</em> чейинки суроолор',
      'u.h.ig': 'Жаңылыктар жана сүрөттөр <em>Instagramда</em>',
      'u.h.visit': 'Клиникага <em>келиңиз</em>',
      'u.f.when': 'Дарыгер жана убакыт',
      'u.slip.draft': 'Долбоор'
    }
  };
  for (const l in more) Object.assign(window.I18N[l], more[l]);
})();

/* Home hero, Figma design 31: say what you need, leave a number, reception calls back (app.js, mountCallback).
   cb.i.* are the suggestion titles; cb.c.* the popular-reason chips. Russian and Kyrgyz are drafts for the clinic's review. */
(function () {
  'use strict';
  const cb = {
    en: {
      'cb.eyebrow': '<span>Isakeev St 18/15, Bishkek</span> · <span>Mon–Fri 9:00–17:00</span>',
      'cb.h1': 'Tell us what you need. <em>Our clinic</em> will call you back.',
      'cb.sub': 'Search a service, a symptom or a doctor’s name. Reception matches you with the right doctor and calls you back to agree a time.',
      'cb.step1': 'What you need', 'cb.step2': 'Your number',
      'cb.q.title': 'What brings you to the clinic today?', 'cb.q.ph': 'Service, symptom or doctor', 'cb.q.label': 'Search a service, a symptom or a doctor', 'cb.clear': 'Clear the search',
      'cb.popular': 'Popular', 'cb.sugg': 'Suggestions for “{q}”', 'cb.none': 'No exact match for “{q}”. These can help',
      'cb.wa.find': 'Can’t find it? Describe it on WhatsApp', 'cb.wa.unsure': 'Hello! I’m not sure which doctor I need. Here is what’s going on: ',
      'cb.or': 'or reach us now',
      'cb.c.kid': 'My child is unwell', 'cb.c.checkup': 'Check-up', 'cb.c.pregnancy': 'Pregnancy', 'cb.c.ultrasound': 'Ultrasound', 'cb.c.lab': 'Blood tests',
      'cb.c.home': 'Home visit', 'cb.c.physio': 'Physical therapy', 'cb.c.ask': 'Not sure? Ask us',
      'cb.i.kid': 'My child is unwell', 'cb.i.kidcough': 'Child with a cough or fever', 'cb.i.adultcough': 'Adult with a cough or breathing problems',
      'cb.i.cold': 'Cold, flu or fever', 'cb.i.allergy': 'Allergy or a rash', 'cb.i.ent': 'Ear, nose or throat', 'cb.i.head': 'Headache or dizziness',
      'cb.i.heart': 'Heart, blood pressure or ECG', 'cb.i.pregnancy': 'Pregnancy care', 'cb.i.gyn': 'Women’s health', 'cb.i.ultrasound': 'Ultrasound scan',
      'cb.i.lab': 'Blood and lab tests', 'cb.i.vision': 'Eyes or hearing', 'cb.i.certs': 'Certificate for school, work or sport', 'cb.i.checkup': 'Check-up',
      'cb.i.physio': 'Back pain or physical therapy', 'cb.i.home': 'A doctor at home', 'cb.i.notsure': 'Not sure who to see',
      'cb.who.peds': '{n} pediatricians', 'cb.who.notsure': 'a family doctor will advise', 'cb.who.lab': 'Mon–Fri 8:00–12:00',
      'cb.who.home': 'when you can’t come in', 'cb.who.checkup': 'children and adults',
      'cb.num.title': 'Leave your number', 'cb.change': 'Change',
      'cb.first.n': 'reception finds the first free one', 'cb.first.1': 'reception finds their first free time', 'cb.first.0': 'reception helps you choose a time',
      'cb.name': 'Your name', 'cb.phone': 'Phone',
      'cb.err.name': 'Please tell us your name.', 'cb.err.phone': 'Please enter a number we can call, for example +996 700 123 456.',
      'cb.when': 'When suits you?', 'cb.t.morning': 'Morning', 'cb.t.afternoon': 'Afternoon', 'cb.t.any': 'Any time',
      'cb.send': 'Send on WhatsApp', 'cb.note': 'WhatsApp opens with your request. Press send there, and reception calls you back Mon–Fri 9:00–17:00.',
      'cb.done.t': 'Press send in WhatsApp to finish.',
      'cb.done.p': 'Then reception calls you back during working hours, Mon–Fri 9:00–17:00.',
      'cb.sum.svc': 'Service', 'cb.sum.time': 'Time', 'cb.sum.name': 'Name', 'cb.sum.phone': 'Phone',
      'cb.sooner': 'Need help sooner?', 'cb.again': 'Start again'
    },
    ru: {
      'cb.eyebrow': '<span>ул. Исакеева 18/15, Бишкек</span> · <span>Пн–Пт 9:00–17:00</span>',
      'cb.h1': 'Расскажите, что вам нужно. <em>Наша клиника</em> вам перезвонит.',
      'cb.sub': 'Найдите услугу, симптом или имя врача. Регистратура подберёт нужного врача и перезвонит, чтобы согласовать время.',
      'cb.step1': 'Что нужно', 'cb.step2': 'Ваш номер',
      'cb.q.title': 'С чем вы обращаетесь в клинику?', 'cb.q.ph': 'Услуга, симптом или врач', 'cb.q.label': 'Поиск услуги, симптома или врача', 'cb.clear': 'Очистить поиск',
      'cb.popular': 'Часто ищут', 'cb.sugg': 'Подходит для «{q}»', 'cb.none': 'Точного совпадения для «{q}» нет. Вот что поможет',
      'cb.wa.find': 'Не нашли? Опишите в WhatsApp', 'cb.wa.unsure': 'Здравствуйте! Не знаю, к какому врачу мне нужно. Вот что меня беспокоит: ',
      'cb.or': 'или свяжитесь сейчас',
      'cb.c.kid': 'Ребёнок заболел', 'cb.c.checkup': 'Осмотр', 'cb.c.pregnancy': 'Беременность', 'cb.c.ultrasound': 'УЗИ', 'cb.c.lab': 'Анализы крови',
      'cb.c.home': 'Врач на дом', 'cb.c.physio': 'Физиотерапия', 'cb.c.ask': 'Не знаете? Спросите нас',
      'cb.i.kid': 'Ребёнок заболел', 'cb.i.kidcough': 'У ребёнка кашель или температура', 'cb.i.adultcough': 'Взрослый: кашель или трудно дышать',
      'cb.i.cold': 'Простуда, грипп или температура', 'cb.i.allergy': 'Аллергия или сыпь', 'cb.i.ent': 'Ухо, горло, нос', 'cb.i.head': 'Головная боль или головокружение',
      'cb.i.heart': 'Сердце, давление или ЭКГ', 'cb.i.pregnancy': 'Ведение беременности', 'cb.i.gyn': 'Женское здоровье', 'cb.i.ultrasound': 'Ультразвуковое исследование',
      'cb.i.lab': 'Анализы крови и другие', 'cb.i.vision': 'Зрение или слух', 'cb.i.certs': 'Справка для школы, работы или спорта', 'cb.i.checkup': 'Профилактический осмотр',
      'cb.i.physio': 'Боль в спине или физиотерапия', 'cb.i.home': 'Врач на дом', 'cb.i.notsure': 'Не знаю, к какому врачу',
      'cb.who.peds': 'Педиатров: {n}', 'cb.who.notsure': 'семейный врач подскажет', 'cb.who.lab': 'Пн–Пт 8:00–12:00',
      'cb.who.home': 'если вы не можете прийти', 'cb.who.checkup': 'для детей и взрослых',
      'cb.num.title': 'Оставьте номер', 'cb.change': 'Изменить',
      'cb.first.n': 'регистратура найдёт ближайшее свободное время', 'cb.first.1': 'регистратура найдёт ближайшее свободное время', 'cb.first.0': 'регистратура поможет выбрать время',
      'cb.name': 'Ваше имя', 'cb.phone': 'Телефон',
      'cb.err.name': 'Укажите, пожалуйста, имя.', 'cb.err.phone': 'Укажите номер, по которому можно позвонить, например +996 700 123 456.',
      'cb.when': 'Когда удобно?', 'cb.t.morning': 'Утром', 'cb.t.afternoon': 'Днём', 'cb.t.any': 'В любое время',
      'cb.send': 'Отправить в WhatsApp', 'cb.note': 'Откроется WhatsApp с вашей заявкой. Нажмите там «Отправить», и регистратура перезвонит вам в Пн–Пт 9:00–17:00.',
      'cb.done.t': 'Нажмите «Отправить» в WhatsApp, чтобы закончить.',
      'cb.done.p': 'После этого регистратура перезвонит вам в рабочее время: Пн–Пт 9:00–17:00.',
      'cb.sum.svc': 'Услуга', 'cb.sum.time': 'Время', 'cb.sum.name': 'Имя', 'cb.sum.phone': 'Телефон',
      'cb.sooner': 'Нужна помощь раньше?', 'cb.again': 'Начать заново'
    },
    ky: {
      'cb.eyebrow': '<span>Исакеев к. 18/15, Бишкек</span> · <span>Дш–Жм 9:00–17:00</span>',
      'cb.h1': 'Эмне керек экенин айтыңыз. <em>Биздин клиника</em> сизге кайра чалат.',
      'cb.sub': 'Кызматты, белгини же дарыгердин атын издеңиз. Каттоо бөлүмү ылайыктуу дарыгерди тандап, убакытты макулдашуу үчүн кайра чалат.',
      'cb.step1': 'Эмне керек', 'cb.step2': 'Номериңиз',
      'cb.q.title': 'Клиникага эмне менен кайрылып жатасыз?', 'cb.q.ph': 'Кызмат, белги же дарыгер', 'cb.q.label': 'Кызматты, белгини же дарыгерди издөө', 'cb.clear': 'Издөөнү тазалоо',
      'cb.popular': 'Көп изделгендер', 'cb.sugg': '«{q}» боюнча сунуштар', 'cb.none': '«{q}» боюнча так дал келген жок. Булар жардам берет',
      'cb.wa.find': 'Таппадыңызбы? WhatsAppта жазыңыз', 'cb.wa.unsure': 'Саламатсызбы! Кайсы дарыгерге кайрылышымды билбей турам. Мени тынчсыздандырган нерсе: ',
      'cb.or': 'же азыр байланышыңыз',
      'cb.c.kid': 'Балам ооруп калды', 'cb.c.checkup': 'Текшерүү', 'cb.c.pregnancy': 'Кош бойлуулук', 'cb.c.ultrasound': 'УЗИ', 'cb.c.lab': 'Кан анализи',
      'cb.c.home': 'Үйгө чакыруу', 'cb.c.physio': 'Физиотерапия', 'cb.c.ask': 'Билбейсизби? Бизден сураңыз',
      'cb.i.kid': 'Балам ооруп калды', 'cb.i.kidcough': 'Баланын жөтөлү же ысыгы бар', 'cb.i.adultcough': 'Чоң киши: жөтөл же дем алуу кыйын',
      'cb.i.cold': 'Суук тийүү, сасык тумоо же ысык', 'cb.i.allergy': 'Аллергия же бөртүк', 'cb.i.ent': 'Кулак, мурун, тамак', 'cb.i.head': 'Баш ооруу же баш айлануу',
      'cb.i.heart': 'Жүрөк, кан басым же ЭКГ', 'cb.i.pregnancy': 'Кош бойлуулукту көзөмөлдөө', 'cb.i.gyn': 'Аялдардын ден соолугу', 'cb.i.ultrasound': 'УЗИ текшерүүсү',
      'cb.i.lab': 'Кан жана башка анализдер', 'cb.i.vision': 'Көз же угуу', 'cb.i.certs': 'Мектеп, жумуш же спорт үчүн маалымкат', 'cb.i.checkup': 'Алдын алуу текшерүүсү',
      'cb.i.physio': 'Бел ооруу же физиотерапия', 'cb.i.home': 'Дарыгерди үйгө чакыруу', 'cb.i.notsure': 'Кайсы дарыгерге барарымды билбейм',
      'cb.who.peds': 'Педиатрлар: {n}', 'cb.who.notsure': 'үй-бүлөлүк дарыгер кеңеш берет', 'cb.who.lab': 'Дш–Жм 8:00–12:00',
      'cb.who.home': 'келе албасаңыз', 'cb.who.checkup': 'балдар жана чоңдор үчүн',
      'cb.num.title': 'Номериңизди калтырыңыз', 'cb.change': 'Өзгөртүү',
      'cb.first.n': 'каттоо бөлүмү эң жакын бош убакытты табат', 'cb.first.1': 'каттоо бөлүмү эң жакын бош убакытты табат', 'cb.first.0': 'каттоо бөлүмү убакыт тандоого жардам берет',
      'cb.name': 'Атыңыз', 'cb.phone': 'Телефон',
      'cb.err.name': 'Атыңызды жазыңыз.', 'cb.err.phone': 'Чала турган номерди жазыңыз, мисалы +996 700 123 456.',
      'cb.when': 'Качан ыңгайлуу?', 'cb.t.morning': 'Эртең менен', 'cb.t.afternoon': 'Түштөн кийин', 'cb.t.any': 'Каалаган убакта',
      'cb.send': 'WhatsApp аркылуу жөнөтүү', 'cb.note': 'WhatsApp өтүнүчүңүз менен ачылат. Ошол жерден «Жөнөтүү» баскычын басыңыз, каттоо бөлүмү Дш–Жм 9:00–17:00 кайра чалат.',
      'cb.done.t': 'Бүтүрүү үчүн WhatsApp’та «Жөнөтүү» баскычын басыңыз.',
      'cb.done.p': 'Андан кийин каттоо бөлүмү иш убактысында кайра чалат: Дш–Жм 9:00–17:00.',
      'cb.sum.svc': 'Кызмат', 'cb.sum.time': 'Убакыт', 'cb.sum.name': 'Аты', 'cb.sum.phone': 'Телефон',
      'cb.sooner': 'Жардам тезирээк керекпи?', 'cb.again': 'Кайра баштоо'
    }
  };
  for (const l in cb) Object.assign(window.I18N[l], cb[l]);
})();

/* Online booking: it opens WhatsApp with the request, and the visitor presses send there. ru and ky are drafts for the clinic. */
(() => {
  const online = {
    en: { 'cta.online': 'Book online', 'u.steps.1': 'Fill in the form', 'u.steps.2': 'Send it on WhatsApp', 'u.steps.3': 'Reception confirms your time', 'u.pv.how': 'WhatsApp opens with your request written out. Press send there to finish.', 'u.pv.sent': 'WhatsApp is open. Press send there to finish your booking.', 'u.pv.again': 'Open WhatsApp again', 'u.f.privacy': 'This page does not save your details. They go only into the WhatsApp message you send to reception.', 'bp.privacy': 'This page does not save your details. They go only into the WhatsApp message you send to reception.', 'bp.title': 'Book your visit online', 'u.msg.blank': 'not filled in yet', 'u.night.sub': 'Fill in the form and send it to reception on WhatsApp.', 'u.night.after': 'Then press send in WhatsApp. Reception confirms the time.', 'u.night.alt': 'The MercyMed sign lit above the clinic entrance at night', 'u.night.credit': 'Photo: 2GIS', 'u.day.any': 'Any day', 'u.day.mon': 'Mon', 'u.day.tue': 'Tue', 'u.day.wed': 'Wed', 'u.day.thu': 'Thu', 'u.day.fri': 'Fri', 'u.f.time': 'Preferred time', 'time.any': 'Any time', 'cb.msg.hi': 'Hello, MercyMed! Please call me back to book a visit.' },
    ru: { 'cta.online': 'Онлайн-запись', 'u.steps.1': 'Заполните форму', 'u.steps.2': 'Отправьте в WhatsApp', 'u.steps.3': 'Регистратура подтвердит время', 'u.pv.how': 'Откроется WhatsApp с готовым сообщением. Нажмите там «Отправить», чтобы закончить.', 'u.pv.sent': 'WhatsApp открыт. Нажмите там «Отправить», чтобы завершить запись.', 'u.pv.again': 'Открыть WhatsApp ещё раз', 'u.f.privacy': 'Сайт не сохраняет ваши данные. Они попадают только в сообщение WhatsApp, которое вы отправляете в регистратуру.', 'bp.privacy': 'Сайт не сохраняет ваши данные. Они попадают только в сообщение WhatsApp, которое вы отправляете в регистратуру.', 'bp.title': 'Запись на приём онлайн', 'u.msg.blank': 'ещё не заполнено', 'u.night.sub': 'Заполните форму и отправьте её в регистратуру через WhatsApp.', 'u.night.after': 'Затем нажмите «Отправить» в WhatsApp. Регистратура подтвердит время.', 'u.night.alt': 'Светящаяся вывеска MercyMed над входом в клинику ночью', 'u.night.credit': 'Фото: 2GIS', 'u.day.any': 'Любой', 'u.day.mon': 'Пн', 'u.day.tue': 'Вт', 'u.day.wed': 'Ср', 'u.day.thu': 'Чт', 'u.day.fri': 'Пт', 'u.f.time': 'Удобное время', 'time.any': 'Любое время', 'cb.msg.hi': 'Здравствуйте, MercyMed! Перезвоните мне, пожалуйста, чтобы записаться на приём.' },
    ky: { 'cta.online': 'Онлайн жазылуу', 'u.steps.1': 'Форманы толтуруңуз', 'u.steps.2': 'WhatsApp аркылуу жөнөтүңүз', 'u.steps.3': 'Каттоо бөлүмү убакытты ырастайт', 'u.pv.how': 'WhatsApp даяр билдирүү менен ачылат. Бүтүрүү үчүн ошол жерден «Жөнөтүү» баскычын басыңыз.', 'u.pv.sent': 'WhatsApp ачылды. Жазылууну бүтүрүү үчүн ошол жерден «Жөнөтүү» баскычын басыңыз.', 'u.pv.again': 'WhatsApp’ты кайра ачуу', 'u.f.privacy': 'Бул барак маалыматыңызды сактабайт. Алар каттоо бөлүмүнө жөнөтө турган WhatsApp билдирүүсүнө гана түшөт.', 'bp.privacy': 'Бул барак маалыматыңызды сактабайт. Алар каттоо бөлүмүнө жөнөтө турган WhatsApp билдирүүсүнө гана түшөт.', 'bp.title': 'Кабыл алууга онлайн жазылуу', 'u.msg.blank': 'али толтурула элек', 'u.night.sub': 'Форманы толтуруп, каттоо бөлүмүнө WhatsApp аркылуу жөнөтүңүз.', 'u.night.after': 'Андан соң WhatsApp’та «Жөнөтүү» баскычын басыңыз. Каттоо бөлүмү убакытты ырастайт.', 'u.night.alt': 'Клиниканын кире беришинде түнкүсүн жанып турган MercyMed жазуусу', 'u.night.credit': 'Сүрөт: 2GIS', 'u.day.any': 'Каалаган', 'u.day.mon': 'Дүй', 'u.day.tue': 'Шейш', 'u.day.wed': 'Шарш', 'u.day.thu': 'Бейш', 'u.day.fri': 'Жума', 'u.f.time': 'Ыңгайлуу убакыт', 'time.any': 'Каалаган', 'cb.msg.hi': 'Саламатсызбы, MercyMed! Кабыл алууга жазылуу үчүн мага кайра чалып коюңузчу.' }
  };
  for (const l in online) Object.assign(window.I18N[l], online[l]);
})();

/* Demo wording, used while LIVE_BOOKING is false in app.js: nothing is sent. It replaces the live wording above for the
   same keys. ru and ky are drafts for the clinic. */
window.I18N_DEMO = (() => {
  const mk = (sub, after, sent, privacy, note, doneT, doneP) => ({
    'u.night.sub': sub, 'u.night.after': after, 'u.pv.how': after, 'u.pv.sent': sent, 'u.f.privacy': privacy, 'bp.privacy': privacy,
    'cb.note': note, 'cb.done.t': doneT, 'cb.done.p': doneP
  });
  return {
    en: mk('Fill in the form to see how booking would work. In this demo nothing is sent.',
      'Demo: this button sends nothing. On the live site it opens WhatsApp with your request, and you press send there.',
      'Demo only: nothing was sent. Reception would reply on WhatsApp to confirm your time.',
      'This page does not save or send your details.',
      'Demo: this sends nothing. On the live site WhatsApp opens with your request, and reception calls you back Mon–Fri 9:00–17:00.',
      'Demo: nothing was sent',
      'This is how it would look on the live site. Your request was not sent or saved, and reception will not call you.'),
    ru: mk('Заполните форму, чтобы увидеть, как работает запись. В демо ничего не отправляется.',
      'Демо: кнопка ничего не отправляет. На рабочем сайте она откроет WhatsApp с вашей заявкой, а отправите её вы.',
      'Только демо: ничего не отправлено. Регистратура ответила бы в WhatsApp и подтвердила время.',
      'Сайт не сохраняет и не отправляет ваши данные.',
      'Демо: ничего не отправляется. На рабочем сайте откроется WhatsApp с вашей заявкой, а регистратура перезвонит в Пн–Пт 9:00–17:00.',
      'Демо: ничего не отправлено',
      'Так это выглядело бы на рабочем сайте. Заявка не отправлена и не сохранена, регистратура вам не перезвонит.'),
    ky: mk('Жазылуу кантип иштээрин көрүү үчүн форманы толтуруңуз. Демодо эч нерсе жөнөтүлбөйт.',
      'Демо: бул баскыч эч нерсе жөнөтпөйт. Иштеп жаткан сайтта ал WhatsAppты өтүнүчүңүз менен ачат, жөнөтүүнү өзүңүз басасыз.',
      'Демо гана: эч нерсе жөнөтүлгөн жок. Каттоо бөлүмү WhatsApp аркылуу жооп берип, убакытты ырастамак.',
      'Бул барак маалыматыңызды сактабайт жана жөнөтпөйт.',
      'Демо: эч нерсе жөнөтүлбөйт. Иштеп жаткан сайтта WhatsApp өтүнүчүңүз менен ачылат, каттоо бөлүмү Дш–Жм 9:00–17:00 кайра чалат.',
      'Демо: эч нерсе жөнөтүлгөн жок',
      'Иштеп жаткан сайтта ушундай көрүнмөк. Өтүнүч жөнөтүлгөн да, сакталган да жок, каттоо бөлүмү сизге чалбайт.')
  };
})();
