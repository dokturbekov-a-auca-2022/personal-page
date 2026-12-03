/* Homepage copy for the Family refinement. The same dictionaries power the original language switcher. */
const familyCopy = {
  en: {
    'family.testsShort':'Tests and scans',
    'family.identity':'MercyMed family clinic · Bishkek', 'family.reception':'Contact reception',
    'family.newHere':'First time at MercyMed?', 'home.hero.title':'Care for <em>every age</em>, all under one roof.',
    'home.hero.sub':'From a baby’s first check-up to a parent’s everyday care, our family doctors and pediatricians welcome the whole family.',
    'family.team':'Meet the people who care for you', 'family.meet':'Explore the medical team',
    'family.before':'Before your first visit', 'family.q1':'Who confirms my visit?', 'family.a1':'Reception confirms the time of a real visit. You can try the request process here with sample details.',
    'family.q2':'Which language can I use?', 'family.a2':'Consultation and report languages depend on the clinician. Tell reception which language works for you.',
    'family.q3':'Can I request a test?', 'family.a3':'Talk to a clinician first about the test you need. The team can then explain the next step.',
    'family.q4':'How do I find you?', 'family.a4':'The clinic is in Tunguch, Bishkek, near Ayu Grand. Check the entrance and opening hours with reception before travelling.'
  },
  ru: {
    'family.testsShort':'Анализы и УЗИ',
    'family.identity':'Семейная клиника MercyMed · Бишкек', 'family.reception':'Связаться с регистратурой',
    'family.newHere':'Впервые в MercyMed?', 'home.hero.title':'Забота о <em>всей семье</em> под одной крышей.',
    'home.hero.sub':'От первого осмотра малыша до заботы о здоровье родителей. В MercyMed детей и взрослых принимают семейные врачи и педиатры.',
    'family.team':'Врачи нашей клиники', 'family.meet':'Познакомиться с командой',
    'family.before':'Перед первым визитом', 'family.q1':'Кто подтвердит запись?', 'family.a1':'Время приёма подтверждает регистратура. На сайте можно попробовать демо записи с вымышленными данными.',
    'family.q2':'На каком языке пройдёт приём?', 'family.a2':'Язык консультации и заключения зависит от врача. Сообщите регистратуре, какой язык вам удобен.',
    'family.q3':'Как записаться на обследование?', 'family.a3':'Сначала обсудите с врачом, какое обследование вам нужно. Команда подскажет дальнейшие шаги.',
    'family.q4':'Как найти клинику?', 'family.a4':'Клиника находится в микрорайоне Тунгуч в Бишкеке, рядом с «Аю Гранд». Перед поездкой уточните у регистратуры, где вход и в какое время можно прийти.'
  },
  ky: {
    'family.testsShort':'Анализдер',
    'family.identity':'MercyMed үй-бүлөлүк клиникасы · Бишкек', 'family.reception':'Каттоо бөлүмү менен байланышуу',
    'family.newHere':'MercyMed клиникасына биринчи жолу келесизби?', 'home.hero.title':'<em>Бүт үй-бүлөгө</em> бир жерде кам көрөбүз.',
    'home.hero.sub':'Ымыркайдын биринчи текшерүүсүнөн ата-эненин ден соолугуна чейин. MercyMed клиникасында балдарды жана чоңдорду үй-бүлөлүк дарыгерлер менен педиатрлар кабыл алышат.',
    'family.team':'Биздин дарыгерлер', 'family.meet':'Команда менен таанышуу',
    'family.before':'Биринчи кабыл алууга чейин', 'family.q1':'Убакытты ким ырастайт?', 'family.a1':'Кабыл алуу убактысын каттоо бөлүмү ырастайт. Сайттан ойдон чыгарылган маалыматтар менен өтүнмө берүүнүн үлгүсүн көрө аласыз.',
    'family.q2':'Кабыл алуу кайсы тилде өтөт?', 'family.a2':'Кеңештин жана корутундунун тили дарыгерге жараша болот. Кайсы тил ыңгайлуу экенин каттоо бөлүмүнө айтыңыз.',
    'family.q3':'Текшерүүгө кантип жазылсам болот?', 'family.a3':'Кайсы текшерүү керек экенин адегенде дарыгер менен талкуулаңыз. Андан кийин команда кийинки кадамды түшүндүрөт.',
    'family.q4':'Клиниканы кантип тапсам болот?', 'family.a4':'Клиника Бишкектин Тунгуч кичи районунда, «Аю Гранддын» жанында. Жолго чыгардан мурда кире беришти жана иш убактысын каттоо бөлүмүнөн тактаңыз.'
  }
};
for (const [language, content] of Object.entries(familyCopy)) {
  Object.assign(window.I18N[language], content);
}
