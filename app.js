<<<<<<< HEAD
  //  FEEDBACK 
=======
  // ── FEEDBACK ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  // Paste your Google Form link between the quotes. Until you do, the Feedback button stays hidden.
  const FEEDBACK_FORM_URL = 'https://forms.gle/zoz3EM2DoamZBUrv7';

  function openFeedback() {
    if (!FEEDBACK_FORM_URL) return;
    window.open(FEEDBACK_FORM_URL, '_blank', 'noopener');
  }

  (function initFeedbackButton() {
    const btn = document.getElementById('feedback-btn');
    if (btn && FEEDBACK_FORM_URL) btn.hidden = false;
  })();

  const CITY_CONTEXT = {
    mussoorie: {
      label: 'Mussoorie',
      mapHighlights: 'Lal Tibba, Kempty Falls, Mall Road, temples and walking trails.',
      mapQuery: 'Mussoorie Uttarakhand tourist places',
      communityPlaceholder: 'e.g. Where can I find local food near Mall Road?'
    },
    chakrata: {
      label: 'Chakrata',
      mapHighlights: 'Tiger Falls, Deoban Forest, Chilmiri Neck and Chakrata town.',
      mapQuery: 'Chakrata Uttarakhand tourist places',
      communityPlaceholder: 'e.g. What should I know before visiting Tiger Falls?'
    },
    banaras: {
      label: 'Banaras',
      mapHighlights: 'Kashi Vishwanath Temple, Assi Ghat, Dashashwamedh Ghat and Varanasi’s old-city lanes.',
      mapQuery: 'Varanasi Uttar Pradesh tourist places',
      communityPlaceholder: 'e.g. When is a good time to visit Dashashwamedh Ghat?'
    }
  };
  let selectedCity = 'mussoorie';

  function updateSharedCityContent() {
    const city = CITY_CONTEXT[selectedCity];
    const mapTitle = document.getElementById('shared-map-title');
    const mapDescription = document.getElementById('shared-map-description');
    const mapLink = document.getElementById('shared-map-link');
    if (mapTitle) mapTitle.textContent = `Map of ${city.label}`;
    if (mapDescription) mapDescription.textContent = `Explore ${city.mapHighlights}`;
    if (mapLink) {
      mapLink.textContent = `Explore ${city.label} on Google Maps ↗`;
      mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(city.mapQuery)}`;
    }

    const breadcrumb = document.getElementById('community-breadcrumb');
    const subtitle = document.getElementById('community-subtitle');
    const questionInput = document.getElementById('community-question');
    if (breadcrumb) breadcrumb.textContent = `${city.label} / Community`;
    if (subtitle) subtitle.textContent = `Get real answers from ${city.label} locals`;
    if (questionInput) questionInput.placeholder = city.communityPlaceholder;
    renderCommunityQuestions();
  }

  const COMMUNITY_STORAGE_KEY = 'safar-community-questions-v1';
  const COMMUNITY_MAX_QUESTION_LENGTH = 300;

  function getCommunityStorageKey(city) {
    return `${COMMUNITY_STORAGE_KEY}:${city}`;
  }

  function loadCommunityQuestions(city) {
    const saved = localStorage.getItem(getCommunityStorageKey(city));
    if (!saved) return [];
    const questions = JSON.parse(saved);
    if (!Array.isArray(questions) || !questions.every(item =>
      item && typeof item.question === 'string' && typeof item.createdAt === 'string'
    )) {
      throw new Error('Saved community questions have an invalid format.');
    }
    return questions;
  }

  function renderCommunityQuestions() {
    const container = document.getElementById('community-recent-questions');
    if (!container) return;
    container.replaceChildren();

    let questions;
    try {
      questions = loadCommunityQuestions(selectedCity);
    } catch (error) {
      console.error('Could not load saved Ask a Local questions.', error);
      container.textContent = 'Saved questions could not be loaded from this browser.';
      return;
    }

    if (!questions.length) {
      const empty = document.createElement('div');
      empty.style.cssText = 'background:#fff;border-radius:14px;padding:14px;color:#777;font-size:13px';
      empty.textContent = 'No questions posted for this city yet. Be the first to ask.';
      container.appendChild(empty);
      return;
    }

    questions.forEach(item => {
      const card = document.createElement('div');
      card.style.cssText = 'background:#fff;border-radius:14px;padding:14px;box-shadow:0 2px 8px rgba(0,0,0,0.06);margin-bottom:10px';
      const title = document.createElement('div');
      title.style.cssText = 'font-size:13px;font-weight:600;color:#1a1a2e';
      title.textContent = item.question;
      const meta = document.createElement('div');
      meta.style.cssText = 'font-size:11px;color:#888;margin-top:4px';
      const postedDate = new Date(item.createdAt);
      meta.textContent = Number.isNaN(postedDate.getTime())
        ? `Posted by you · ${CITY_CONTEXT[selectedCity].label}`
        : `Posted by you · ${postedDate.toLocaleString()}`;
      const status = document.createElement('div');
      status.style.cssText = 'margin-top:10px;background:#f4f6fb;border-radius:10px;padding:10px;font-size:11px;font-weight:700;color:#b45309';
      status.textContent = '… Awaiting a local answer';
      card.append(title, meta, status);
      container.appendChild(card);
    });
  }

  function submitCommunityQuestion(event) {
    event.preventDefault();
    const input = document.getElementById('community-question');
    const status = document.getElementById('community-post-status');
    const question = input.value.trim();
    if (!question) {
      status.textContent = 'Enter a question before posting.';
      input.focus();
      return;
    }
    if (question.length > COMMUNITY_MAX_QUESTION_LENGTH) {
      status.textContent = `Keep your question under ${COMMUNITY_MAX_QUESTION_LENGTH} characters.`;
      input.focus();
      return;
    }

    try {
      const questions = loadCommunityQuestions(selectedCity);
      questions.unshift({ question, createdAt: new Date().toISOString() });
      localStorage.setItem(getCommunityStorageKey(selectedCity), JSON.stringify(questions));
    } catch (error) {
      console.error('Could not save the Ask a Local question.', error);
      status.textContent = 'Your question could not be saved. Check browser storage and try again.';
      return;
    }

    input.value = '';
    status.textContent = 'Question posted to this device’s recent questions.';
    renderCommunityQuestions();
  }

<<<<<<< HEAD
  //  NAVIGATION 
=======
  // ── NAVIGATION ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  function goTo(screen) {
    const target = document.getElementById('screen-' + screen);
    if (!target) return;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    target.classList.add('active');
      if (screen === 'map' || screen === 'community') updateSharedCityContent();
<<<<<<< HEAD
    document.title = 'Safar';
=======
    document.title = 'सfar';
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
    window.scrollTo(0,0);
    updateNav(screen);
  }

  function updateNav(screen) {
    const map = { home:'explore', temples:'explore', selfie:'explore', hidden:'explore', treks:'explore', market:'explore', food:'explore', stay:'explore', plan:'plan', community:'community', map:'map', profile:'profile', city:'explore', 'chakrata-home':'explore', 'chakrata-temples':'explore', 'chakrata-treks':'explore', 'chakrata-selfie':'explore', 'chakrata-food':'explore', 'chakrata-stay':'explore', 'chakrata-hidden':'explore', 'chakrata-market':'explore' };
    const active = map[screen] || 'explore';
    document.querySelectorAll('.nav-item').forEach(n => {
      n.classList.remove('active');
      n.querySelector('.nav-label').style.color = '';
      const dot = n.querySelector('.nav-active-dot');
      if (dot) dot.remove();
    });
    const el = document.getElementById('nav-' + active);
    if (el) {
      el.classList.add('active');
      el.querySelector('.nav-label').style.color = '#1a3a5c';
      const dot = document.createElement('div');
      dot.className = 'nav-active-dot';
      el.appendChild(dot);
    }
  }

<<<<<<< HEAD
  //  CITY SELECT 
=======
  // ── CITY SELECT ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  function setSelectedCity(city) {
    if (!Object.prototype.hasOwnProperty.call(CITY_CONTEXT, city)) {
      console.error(`Unknown destination: ${city}`);
      return false;
    }
    if (selectedCity !== city) {
      const questionInput = document.getElementById('community-question');
      const postStatus = document.getElementById('community-post-status');
      if (questionInput) questionInput.value = '';
      if (postStatus) postStatus.textContent = '';
    }
    selectedCity = city;
    const planSelect = document.getElementById('plan-city-select');
    if (planSelect) planSelect.value = city;
    const planBreadcrumb = document.getElementById('plan-city-breadcrumb');
    const resultCity = document.getElementById('plan-result-city');
    if (planBreadcrumb) planBreadcrumb.textContent = CITY_CONTEXT[city].label;
    if (resultCity) resultCity.textContent = CITY_CONTEXT[city].label;
    updateSharedCityContent();
    return true;
  }

  function goToSelectedCity() {
    goTo(selectedCity === 'chakrata' ? 'chakrata-home'
      : selectedCity === 'banaras' ? 'banaras-home'
        : 'home');
  }

  function selectCity(city) {
    if (!setSelectedCity(city)) return;
    resetPlan();
    if (city === 'chakrata') goTo('chakrata-home');
    else if (city === 'banaras') goTo('banaras-home');
    else goTo('home');
  }

  const BANARAS_GHATS = [
    'Assi Ghat',
    'Ganga Mahal Ghat (I)',
    'Riwan (Rewa) Ghat',
    'Tulsi Ghat',
    'Bhadaini Ghat',
    'Janaki Ghat',
    'Mata Anandamai Ghat',
    'Vaccharaja Ghat',
    'Jain Ghat',
    'Nishadaraja Ghat',
    'Prabhu Ghat',
    'Panchkota Ghat',
    'Chet Singh Ghat',
    'Niranjani Ghat',
    'Mahanirvani Ghat',
    'Shivala Ghat',
    'Gularia Ghat',
    'Dandi Ghat',
    'Hanuman Ghat',
    'Prachina (Old) Hanuman Ghat',
    'Karnataka Ghat',
    'Harishchandra Ghat',
    'Lali Ghat',
    'Vijayanagaram Ghat',
    'Kedar Ghat',
    'Caowki (Chauki) Ghat',
    'Ksemesvara (Somesvara) Ghat',
    'Mansarovar Ghat',
    'Narada Ghat',
    'Raja Ghat (Amrut Rao)',
    'Khori Ghat',
    'Pandey Ghat',
    'Sarveshvara Ghat',
    'Digpatia Ghat',
    'Causatthi Ghat',
    'Rana Mahal Ghat',
    'Darbhanga Ghat',
    'Munshi Ghat',
    'Ahilyabai Ghat',
    'Sitala Ghat',
    'Dashashwamedh Ghat',
    'Prayag Ghat',
    'Rajendra Prasad Ghat',
    'Man Mandir Ghat',
    'Tripura Bhairavi Ghat',
    'Mira (Meer) Ghat',
    'Yajneshvara (Naya) Ghat',
    'Nepali Ghat',
    'Lalita Ghat',
    'Bauli / Umaraogiri / Amroha Ghat',
    'Jalasen (Jalasayi) Ghat',
    'Kshiriki Ghat',
    'Manikarnika Ghat',
    'Bajirao Ghat',
    'Scindia Ghat',
    'Sankatha Ghat',
    'Ganga Mahal Ghat (II)',
    'Bhonsale Ghat',
    'Naya Ghat',
    'Genesa / Agnishvara Ghat',
    'Mehta Ghat',
    'Rama Ghat',
    'Jatara Ghat',
    'Raja Gwalior Ghat',
    'Mangala Gauri (Bala) Ghat',
    'Venimadhava Ghat',
    'Panchaganga Ghat',
    'Durga Ghat',
    'Brahma Ghat',
    'Bundi Parakota Ghat',
    'Adi Shitala Ghat',
    'Lal Ghat',
    'Hanumanagardh Ghat',
    'Gaya (Gai) Ghat',
    'Badri Narayana Ghat',
    'Trilochan Ghat',
    'Gola Ghat',
    'Nandesvara (Nandu) Ghat',
    'Sakka Ghat',
    'Telia Nala Ghat',
    'Naya (Phuta) Ghat',
    'Prahalada Ghat',
    'Raja Ghat (Bhaisasur Rajghat / Malaviya Bridge)',
    'Adi Keshava Ghat',
    'Sant Ravidas Ghat',
    'Nishad Ghat',
    'Rani Ghat'
  ];
  const BANARAS_CREMATION_GHATS = new Set(['Harishchandra Ghat', 'Manikarnika Ghat']);
  const BANARAS_LANDMARK_GHATS = new Set([
    'Assi Ghat', 'Tulsi Ghat', 'Chet Singh Ghat', 'Harishchandra Ghat',
    'Kedar Ghat', 'Darbhanga Ghat', 'Manikarnika Ghat', 'Dashashwamedh Ghat',
    'Man Mandir Ghat', 'Scindia Ghat', 'Panchaganga Ghat', 'Lalita Ghat',
    'Adi Keshava Ghat', 'Sant Ravidas Ghat'
  ]);
  const BANARAS_CATEGORIES = [
    {
<<<<<<< HEAD
      id:'food', title:'Food', icon:'', subtitle:'Banarasi classics, street snacks and local favourites',
      filters:[['all','All'],['street','Street Food'],['sweets','Sweets'],['meal','Meals'],['cafe','Cafes']],
      items:[
        {name:'Kachori Sabzi at Kachori Gali',icon:'',type:'Breakfast · Street Food',tags:'street meal',rating:'Local favourite',location:'Kachori Gali, near Vishwanath Temple',desc:'A crisp, flaky kachori served with a fragrant, spiced potato curry. A much-loved breakfast around the old-city lanes; go early and expect a busy, standing-room experience.',tip:'Ask for the fresh batch and mind the hot curry.'},
        {name:'Tamatar Chaat',icon:'',type:'Street Food · Vegetarian',tags:'street',rating:'Local favourite',location:'Godowlia and old-city chaat stalls',desc:'A distinctly Banarasi chaat made with cooked tomatoes, spices, crisp toppings and often served in a leaf bowl. Each stall has its own balance of tang, heat and crunch.',tip:'Choose a busy stall where food is being cooked fresh.'},
        {name:'Banarasi Chooda Matar',icon:'',type:'Seasonal · Breakfast',tags:'meal street',rating:'Seasonal favourite',location:'Local breakfast shops across the city',desc:'Flattened rice cooked with green peas, warming spices and fresh herbs. This winter-season breakfast is one of the city’s comforting local dishes.',tip:'Most commonly found during the cooler months.'},
        {name:'Malaiyyo',icon:'',type:'Seasonal Sweet',tags:'sweets street',rating:'Seasonal favourite',location:'Old-city sweet shops and Thatheri Bazaar',desc:'An airy, saffron-scented milk foam traditionally enjoyed in winter mornings. It is delicate and seasonal, so availability varies by weather and shop.',tip:'Try it early in the day in winter; it does not travel well.'},
        {name:'Banarasi Paan',icon:'',type:'Local Speciality',tags:'street sweets',rating:'City classic',location:'Paan shops around Chowk and Godowlia',desc:'A celebrated local preparation wrapped in a betel leaf, with fillings that vary from sweet to strongly flavoured. Ask the vendor what is in each version.',tip:'Tell the vendor your preference and ask about ingredients.'},
        {name:'Baati Chokha',icon:'',type:'Traditional Meal',tags:'meal',rating:'Popular',location:'Restaurants and local eateries in Varanasi',desc:'Roasted wheat baati served with chokha made from roasted vegetables, often alongside lentils and chutney. A hearty meal inspired by the region’s wider food traditions.',tip:'Check spice and serving size before ordering.'},
        {name:'Lassi at Blue Lassi Shop',icon:'',type:'Lassi · Vegetarian',tags:'street cafe',rating:'Popular',location:'Manikarnika Ghat area, old city',desc:'A well-known old-city lassi stop offering thick yoghurt drinks with different fruit and sweet toppings. The narrow lanes can be crowded, so allow time to walk there.',tip:'Confirm current opening hours locally; lanes are easier on foot.'},
        {name:'Banarasi Thali',icon:'',type:'Regional Meal',tags:'meal',rating:'Local favourite',location:'Traditional restaurants across Varanasi',desc:'A filling regional meal with seasonal vegetables, lentils, breads and accompaniments. Menus vary by restaurant and season.',tip:'Ask which dishes are freshly prepared that day.'}
      ]
    },
    {
      id:'stay', title:'Stay', icon:'', subtitle:'Choose a base that suits your pace and plans',
      filters:[['all','All'],['budget','Budget'],['heritage','Heritage'],['comfort','Comfort'],['river','By the River']],
      items:[
        {name:'Old City Guesthouses',icon:'',type:'Guesthouse · Budget',tags:'budget heritage',rating:'Explore options',location:'Lahori Tola and old-city lanes',desc:'Small guesthouses put you close to temples, bazaars and the ghats. Room size, vehicle access and noise levels vary considerably from lane to lane.',tip:'Confirm exact lane access, stairs, air-conditioning and cancellation terms before booking.'},
        {name:'Assi Ghat Homestays',icon:'',type:'Homestay · Neighbourhood Stay',tags:'budget comfort river',rating:'Explore options',location:'Assi Ghat neighbourhood',desc:'A calmer southern base with cafes, riverside walks and access to the ghat area. It is still a lively neighbourhood, especially around events and peak season.',tip:'Check walking distance to your preferred ghat and the latest guest reviews.'},
        {name:'Heritage Havelis',icon:'',type:'Heritage Stay',tags:'heritage comfort',rating:'Explore options',location:'Old Varanasi and riverfront areas',desc:'Restored historic homes offer distinctive architecture and courtyards. Facilities and accessibility differ between properties.',tip:'Ask about lift access, river views, stairs and what is included in the room rate.'},
        {name:'Cantonment Hotels',icon:'',type:'Hotel · Comfort',tags:'comfort',rating:'Explore options',location:'Varanasi Cantonment',desc:'A practical area for larger hotels, road access and onward travel. Reaching the old city generally requires a taxi or auto-rickshaw.',tip:'Compare transfer time to the ghats at the time of day you plan to travel.'},
        {name:'Riverside Guesthouses',icon:'',type:'Guesthouse · River Area',tags:'river budget',rating:'Explore options',location:'Selected riverfront neighbourhoods',desc:'Some stays overlook the Ganges or sit close to the ghats. River views and access depend on the exact property and season.',tip:'Verify the room’s actual view and seasonal riverfront access directly with the property.'}
      ]
    },
    {
      id:'visit', title:'Must Visit', icon:'', subtitle:'Landmarks, riverfronts and living cultural heritage',
      filters:[['all','All'],['ghat','Ghats'],['history','History'],['culture','Culture'],['museum','Museums']],
      items:[
        {name:'Dashashwamedh Ghat',icon:'',type:'Ghat · Riverfront',tags:'ghat culture',moods:'religious photography family',rating:'Iconic landmark',location:'Central riverfront, Varanasi',desc:'One of the city’s best-known ghats, with a lively riverfront and the evening Ganga Aarti nearby. Crowds can be substantial, especially around ceremonies.',tip:'Arrive early for a viewing spot and follow local crowd and safety guidance.'},
        {name:'Assi Ghat',icon:'',type:'Ghat · Neighbourhood',tags:'ghat culture',moods:'relaxing budget family photography',rating:'Popular',location:'Southern Varanasi',desc:'A major southern ghat and a popular starting point for riverfront walks. The area has cafes and cultural activity, with schedules changing through the year.',tip:'Check the day’s event timings locally rather than relying on old schedules.'},
        {name:'Sarnath',icon:'',type:'Buddhist Heritage · Museum',tags:'history culture museum',moods:'religious family relaxing photography',rating:'Major heritage site',location:'About 10 km north-east of central Varanasi',desc:'An important Buddhist pilgrimage and archaeological area associated with the Buddha’s first sermon. The archaeological site and museum have separate visitor rules and hours.',tip:'Check official opening hours and museum closure days before travelling.'},
        {name:'Ramnagar Fort and Museum',icon:'',type:'Fort · Museum',tags:'history museum',moods:'adventure family photography',rating:'Historic landmark',location:'Ramnagar, across the river from the central ghats',desc:'A historic riverside fort complex with a museum collection. Access and operating hours can vary; allow time for the trip across the river.',tip:'Check current access and transport options before setting out.'},
        {name:'Banaras Hindu University',icon:'',type:'University · Campus',tags:'culture history',moods:'relaxing budget family photography',rating:'Historic institution',location:'Lanka, south Varanasi',desc:'A major university campus with wide avenues and cultural institutions. Visitors should respect campus rules and avoid entering restricted areas.',tip:'Check whether the specific museum or campus venue you want to visit is open.'}
      ]
    },
    {
      id:'ghats', title:'Ghats', icon:'', subtitle:'The commonly counted 84 ghats, plus other named riverfront ghats',
=======
      id:'food', title:'Food', icon:'🍜', subtitle:'Banarasi classics, street snacks and local favourites',
      filters:[['all','All'],['street','Street Food'],['sweets','Sweets'],['meal','Meals'],['cafe','Cafes']],
      items:[
        {name:'Kachori Sabzi at Kachori Gali',icon:'🥘',type:'Breakfast · Street Food',tags:'street meal',rating:'Local favourite',location:'Kachori Gali, near Vishwanath Temple',desc:'A crisp, flaky kachori served with a fragrant, spiced potato curry. A much-loved breakfast around the old-city lanes; go early and expect a busy, standing-room experience.',tip:'Ask for the fresh batch and mind the hot curry.'},
        {name:'Tamatar Chaat',icon:'🍅',type:'Street Food · Vegetarian',tags:'street',rating:'Local favourite',location:'Godowlia and old-city chaat stalls',desc:'A distinctly Banarasi chaat made with cooked tomatoes, spices, crisp toppings and often served in a leaf bowl. Each stall has its own balance of tang, heat and crunch.',tip:'Choose a busy stall where food is being cooked fresh.'},
        {name:'Banarasi Chooda Matar',icon:'🍚',type:'Seasonal · Breakfast',tags:'meal street',rating:'Seasonal favourite',location:'Local breakfast shops across the city',desc:'Flattened rice cooked with green peas, warming spices and fresh herbs. This winter-season breakfast is one of the city’s comforting local dishes.',tip:'Most commonly found during the cooler months.'},
        {name:'Malaiyyo',icon:'🍨',type:'Seasonal Sweet',tags:'sweets street',rating:'Seasonal favourite',location:'Old-city sweet shops and Thatheri Bazaar',desc:'An airy, saffron-scented milk foam traditionally enjoyed in winter mornings. It is delicate and seasonal, so availability varies by weather and shop.',tip:'Try it early in the day in winter; it does not travel well.'},
        {name:'Banarasi Paan',icon:'🍃',type:'Local Speciality',tags:'street sweets',rating:'City classic',location:'Paan shops around Chowk and Godowlia',desc:'A celebrated local preparation wrapped in a betel leaf, with fillings that vary from sweet to strongly flavoured. Ask the vendor what is in each version.',tip:'Tell the vendor your preference and ask about ingredients.'},
        {name:'Baati Chokha',icon:'🫓',type:'Traditional Meal',tags:'meal',rating:'Popular',location:'Restaurants and local eateries in Varanasi',desc:'Roasted wheat baati served with chokha made from roasted vegetables, often alongside lentils and chutney. A hearty meal inspired by the region’s wider food traditions.',tip:'Check spice and serving size before ordering.'},
        {name:'Lassi at Blue Lassi Shop',icon:'🥛',type:'Lassi · Vegetarian',tags:'street cafe',rating:'Popular',location:'Manikarnika Ghat area, old city',desc:'A well-known old-city lassi stop offering thick yoghurt drinks with different fruit and sweet toppings. The narrow lanes can be crowded, so allow time to walk there.',tip:'Confirm current opening hours locally; lanes are easier on foot.'},
        {name:'Banarasi Thali',icon:'🍛',type:'Regional Meal',tags:'meal',rating:'Local favourite',location:'Traditional restaurants across Varanasi',desc:'A filling regional meal with seasonal vegetables, lentils, breads and accompaniments. Menus vary by restaurant and season.',tip:'Ask which dishes are freshly prepared that day.'}
      ]
    },
    {
      id:'stay', title:'Stay', icon:'🏨', subtitle:'Choose a base that suits your pace and plans',
      filters:[['all','All'],['budget','Budget'],['heritage','Heritage'],['comfort','Comfort'],['river','By the River']],
      items:[
        {name:'Old City Guesthouses',icon:'🏘️',type:'Guesthouse · Budget',tags:'budget heritage',rating:'Explore options',location:'Lahori Tola and old-city lanes',desc:'Small guesthouses put you close to temples, bazaars and the ghats. Room size, vehicle access and noise levels vary considerably from lane to lane.',tip:'Confirm exact lane access, stairs, air-conditioning and cancellation terms before booking.'},
        {name:'Assi Ghat Homestays',icon:'🏡',type:'Homestay · Neighbourhood Stay',tags:'budget comfort river',rating:'Explore options',location:'Assi Ghat neighbourhood',desc:'A calmer southern base with cafes, riverside walks and access to the ghat area. It is still a lively neighbourhood, especially around events and peak season.',tip:'Check walking distance to your preferred ghat and the latest guest reviews.'},
        {name:'Heritage Havelis',icon:'🪷',type:'Heritage Stay',tags:'heritage comfort',rating:'Explore options',location:'Old Varanasi and riverfront areas',desc:'Restored historic homes offer distinctive architecture and courtyards. Facilities and accessibility differ between properties.',tip:'Ask about lift access, river views, stairs and what is included in the room rate.'},
        {name:'Cantonment Hotels',icon:'🏨',type:'Hotel · Comfort',tags:'comfort',rating:'Explore options',location:'Varanasi Cantonment',desc:'A practical area for larger hotels, road access and onward travel. Reaching the old city generally requires a taxi or auto-rickshaw.',tip:'Compare transfer time to the ghats at the time of day you plan to travel.'},
        {name:'Riverside Guesthouses',icon:'🌊',type:'Guesthouse · River Area',tags:'river budget',rating:'Explore options',location:'Selected riverfront neighbourhoods',desc:'Some stays overlook the Ganges or sit close to the ghats. River views and access depend on the exact property and season.',tip:'Verify the room’s actual view and seasonal riverfront access directly with the property.'}
      ]
    },
    {
      id:'visit', title:'Must Visit', icon:'🎡', subtitle:'Landmarks, riverfronts and living cultural heritage',
      filters:[['all','All'],['ghat','Ghats'],['history','History'],['culture','Culture'],['museum','Museums']],
      items:[
        {name:'Dashashwamedh Ghat',icon:'🌅',type:'Ghat · Riverfront',tags:'ghat culture',moods:'religious photography family',rating:'Iconic landmark',location:'Central riverfront, Varanasi',desc:'One of the city’s best-known ghats, with a lively riverfront and the evening Ganga Aarti nearby. Crowds can be substantial, especially around ceremonies.',tip:'Arrive early for a viewing spot and follow local crowd and safety guidance.'},
        {name:'Assi Ghat',icon:'🪔',type:'Ghat · Neighbourhood',tags:'ghat culture',moods:'relaxing budget family photography',rating:'Popular',location:'Southern Varanasi',desc:'A major southern ghat and a popular starting point for riverfront walks. The area has cafes and cultural activity, with schedules changing through the year.',tip:'Check the day’s event timings locally rather than relying on old schedules.'},
        {name:'Sarnath',icon:'☸️',type:'Buddhist Heritage · Museum',tags:'history culture museum',moods:'religious family relaxing photography',rating:'Major heritage site',location:'About 10 km north-east of central Varanasi',desc:'An important Buddhist pilgrimage and archaeological area associated with the Buddha’s first sermon. The archaeological site and museum have separate visitor rules and hours.',tip:'Check official opening hours and museum closure days before travelling.'},
        {name:'Ramnagar Fort and Museum',icon:'🏰',type:'Fort · Museum',tags:'history museum',moods:'adventure family photography',rating:'Historic landmark',location:'Ramnagar, across the river from the central ghats',desc:'A historic riverside fort complex with a museum collection. Access and operating hours can vary; allow time for the trip across the river.',tip:'Check current access and transport options before setting out.'},
        {name:'Banaras Hindu University',icon:'🎓',type:'University · Campus',tags:'culture history',moods:'relaxing budget family photography',rating:'Historic institution',location:'Lanka, south Varanasi',desc:'A major university campus with wide avenues and cultural institutions. Visitors should respect campus rules and avoid entering restricted areas.',tip:'Check whether the specific museum or campus venue you want to visit is open.'}
      ]
    },
    {
      id:'ghats', title:'Ghats', icon:'🌅', subtitle:'The commonly counted 84 ghats, plus other named riverfront ghats',
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
      filters:[['all','All Ghats'],['landmark','Landmarks'],['cremation','Cremation']],
      items:BANARAS_GHATS.map(name => {
        const cremation = BANARAS_CREMATION_GHATS.has(name);
        const landmark = BANARAS_LANDMARK_GHATS.has(name);
        return {
          name,
<<<<<<< HEAD
          icon:cremation ? '' : '',
=======
          icon:cremation ? '🪔' : '🌅',
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
          type:cremation ? 'Cremation Ghat · Riverfront' : 'Ghat · Riverfront',
          tags:`river${landmark ? ' landmark' : ''}${cremation ? ' cremation' : ''}`,
          rating:landmark ? 'Recognized riverfront landmark' : 'Named Varanasi riverfront ghat',
          location:'Along the Ganges riverfront, Varanasi',
          desc:cremation
            ? 'An active cremation ghat of deep religious significance. Observe from a respectful distance; access and local customs take priority.'
            : 'Part of Varanasi’s named riverfront ghats. Its appearance, access and activity can change with river levels and local conditions.',
          tip:cremation
            ? 'Do not photograph funeral rites or people without explicit permission.'
            : 'Check current river levels and local access; be respectful of worship and private activities.'
        };
      })
    },
    {
<<<<<<< HEAD
      id:'temples', title:'Temples', icon:'', subtitle:'Sacred sites and places of worship around Varanasi',
      filters:[['all','All'],['shiva','Shiva'],['devi','Devi'],['buddhist','Buddhist'],['heritage','Heritage']],
      items:[
        {name:'Kashi Vishwanath Temple',icon:'',type:'Shiva Temple · Sacred Site',tags:'shiva heritage',rating:'Major pilgrimage site',location:'Vishwanath Gali, old city',desc:'One of Hinduism’s most revered Shiva temples, in the dense old-city precinct. Entry procedures, security restrictions and queues can change.',tip:'Check current official entry guidance; carry only permitted items and allow time for security.'},
        {name:'Sankat Mochan Hanuman Temple',icon:'',type:'Hanuman Temple',tags:'devi heritage',rating:'Beloved local temple',location:'Durgakund area, south Varanasi',desc:'A prominent temple dedicated to Hanuman, with a steady flow of devotees. Please observe worship etiquette and keep belongings secure.',tip:'Be mindful of crowds and avoid carrying food openly around monkeys.'},
        {name:'Durga Kund Temple',icon:'',type:'Durga Temple',tags:'devi heritage',rating:'Historic temple',location:'Durgakund, south Varanasi',desc:'A distinctive red temple beside a historic tank, dedicated to Goddess Durga. Dress respectfully and follow site guidance.',tip:'Pair a visit with nearby temples while being considerate of worshippers.'},
        {name:'New Vishwanath Temple (BHU)',icon:'',type:'Shiva Temple · Campus',tags:'shiva heritage',rating:'University landmark',location:'Banaras Hindu University campus',desc:'A large white-marble temple on the BHU campus, open to visitors subject to campus and temple rules.',tip:'Check access arrangements and combine with other permitted campus visits.'},
        {name:'Tulsi Manas Temple',icon:'',type:'Rama Temple · Heritage',tags:'heritage',rating:'Cultural landmark',location:'Durgakund area, south Varanasi',desc:'A temple associated with the Ramcharitmanas tradition, with verses displayed on its walls. Access to interior areas may depend on the time and local rules.',tip:'Keep voices low and follow photography restrictions on site.'},
        {name:'Mulagandha Kuti Vihara',icon:'',type:'Buddhist Temple · Sarnath',tags:'buddhist heritage',rating:'Sarnath landmark',location:'Sarnath',desc:'A prominent Buddhist temple in Sarnath, known for its murals and tranquil grounds. It is an active place of worship; follow posted visitor guidance.',tip:'Combine with the Sarnath archaeological site and check opening hours before travelling.'}
      ]
    },
    {
      id:'selfie', title:'Photo Spots', icon:'', subtitle:'River scenes, architecture and memorable city views',
      filters:[['all','All'],['river','River Views'],['architecture','Architecture'],['sunrise','Sunrise'],['heritage','Heritage']],
      items:[
        {name:'Assi Ghat at Sunrise',icon:'',type:'River View · Sunrise',tags:'river sunrise',rating:'Early start recommended',location:'Assi Ghat',desc:'The riverfront takes on a quieter rhythm in the early morning. Boat activity and light vary with season and weather.',tip:'Use licensed boat operators and follow life-jacket and river-safety instructions.'},
        {name:'Dashashwamedh Riverfront',icon:'',type:'River View · Evening',tags:'river heritage',rating:'Iconic view',location:'Dashashwamedh Ghat',desc:'A striking view of the old-city riverfront, especially around evening ceremonies. Expect dense crowds and limited space during major events.',tip:'Keep valuables secure and do not block access for worshippers.'},
        {name:'Manikarnika Ghat Viewpoint',icon:'',type:'Historic Riverfront',tags:'river heritage',rating:'Culturally sensitive site',location:'Central riverfront',desc:'An active cremation ghat of deep religious significance. Observe from a respectful distance; photography and commercial activity may be restricted.',tip:'Do not photograph funeral rites or people without explicit permission.'},
        {name:'Ramnagar Fort Riverside',icon:'',type:'Architecture · River View',tags:'architecture heritage river',rating:'Historic setting',location:'Ramnagar',desc:'The fort’s old walls and river setting create a distinctive architectural backdrop. Public access and viewpoint options vary.',tip:'Respect posted restrictions and check access before travelling.'},
        {name:'BHU New Vishwanath Temple',icon:'',type:'Architecture · Campus',tags:'architecture heritage',rating:'Peaceful campus setting',location:'BHU campus',desc:'The white-marble temple and broad campus setting offer a different atmosphere from the old-city lanes.',tip:'Follow campus guidelines and avoid photographing worshippers without consent.'}
      ]
    },
    {
      id:'hidden', title:'Hidden Gems', icon:'', subtitle:'Quieter corners and local experiences beyond the busiest lanes',
      filters:[['all','All'],['craft','Craft'],['quiet','Quiet'],['culture','Culture'],['nature','Nature']],
      items:[
        {name:'Bajardiha Silk-Weaving Neighbourhood',icon:'',type:'Craft · Community',tags:'craft culture',rating:'Local craft tradition',location:'Southern Varanasi',desc:'Varanasi’s weaving communities keep a renowned silk and brocade tradition alive. Visits should be arranged respectfully and directly with a workshop or guide.',tip:'Ask permission before entering workshops or taking photographs; agree on prices before a purchase.'},
        {name:'Lalita Ghat and Nepali Temple',icon:'',type:'Architecture · Riverfront',tags:'quiet heritage',rating:'Distinctive architecture',location:'Northern stretch of the old-city riverfront',desc:'A quieter riverfront corner known for its wood-carved Nepali-style temple. Access can be affected by river levels and local conditions.',tip:'Check safe access locally, especially during high water.'},
        {name:'Sankat Mochan Area Morning Walk',icon:'',type:'Neighbourhood · Culture',tags:'quiet culture',rating:'Local morning atmosphere',location:'Southern Varanasi',desc:'Explore the lanes around the temple in the morning, when the neighbourhood is active with everyday routines and local food stalls.',tip:'Keep the route flexible and be considerate around places of worship.'},
        {name:'Chunar Fort Day Trip',icon:'',type:'History · Day Trip',tags:'heritage nature',rating:'Regional excursion',location:'Chunar, outside Varanasi',desc:'A historic fort overlooking the Ganges, outside the city. Transport and access take planning, and the site may have operational restrictions.',tip:'Confirm opening status and transport before making the day trip.'},
        {name:'Weaver’s Cooperative Visit',icon:'',type:'Craft · Local Experience',tags:'craft culture',rating:'Responsible shopping',location:'Varanasi weaving districts',desc:'A cooperative or community-led visit can help explain the process behind Banarasi textiles and support makers directly.',tip:'Arrange in advance and ask how purchases support the artisans.'}
      ]
    },
    {
      id:'treks', title:'Walks', icon:'', subtitle:'Explore on foot with practical routes through the old city',
      filters:[['all','All'],['river','River Walk'],['heritage','Heritage Walk'],['spiritual','Spiritual'],['easy','Easy']],
      items:[
        {name:'Assi to Dashashwamedh Ghat Walk',icon:'',type:'Riverfront Walk · Easy',tags:'river easy',rating:'Allow time for stops',location:'Southern to central riverfront',desc:'Follow the ghats north along the Ganges, stopping where public access is open. The walk is atmospheric but surfaces and steps can be uneven.',tip:'Wear comfortable shoes and check river level and access conditions.'},
        {name:'Old City Heritage-Lane Walk',icon:'',type:'Heritage Walk · Guided',tags:'heritage spiritual',rating:'Guide recommended',location:'Vishwanath Gali and nearby lanes',desc:'A guided walk can help navigate the narrow lanes and explain the city’s layered history. Routes may change around temple security and ceremonies.',tip:'Use a reputable local guide and keep clear of emergency and worship access.'},
        {name:'Sarnath Archaeological Circuit',icon:'',type:'Heritage Walk · Easy',tags:'heritage easy',rating:'Half-day visit',location:'Sarnath',desc:'Explore the archaeological remains and museum area on foot. Plan separately for site and museum hours, ticketing and closure days.',tip:'Check official timings and bring water, especially in hot weather.'},
        {name:'BHU Campus Stroll',icon:'',type:'Campus Walk · Easy',tags:'easy heritage',rating:'Relaxed pace',location:'Banaras Hindu University',desc:'A relaxed walk through public areas of the large university campus, with the New Vishwanath Temple among the landmarks.',tip:'Follow campus access rules and avoid restricted academic areas.'},
        {name:'Sunrise Ghat Walk',icon:'',type:'River Walk · Spiritual',tags:'river spiritual',rating:'Early morning',location:'Assi Ghat and adjoining ghats',desc:'Start at first light and walk a short section of the riverfront while the city wakes. Keep the route short if steps or river access are crowded.',tip:'Stay on public paths and follow local safety advice near the water.'}
      ]
    },
    {
      id:'market', title:'Local Market', icon:'', subtitle:'Textiles, crafts, sweets and the old-city bazaar lanes',
      filters:[['all','All'],['silk','Silk'],['craft','Crafts'],['food','Food'],['bazaar','Bazaar']],
      items:[
        {name:'Thatheri Bazaar',icon:'',type:'Old Bazaar · Metalwork',tags:'bazaar craft',rating:'Historic market lane',location:'Old Varanasi',desc:'A traditional bazaar area associated with metalware and everyday old-city commerce. Shops, stock and opening hours differ.',tip:'Confirm material, workmanship and return terms before purchasing.'},
        {name:'Banarasi Silk Weavers',icon:'',type:'Textile · Silk',tags:'silk craft',rating:'City speciality',location:'Weaving neighbourhoods and authorised showrooms',desc:'Banarasi silk and brocade are signature crafts of the city. Quality, weave, materials and prices vary widely between products.',tip:'Ask for a clear invoice and written details of fabric and materials.'},
        {name:'Vishwanath Gali',icon:'',type:'Pilgrimage Bazaar',tags:'bazaar food craft',rating:'Busy old-city lane',location:'Near Kashi Vishwanath Temple',desc:'A lively lane with devotional goods, snacks and small shops near the temple precinct. Security checks and crowd flow can affect access.',tip:'Travel light and follow current temple entry directions.'},
        {name:'Godowlia Market',icon:'',type:'Local Bazaar',tags:'bazaar food',rating:'Central shopping area',location:'Godowlia crossing',desc:'A busy central market area for daily goods, food and local shopping. Traffic and pedestrian congestion are common.',tip:'Walking is often easier than arranging a vehicle through the busiest lanes.'},
        {name:'Chowk Sweets and Paan',icon:'',type:'Food · Local Speciality',tags:'food bazaar',rating:'Local favourite',location:'Chowk, old Varanasi',desc:'The Chowk area is known for traditional sweet shops and paan sellers. Recipes and ingredients differ from shop to shop.',tip:'Check ingredients and freshness, especially if you have dietary restrictions.'}
=======
      id:'temples', title:'Temples', icon:'🛕', subtitle:'Sacred sites and places of worship around Varanasi',
      filters:[['all','All'],['shiva','Shiva'],['devi','Devi'],['buddhist','Buddhist'],['heritage','Heritage']],
      items:[
        {name:'Kashi Vishwanath Temple',icon:'🛕',type:'Shiva Temple · Sacred Site',tags:'shiva heritage',rating:'Major pilgrimage site',location:'Vishwanath Gali, old city',desc:'One of Hinduism’s most revered Shiva temples, in the dense old-city precinct. Entry procedures, security restrictions and queues can change.',tip:'Check current official entry guidance; carry only permitted items and allow time for security.'},
        {name:'Sankat Mochan Hanuman Temple',icon:'🙏',type:'Hanuman Temple',tags:'devi heritage',rating:'Beloved local temple',location:'Durgakund area, south Varanasi',desc:'A prominent temple dedicated to Hanuman, with a steady flow of devotees. Please observe worship etiquette and keep belongings secure.',tip:'Be mindful of crowds and avoid carrying food openly around monkeys.'},
        {name:'Durga Kund Temple',icon:'🔴',type:'Durga Temple',tags:'devi heritage',rating:'Historic temple',location:'Durgakund, south Varanasi',desc:'A distinctive red temple beside a historic tank, dedicated to Goddess Durga. Dress respectfully and follow site guidance.',tip:'Pair a visit with nearby temples while being considerate of worshippers.'},
        {name:'New Vishwanath Temple (BHU)',icon:'🕉️',type:'Shiva Temple · Campus',tags:'shiva heritage',rating:'University landmark',location:'Banaras Hindu University campus',desc:'A large white-marble temple on the BHU campus, open to visitors subject to campus and temple rules.',tip:'Check access arrangements and combine with other permitted campus visits.'},
        {name:'Tulsi Manas Temple',icon:'📖',type:'Rama Temple · Heritage',tags:'heritage',rating:'Cultural landmark',location:'Durgakund area, south Varanasi',desc:'A temple associated with the Ramcharitmanas tradition, with verses displayed on its walls. Access to interior areas may depend on the time and local rules.',tip:'Keep voices low and follow photography restrictions on site.'},
        {name:'Mulagandha Kuti Vihara',icon:'☸️',type:'Buddhist Temple · Sarnath',tags:'buddhist heritage',rating:'Sarnath landmark',location:'Sarnath',desc:'A prominent Buddhist temple in Sarnath, known for its murals and tranquil grounds. It is an active place of worship; follow posted visitor guidance.',tip:'Combine with the Sarnath archaeological site and check opening hours before travelling.'}
      ]
    },
    {
      id:'selfie', title:'Photo Spots', icon:'🤳', subtitle:'River scenes, architecture and memorable city views',
      filters:[['all','All'],['river','River Views'],['architecture','Architecture'],['sunrise','Sunrise'],['heritage','Heritage']],
      items:[
        {name:'Assi Ghat at Sunrise',icon:'🌄',type:'River View · Sunrise',tags:'river sunrise',rating:'Early start recommended',location:'Assi Ghat',desc:'The riverfront takes on a quieter rhythm in the early morning. Boat activity and light vary with season and weather.',tip:'Use licensed boat operators and follow life-jacket and river-safety instructions.'},
        {name:'Dashashwamedh Riverfront',icon:'🪔',type:'River View · Evening',tags:'river heritage',rating:'Iconic view',location:'Dashashwamedh Ghat',desc:'A striking view of the old-city riverfront, especially around evening ceremonies. Expect dense crowds and limited space during major events.',tip:'Keep valuables secure and do not block access for worshippers.'},
        {name:'Manikarnika Ghat Viewpoint',icon:'🌊',type:'Historic Riverfront',tags:'river heritage',rating:'Culturally sensitive site',location:'Central riverfront',desc:'An active cremation ghat of deep religious significance. Observe from a respectful distance; photography and commercial activity may be restricted.',tip:'Do not photograph funeral rites or people without explicit permission.'},
        {name:'Ramnagar Fort Riverside',icon:'🏰',type:'Architecture · River View',tags:'architecture heritage river',rating:'Historic setting',location:'Ramnagar',desc:'The fort’s old walls and river setting create a distinctive architectural backdrop. Public access and viewpoint options vary.',tip:'Respect posted restrictions and check access before travelling.'},
        {name:'BHU New Vishwanath Temple',icon:'🕉️',type:'Architecture · Campus',tags:'architecture heritage',rating:'Peaceful campus setting',location:'BHU campus',desc:'The white-marble temple and broad campus setting offer a different atmosphere from the old-city lanes.',tip:'Follow campus guidelines and avoid photographing worshippers without consent.'}
      ]
    },
    {
      id:'hidden', title:'Hidden Gems', icon:'💎', subtitle:'Quieter corners and local experiences beyond the busiest lanes',
      filters:[['all','All'],['craft','Craft'],['quiet','Quiet'],['culture','Culture'],['nature','Nature']],
      items:[
        {name:'Bajardiha Silk-Weaving Neighbourhood',icon:'🧵',type:'Craft · Community',tags:'craft culture',rating:'Local craft tradition',location:'Southern Varanasi',desc:'Varanasi’s weaving communities keep a renowned silk and brocade tradition alive. Visits should be arranged respectfully and directly with a workshop or guide.',tip:'Ask permission before entering workshops or taking photographs; agree on prices before a purchase.'},
        {name:'Lalita Ghat and Nepali Temple',icon:'🪷',type:'Architecture · Riverfront',tags:'quiet heritage',rating:'Distinctive architecture',location:'Northern stretch of the old-city riverfront',desc:'A quieter riverfront corner known for its wood-carved Nepali-style temple. Access can be affected by river levels and local conditions.',tip:'Check safe access locally, especially during high water.'},
        {name:'Sankat Mochan Area Morning Walk',icon:'🌳',type:'Neighbourhood · Culture',tags:'quiet culture',rating:'Local morning atmosphere',location:'Southern Varanasi',desc:'Explore the lanes around the temple in the morning, when the neighbourhood is active with everyday routines and local food stalls.',tip:'Keep the route flexible and be considerate around places of worship.'},
        {name:'Chunar Fort Day Trip',icon:'🏯',type:'History · Day Trip',tags:'heritage nature',rating:'Regional excursion',location:'Chunar, outside Varanasi',desc:'A historic fort overlooking the Ganges, outside the city. Transport and access take planning, and the site may have operational restrictions.',tip:'Confirm opening status and transport before making the day trip.'},
        {name:'Weaver’s Cooperative Visit',icon:'🪡',type:'Craft · Local Experience',tags:'craft culture',rating:'Responsible shopping',location:'Varanasi weaving districts',desc:'A cooperative or community-led visit can help explain the process behind Banarasi textiles and support makers directly.',tip:'Arrange in advance and ask how purchases support the artisans.'}
      ]
    },
    {
      id:'treks', title:'Walks', icon:'🥾', subtitle:'Explore on foot with practical routes through the old city',
      filters:[['all','All'],['river','River Walk'],['heritage','Heritage Walk'],['spiritual','Spiritual'],['easy','Easy']],
      items:[
        {name:'Assi to Dashashwamedh Ghat Walk',icon:'🚶',type:'Riverfront Walk · Easy',tags:'river easy',rating:'Allow time for stops',location:'Southern to central riverfront',desc:'Follow the ghats north along the Ganges, stopping where public access is open. The walk is atmospheric but surfaces and steps can be uneven.',tip:'Wear comfortable shoes and check river level and access conditions.'},
        {name:'Old City Heritage-Lane Walk',icon:'🏘️',type:'Heritage Walk · Guided',tags:'heritage spiritual',rating:'Guide recommended',location:'Vishwanath Gali and nearby lanes',desc:'A guided walk can help navigate the narrow lanes and explain the city’s layered history. Routes may change around temple security and ceremonies.',tip:'Use a reputable local guide and keep clear of emergency and worship access.'},
        {name:'Sarnath Archaeological Circuit',icon:'☸️',type:'Heritage Walk · Easy',tags:'heritage easy',rating:'Half-day visit',location:'Sarnath',desc:'Explore the archaeological remains and museum area on foot. Plan separately for site and museum hours, ticketing and closure days.',tip:'Check official timings and bring water, especially in hot weather.'},
        {name:'BHU Campus Stroll',icon:'🌳',type:'Campus Walk · Easy',tags:'easy heritage',rating:'Relaxed pace',location:'Banaras Hindu University',desc:'A relaxed walk through public areas of the large university campus, with the New Vishwanath Temple among the landmarks.',tip:'Follow campus access rules and avoid restricted academic areas.'},
        {name:'Sunrise Ghat Walk',icon:'🌅',type:'River Walk · Spiritual',tags:'river spiritual',rating:'Early morning',location:'Assi Ghat and adjoining ghats',desc:'Start at first light and walk a short section of the riverfront while the city wakes. Keep the route short if steps or river access are crowded.',tip:'Stay on public paths and follow local safety advice near the water.'}
      ]
    },
    {
      id:'market', title:'Local Market', icon:'🛒', subtitle:'Textiles, crafts, sweets and the old-city bazaar lanes',
      filters:[['all','All'],['silk','Silk'],['craft','Crafts'],['food','Food'],['bazaar','Bazaar']],
      items:[
        {name:'Thatheri Bazaar',icon:'🪙',type:'Old Bazaar · Metalwork',tags:'bazaar craft',rating:'Historic market lane',location:'Old Varanasi',desc:'A traditional bazaar area associated with metalware and everyday old-city commerce. Shops, stock and opening hours differ.',tip:'Confirm material, workmanship and return terms before purchasing.'},
        {name:'Banarasi Silk Weavers',icon:'🧵',type:'Textile · Silk',tags:'silk craft',rating:'City speciality',location:'Weaving neighbourhoods and authorised showrooms',desc:'Banarasi silk and brocade are signature crafts of the city. Quality, weave, materials and prices vary widely between products.',tip:'Ask for a clear invoice and written details of fabric and materials.'},
        {name:'Vishwanath Gali',icon:'🪔',type:'Pilgrimage Bazaar',tags:'bazaar food craft',rating:'Busy old-city lane',location:'Near Kashi Vishwanath Temple',desc:'A lively lane with devotional goods, snacks and small shops near the temple precinct. Security checks and crowd flow can affect access.',tip:'Travel light and follow current temple entry directions.'},
        {name:'Godowlia Market',icon:'🛍️',type:'Local Bazaar',tags:'bazaar food',rating:'Central shopping area',location:'Godowlia crossing',desc:'A busy central market area for daily goods, food and local shopping. Traffic and pedestrian congestion are common.',tip:'Walking is often easier than arranging a vehicle through the busiest lanes.'},
        {name:'Chowk Sweets and Paan',icon:'🍬',type:'Food · Local Speciality',tags:'food bazaar',rating:'Local favourite',location:'Chowk, old Varanasi',desc:'The Chowk area is known for traditional sweet shops and paan sellers. Recipes and ingredients differ from shop to shop.',tip:'Check ingredients and freshness, especially if you have dietary restrictions.'}
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
      ]
    }
  ];

  function renderBanarasScreens() {
    const home = document.getElementById('screen-banaras-home');
    if (!home) return;
    const categoryTiles = BANARAS_CATEGORIES.filter(category => category.id !== 'visit').map(category =>
      `<div class="cat-item" onclick="goTo('banaras-${category.id}')"><div class="cat-icon">${category.icon}</div><span class="cat-label">${category.title}</span></div>`
    ).join('');
    const highlights = BANARAS_CATEGORIES.find(category => category.id === 'visit').items
      .map(place => `<div class="place-card" data-moods="${place.moods}" onclick="goTo('banaras-visit')"><div class="card-img bg-orange">${place.icon}<span class="card-badge">Explore</span></div><div class="card-body"><div class="card-name">${place.name}</div><div class="card-meta"><span class="card-rating">${place.rating}</span></div><span class="card-tag">${place.type}</span></div></div>`)
      .join('');
    const moodFilters = `<div class="section" style="padding-top:18px"><div class="section-header"><span class="section-title">Explore by Mood</span></div><div class="mood-scroll">
<<<<<<< HEAD
      <div class="mood-chip active" onclick="setMood(this,'all')"> All</div>
      <div class="mood-chip" onclick="setMood(this,'adventure')"> Adventure</div>
      <div class="mood-chip" onclick="setMood(this,'relaxing')"> Relaxing</div>
      <div class="mood-chip" onclick="setMood(this,'budget')"> Budget</div>
      <div class="mood-chip" onclick="setMood(this,'family')"> Family</div>
      <div class="mood-chip" onclick="setMood(this,'religious')"> Religious</div>
      <div class="mood-chip" onclick="setMood(this,'photography')"> Photography</div>
=======
      <div class="mood-chip active" onclick="setMood(this,'all')">✨ All</div>
      <div class="mood-chip" onclick="setMood(this,'adventure')">🏔️ Adventure</div>
      <div class="mood-chip" onclick="setMood(this,'relaxing')">😌 Relaxing</div>
      <div class="mood-chip" onclick="setMood(this,'budget')">💰 Budget</div>
      <div class="mood-chip" onclick="setMood(this,'family')">👨‍👩‍👧 Family</div>
      <div class="mood-chip" onclick="setMood(this,'religious')">🙏 Religious</div>
      <div class="mood-chip" onclick="setMood(this,'photography')">📸 Photography</div>
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
    </div></div>`;
    home.innerHTML = `
      <div class="hero" style="background:linear-gradient(135deg,#7c2d12,#c2410c,#f59e0b)">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="top-bar">
<<<<<<< HEAD
            <div class="app-logo"><div class="logo-icon"></div><div><div class="app-name">Safar</div><div class="app-tagline">Travel like you know someone there.</div></div></div>
            <button onclick="goTo('city')" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer"> Cities</button>
          </div>
          <div class="hero-title">Welcome to Banaras </div>
          <div class="hero-subtitle">Explore Varanasi’s ghats, food, living traditions and old-city lanes.</div>
          <div style="margin-top:8px"><span style="background:rgba(255,255,255,0.15);color:#fff;font-size:10px;font-weight:600;padding:3px 10px;border-radius:12px"> Varanasi · Uttar Pradesh · Ganges riverfront</span></div>
        </div>
      </div>
      <div class="search-wrapper"><div class="search-box"><span></span><input type="search" placeholder="Search places, food, stays..." aria-label="Search Banaras places, food, and stays" oninput="searchHome(this,'banaras')"/><button type="button" class="filter-btn" onclick="searchHome(this.parentElement.querySelector('input'),'banaras')">Search</button></div><div class="home-search-results" hidden></div></div>
      <div class="section"><div class="section-header"><span class="section-title">Explore by Category</span></div><div class="categories cards-scroll category-scroll">${categoryTiles}</div></div>
      ${moodFilters}
      <div class="section" style="padding-top:18px"><div class="section-header"><span class="section-title"> City Highlights</span></div><div class="cards-scroll">${highlights}</div></div>
      <div class="ask-local-banner" onclick="goTo('banaras-treks')" style="background:linear-gradient(135deg,#7c2d12,#c2410c)">
        <div class="banner-icon"></div><div><div class="banner-title">Explore on Foot</div><div class="banner-sub">Discover heritage walks, ghats and sunrise routes</div></div><button class="banner-arrow">Open</button>
=======
            <div class="app-logo"><div class="logo-icon">🪔</div><div><div class="app-name">सfar</div><div class="app-tagline">Travel like you know someone there.</div></div></div>
            <button onclick="goTo('city')" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer">🏙️ Cities</button>
          </div>
          <div class="hero-title">Welcome to Banaras 🪔</div>
          <div class="hero-subtitle">Explore Varanasi’s ghats, food, living traditions and old-city lanes.</div>
          <div style="margin-top:8px"><span style="background:rgba(255,255,255,0.15);color:#fff;font-size:10px;font-weight:600;padding:3px 10px;border-radius:12px">📍 Varanasi · Uttar Pradesh · Ganges riverfront</span></div>
        </div>
      </div>
      <div class="search-wrapper"><div class="search-box"><span>🔍</span><input type="search" placeholder="Search places, food, stays..." aria-label="Search Banaras places, food, and stays" oninput="searchHome(this,'banaras')"/><button type="button" class="filter-btn" onclick="searchHome(this.parentElement.querySelector('input'),'banaras')">Search</button></div><div class="home-search-results" hidden></div></div>
      <div class="section"><div class="section-header"><span class="section-title">Explore by Category</span></div><div class="categories cards-scroll category-scroll">${categoryTiles}</div></div>
      ${moodFilters}
      <div class="section" style="padding-top:18px"><div class="section-header"><span class="section-title">✨ City Highlights</span></div><div class="cards-scroll">${highlights}</div></div>
      <div class="ask-local-banner" onclick="goTo('banaras-treks')" style="background:linear-gradient(135deg,#7c2d12,#c2410c)">
        <div class="banner-icon">🚶</div><div><div class="banner-title">Explore on Foot</div><div class="banner-sub">Discover heritage walks, ghats and sunrise routes</div></div><button class="banner-arrow">→</button>
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
      </div><div class="nav-spacer"></div>`;

    BANARAS_CATEGORIES.forEach(category => {
      const screen = document.createElement('div');
      screen.className = 'screen';
      screen.id = `screen-banaras-${category.id}`;
      const filters = category.filters.map(([type, label], index) =>
        `<button type="button" class="filter-chip" ${index === 0 ? 'style="background:#9a3412;color:#fff;border-color:#9a3412"' : ''} onclick="setBanarasFilter(this,'${category.id}','${type}')">${label}</button>`
      ).join('');
<<<<<<< HEAD
      const cards = category.items.map((item, index) => 
        `<article class="temple-card" data-bn-tags="${item.tags}" data-name="${item.name}">
          <div class="card-top"><div class="card-emoji-box bg-orange">${item.icon}</div><div class="card-info">
            <div class="card-name2">${item.name}</div><span class="card-type">${item.type}</span>
            <div class="card-rating-row"><span class="verified-badge">Banaras guide</span></div>
            <div class="card-location"> ${item.location}</div>
          </div></div>
          <div class="card-desc2">${item.desc}</div>
          <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> ${item.tip}</div>
          <div class="card-actions"><button type="button" class="action-btn" style="background:#9a3412;color:#fff" aria-label="Directions to ${item.name}"> Directions</button><button type="button" class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button type="button" class="action-btn btn-share">Share</button></div>
        </article>`).join('');
      screen.innerHTML = `
        <div class="list-header" style="background:linear-gradient(135deg,#7c2d12,#c2410c,#f59e0b)">
          <div class="back-row"><button class="back-btn" onclick="goTo('banaras-home')">Back</button><span class="breadcrumb">Banaras / ${category.title}</span></div>
          <div class="list-header-title">${category.icon} ${category.title}</div><div class="list-header-sub">${category.subtitle}</div><div class="list-header-emoji">${category.icon}</div>
        </div>
        <div class="sticky-bar"><div class="search-row"><span></span><input type="search" placeholder="Search ${category.title.toLowerCase()}..." oninput="filterBanaras('${category.id}',this.value)" aria-label="Search Banaras ${category.title}"/></div><div class="filter-row">${filters}</div></div>
=======
      const cards = category.items.map((item, index) => `
        <article class="temple-card" data-bn-tags="${item.tags}" data-name="${item.name}">
          <div class="card-top"><div class="card-emoji-box bg-orange">${item.icon}</div><div class="card-info">
            <div class="card-name2">${item.name}</div><span class="card-type">${item.type}</span>
            <div class="card-rating-row"><span class="verified-badge">Banaras guide</span></div>
            <div class="card-location">📍 ${item.location}</div>
          </div></div>
          <div class="card-desc2">${item.desc}</div>
          <div class="sc-tip" style="margin:0 14px 10px"><strong>💡 Local Tip:</strong> ${item.tip}</div>
          <div class="card-actions"><button type="button" class="action-btn" style="background:#9a3412;color:#fff" aria-label="Directions to ${item.name}">🗺️ Directions</button><button type="button" class="action-btn btn-save-card" onclick="toggleSaveBtn(this)">🤍 Save</button><button type="button" class="action-btn btn-share">Share</button></div>
        </article>`).join('');
      screen.innerHTML = `
        <div class="list-header" style="background:linear-gradient(135deg,#7c2d12,#c2410c,#f59e0b)">
          <div class="back-row"><button class="back-btn" onclick="goTo('banaras-home')">←</button><span class="breadcrumb">Banaras / ${category.title}</span></div>
          <div class="list-header-title">${category.icon} ${category.title}</div><div class="list-header-sub">${category.subtitle}</div><div class="list-header-emoji">${category.icon}</div>
        </div>
        <div class="sticky-bar"><div class="search-row"><span>🔍</span><input type="search" placeholder="Search ${category.title.toLowerCase()}..." oninput="filterBanaras('${category.id}',this.value)" aria-label="Search Banaras ${category.title}"/></div><div class="filter-row">${filters}</div></div>
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
        <div class="count-bar">Showing <span id="banaras-${category.id}-count" style="color:#9a3412;font-weight:700">${category.items.length}</span> places</div>
        <div class="cards-list" id="banaras-${category.id}-cards">${cards}</div><div class="nav-spacer"></div>`;
      document.body.insertBefore(screen, document.getElementById('screen-chakrata-home'));
    });
  }

  const banarasFilters = Object.create(null);
  function setBanarasFilter(button, categoryId, filter) {
    button.closest('.filter-row').querySelectorAll('.filter-chip').forEach(chip => {
      chip.style.background = '';
      chip.style.color = '';
      chip.style.borderColor = '';
    });
    button.style.background = '#9a3412';
    button.style.color = '#fff';
    button.style.borderColor = '#9a3412';
    banarasFilters[categoryId] = filter;
    filterBanaras(categoryId);
  }

  function filterBanaras(categoryId, query) {
    const screen = document.getElementById(`screen-banaras-${categoryId}`);
    if (!screen) return;
    const input = screen.querySelector('.search-row input');
    const search = (query || input.value || '').trim().toLowerCase();
    const filter = banarasFilters[categoryId] || 'all';
    let visible = 0;
    screen.querySelectorAll('.temple-card').forEach(card => {
      const tags = card.dataset.bnTags || '';
      const matches = (filter === 'all' || tags.split(/\s+/).includes(filter)) &&
        (!search || card.textContent.toLowerCase().includes(search));
      card.style.display = matches ? 'block' : 'none';
      if (matches) visible++;
    });
    screen.querySelector(`#banaras-${categoryId}-count`).textContent = visible;
  }

<<<<<<< HEAD
  //  HOME 
=======
  // ── HOME ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  function setCat(el) {
    document.querySelectorAll('.cat-item').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
  }
  function setMood(button, mood) {
    const screen = button.closest('.screen');
    if (!screen) return;
    screen.querySelectorAll('.mood-chip').forEach(chip => {
      chip.classList.toggle('active', chip === button);
    });

    screen.querySelectorAll('.section').forEach(section => {
      const cards = section.querySelectorAll('.cards-scroll .place-card, .gem-card');
      if (!cards.length) return;
      let visible = 0;
      cards.forEach(card => {
        const moods = (card.dataset.moods || '').split(/\s+/);
        const matches = mood === 'all' || moods.includes(mood);
        card.style.display = matches ? '' : 'none';
        if (matches) visible++;
      });
      section.style.display = visible ? '' : 'none';
    });
  }

  const HOME_SEARCH_SCREEN_IDS = {
    mussoorie: ['screen-temples', 'screen-selfie', 'screen-hidden', 'screen-treks', 'screen-market', 'screen-food', 'screen-stay'],
    chakrata: ['screen-chakrata-temples', 'screen-chakrata-treks', 'screen-chakrata-selfie', 'screen-chakrata-food', 'screen-chakrata-stay', 'screen-chakrata-hidden', 'screen-chakrata-market'],
    banaras: BANARAS_CATEGORIES.map(category => `screen-banaras-${category.id}`)
  };

  function searchHome(input, city) {
    const wrapper = input.closest('.search-wrapper');
    const results = wrapper && wrapper.querySelector('.home-search-results');
    if (!results) return;

    const query = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!query) {
      results.hidden = true;
      return;
    }

    const matches = [];
    (HOME_SEARCH_SCREEN_IDS[city] || []).forEach(screenId => {
      const screen = document.getElementById(screenId);
      if (!screen) return;
      const breadcrumb = screen.querySelector('.breadcrumb');
      const category = breadcrumb ? breadcrumb.textContent.split('/').pop().trim() : 'Places';
      screen.querySelectorAll('.temple-card, .selfie-card, .stay-card, .featured-card').forEach(card => {
        if (!card.textContent.toLowerCase().includes(query)) return;
        const name = getCardName(card);
<<<<<<< HEAD
        matches.push({ screenId, route: screenId.replace(/screen-/, ''), category, name });
=======
        matches.push({ screenId, route: screenId.replace(/^screen-/, ''), category, name });
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
      });
    });

    const matchScore = name => {
      const normalizedName = name.toLowerCase();
      if (normalizedName === query) return 3;
      if (normalizedName.startsWith(query)) return 2;
      if (normalizedName.includes(query)) return 1;
      return 0;
    };
    matches.sort((a, b) => matchScore(b.name) - matchScore(a.name));
    if (!matches.length) {
      const empty = document.createElement('div');
      empty.className = 'home-search-empty';
      empty.textContent = 'No matching places found.';
      results.appendChild(empty);
      results.hidden = false;
      return;
    }

    matches.slice(0, 8).forEach(match => {
      const result = document.createElement('button');
      result.type = 'button';
      result.className = 'home-search-result';
      result.setAttribute('aria-label', `${match.name}, ${match.category}`);
      const name = document.createElement('span');
      name.className = 'home-search-result-name';
      name.textContent = match.name;
      const category = document.createElement('span');
      category.className = 'home-search-result-category';
      category.textContent = match.category;
      result.append(name, category);
      result.addEventListener('click', () => {
        const target = document.getElementById(match.screenId);
        const targetInput = target && target.querySelector('.search-row input');
        if (targetInput) {
          targetInput.value = input.value.trim();
          const allFilter = target.querySelector('.filter-chip');
          if (allFilter) allFilter.click();
          else targetInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
        input.value = '';
        results.hidden = true;
        goTo(match.route);
      });
      results.appendChild(result);
    });
    results.hidden = false;
  }

  function toggleCardSave(btn) {
<<<<<<< HEAD
    const isSaved = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', String(!isSaved));
    btn.textContent = isSaved ? 'Save' : 'Saved';
    btn.style.background = isSaved ? 'rgba(255,255,255,0.9)' : '#ffe4e6';
    btn.style.color = isSaved ? '#1a1a2e' : '#e11d48';
  }

  //  TEMPLES 
=======
    btn.textContent = btn.textContent === '🤍' ? '❤️' : '🤍';
  }

  // ── TEMPLES ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let templeFilter = 'all';
  function setTempleFilter(el, type) {
    document.querySelectorAll('#screen-temples .filter-chip').forEach(c => { c.classList.remove('temple-chip-active'); c.style.background=''; c.style.color=''; c.style.borderColor=''; });
    el.classList.add('temple-chip-active');
    el.style.background='#7b2d8b'; el.style.color='#fff'; el.style.borderColor='#7b2d8b';
    templeFilter = type; applyTempleFilter();
  }
  function filterTemples(q) { applyTempleFilter(q); }
  function applyTempleFilter(q) {
    q = (q || document.querySelector('#screen-temples .search-row input').value || '').toLowerCase();
    let v = 0;
    document.querySelectorAll('#temple-cards .temple-card').forEach(card => {
      const type = card.dataset.type, rating = parseFloat(card.dataset.rating), dist = parseFloat(card.dataset.dist);
      const text = card.textContent.toLowerCase();
      let show = true;
      if (templeFilter==='hindu' && type!=='hindu') show=false;
      if (templeFilter==='buddhist' && type!=='buddhist') show=false;
      if (templeFilter==='top' && rating<4.7) show=false;
      if (templeFilter==='nearby' && dist>8) show=false;
      if (q && !text.includes(q)) show=false;
      card.style.display = show ? 'block' : 'none';
      if (show) v++;
    });
    document.getElementById('temple-count').textContent = v;
  }

<<<<<<< HEAD
  //  SELFIE 
=======
  // ── SELFIE ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let selfieFilter = 'all';
  function setSelfieFilter(el, type) {
    document.querySelectorAll('#screen-selfie .filter-chip').forEach(c => { c.classList.remove('selfie-chip-active'); c.style.background=''; c.style.color=''; c.style.borderColor=''; });
    el.classList.add('selfie-chip-active');
    el.style.background='#d63384'; el.style.color='#fff'; el.style.borderColor='#d63384';
    selfieFilter = type; applySelfieFilter();
  }
  function filterSelfie(q) { applySelfieFilter(q); }
  function applySelfieFilter(q) {
    q = (q || document.querySelector('#screen-selfie .search-row input').value || '').toLowerCase();
    let v = 0;
    // featured card
    const feat = document.querySelector('.featured-card');
    const ftags = feat.dataset.tags, fname = feat.dataset.name;
    let sf = true;
    if (selfieFilter==='view' && !ftags.includes('view')) sf=false;
    if (selfieFilter==='sunset' && !ftags.includes('sunset')) sf=false;
    if (selfieFilter==='hidden' && !ftags.includes('hidden')) sf=false;
    if (q && !fname.includes(q)) sf=false;
    feat.style.display = sf ? 'block' : 'none';
    if (sf) v++;

    document.querySelectorAll('#selfie-cards .selfie-card').forEach(card => {
      const tags = card.dataset.tags, name = card.dataset.name;
      let show = true;
      if (selfieFilter==='view' && !tags.includes('view')) show=false;
      if (selfieFilter==='sunset' && !tags.includes('sunset')) show=false;
      if (selfieFilter==='hidden' && !tags.includes('hidden')) show=false;
      if (q && !name.includes(q) && !card.textContent.toLowerCase().includes(q)) show=false;
      card.style.display = show ? 'block' : 'none';
      if (show) v++;
    });
    document.getElementById('selfie-count').textContent = v;
  }

<<<<<<< HEAD
  // 
  // ITINERARY BUILDER
  // 
=======
  // ══════════════════════════════════════
  // ITINERARY BUILDER
  // ══════════════════════════════════════
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let selectedDays = 0, selectedStyle = '';
  let activeItineraryDays = [];
  const PLAN_CITY_LABELS = {
    mussoorie: 'Mussoorie',
    chakrata: 'Chakrata',
    banaras: 'Banaras'
  };
  const PLAN_CATEGORY_ORDER = {
    chakrata: {
      adventure: ['treks', 'selfie', 'hidden', 'temples'],
      family: ['selfie', 'food', 'temples', 'hidden', 'market'],
      spiritual: ['temples', 'hidden', 'market', 'food'],
      explorer: ['hidden', 'treks', 'selfie', 'market', 'temples']
    },
    banaras: {
      adventure: ['treks', 'hidden', 'selfie', 'visit', 'ghats'],
      family: ['visit', 'ghats', 'temples', 'food'],
      spiritual: ['temples', 'ghats', 'visit', 'treks'],
      explorer: ['hidden', 'market', 'treks', 'selfie', 'visit']
    }
  };

  function selectPlanCity(city) {
    if (!Object.prototype.hasOwnProperty.call(PLAN_CITY_LABELS, city)) {
      console.error(`Unknown itinerary city: ${city}`);
      return;
    }
    if (!setSelectedCity(city)) return;
    resetPlan();
  }

  function backToPlanCity() {
    goToSelectedCity();
  }

  function selectDays(el, days) {
    document.querySelectorAll('.day-btn').forEach(b => { b.style.border='2px solid #e0e0e0'; b.style.background='#fff'; b.querySelector('div:last-child').style.color='#999'; });
    el.style.border='2px solid #1b6ca8'; el.style.background='#e3f2fd';
    selectedDays = days; checkReady();
  }
  function selectStyle(el, style) {
    document.querySelectorAll('.style-btn').forEach(b => { b.style.border='2px solid #e0e0e0'; b.style.background='#fff'; });
    el.style.border='2px solid #1b6ca8'; el.style.background='#e3f2fd';
    selectedStyle = style; checkReady();
  }
  function checkReady() {
    const btn = document.getElementById('gen-btn');
    if (selectedDays && selectedStyle) { btn.style.opacity='1'; btn.style.pointerEvents='auto'; }
  }
  function resetPlan() {
    document.getElementById('plan-picker').style.display='block';
    document.getElementById('plan-result').style.display='none';
    selectedDays=0; selectedStyle='';
    activeItineraryDays = [];
    document.querySelectorAll('.day-btn').forEach(b=>{b.style.border='2px solid #e0e0e0';b.style.background='#fff';});
    document.querySelectorAll('.style-btn').forEach(b=>{b.style.border='2px solid #e0e0e0';b.style.background='#fff';});
    document.getElementById('gen-btn').style.opacity='0.4'; document.getElementById('gen-btn').style.pointerEvents='none';
  }

<<<<<<< HEAD
  //  DATA 
  const ITINERARY_DATA = {
    day1: {
      adventure: [
        { time:'5:30 AM', icon:'', title:'Lal Tibba Sunrise', type:'Selfie Spot', rating:' 4.9', dur:'1.5 hrs', dist:'5 km', desc:'Start your Mussoorie trip at the top. Trek up to the highest point for a Himalayan sunrise — Bandarpunch and Kedarnath are visible on clear days.', food:' Chai at Lal Tibba Binocular Café (₹20)', selfie:' Shoot from the telescope platform looking west', nearby:[{name:'Landour Loop Walk',tag:'Optional · 30 min · Free'}] },
        { time:'8:00 AM', icon:'', title:'Char Dukan, Landour', type:'Street Food', rating:' 4.7', dur:'1 hr', dist:'4 km', desc:'Walk down to Landour\'s iconic four-shop lane. Ruskin Bond\'s neighbourhood. Hot Maggi, omelette, and thick chai with a valley view.', food:' Maggi + egg omelette + masala chai (₹100 total)', selfie:' Stone steps and foggy lanes — dreamy morning shots', nearby:[{name:'Sisters Bazaar',tag:'Optional · 10 min walk · Artisan chocolates & jams'}] },
        { time:'11:00 AM', icon:'', title:'Gun Hill Ropeway', type:'Selfie Spot', rating:' 4.6', dur:'2 hrs', dist:'2 km', desc:'Take the ropeway up to Mussoorie\'s second-highest peak. 360 views of Doon Valley and the Himalayas. The ropeway ride itself is a photo opportunity.', food:' Bhutta (roasted corn) on the way up (₹20)', selfie:' Shoot from the top railing facing north for the best Himalayan backdrop', nearby:[{name:'Nag Devta Temple',tag:'Optional · 3 km · Quiet temple in deodar forest'}] },
        { time:'1:00 PM', icon:'', title:'Lunch at Kalsang Restaurant', type:'Restaurant', rating:' 4.5', dur:'1 hr', dist:'0.5 km', desc:'Best Tibetan food in Mussoorie. Steamed momos, thukpa, and laphing. Completely authentic, run by a Tibetan family.', food:' Momos (₹100) + Thukpa (₹120). Skip dessert here.', selfie:'', nearby:[] },
        { time:'3:00 PM', icon:'', title:'Kempty Falls', type:'Waterfall', rating:' 4.4', dur:'2 hrs', dist:'15 km', desc:'Mussoorie\'s most iconic waterfall — 40 ft drop into a natural pool. Fun, photogenic, and refreshing. Afternoon means fewer crowds than morning.', food:' Bhutta and pakoras at the stalls near the falls (₹30–50)', selfie:' Stand at the base of the fall for a dramatic upward shot', nearby:[{name:'Bhatta Falls',tag:'Optional · 7 km back · Uncrowded, forest waterfall — hidden gem'}] },
        { time:'6:00 PM', icon:'', title:'Mall Road Evening', type:'Experience', rating:' 4.5', dur:'2 hrs', dist:'0 km', desc:'The heart of Mussoorie comes alive at dusk. Shop for Pashmina shawls, wooden crafts, and Tibetan souvenirs. Street food everywhere.', food:' Lovely Omelette Centre (₹60) + jalebi from the sweet shop', selfie:' Evening lights on Mall Road at 7 PM — warm golden glow shots', nearby:[] }
      ],
      family: [
        { time:'8:00 AM', icon:'', title:'Company Garden', type:'Garden', rating:' 4.3', dur:'1.5 hrs', dist:'2 km', desc:'Start your day at this colourful botanical garden. Manicured lawns, seasonal flowers, fountains, and a small toy train. Perfect for kids to run around.', food:' Ice cream and corn stalls inside the garden (₹30–50)', selfie:' Flower beds + family group shots near the central fountain', nearby:[{name:'Camel\'s Back Road',tag:'Optional · 0.5 km · Flat paved walk, great for strollers'}] },
        { time:'10:00 AM', icon:'', title:'Gun Hill Ropeway', type:'Selfie Spot', rating:' 4.6', dur:'2 hrs', dist:'2 km', desc:'Kids love the ropeway! Take the cable car up for valley views. Easy walk at the top. Doon Valley visible on one side, Himalayas on the other.', food:' Bhutta (roasted corn) at the top (₹20)', selfie:' Family shot with the entire Doon Valley in the background', nearby:[{name:'Nag Devta Temple',tag:'Optional · 3 km · Quiet, easy visit with kids'}] },
        { time:'12:30 PM', icon:'', title:'Lunch — Lovely Omelette Centre + Nearby', type:'Street Food', rating:' 4.5', dur:'1 hr', dist:'0 km', desc:'Quick, filling, and delicious. Omelettes, sandwiches, and hot Maggi on Mall Road. Kids and adults both love it. Very affordable.', food:' Cheese omelette + toast per person (₹60–80)', selfie:'', nearby:[] },
        { time:'2:00 PM', icon:'', title:'Kempty Falls', type:'Waterfall', rating:' 4.4', dur:'2.5 hrs', dist:'15 km', desc:'A must-do with family. Kids can splash in the natural pool at the base. Take a local taxi — the drive itself is scenic and enjoyable.', food:' Stalls at the falls for bhutta, pakoras, and cold drinks', selfie:' Kids at the waterfall base — classic Mussoorie family photo', nearby:[{name:'Doma\'s Inn',tag:'Optional · On way back · Great momos for a quick snack'}] },
        { time:'5:30 PM', icon:'', title:'Mall Road & Tibetan Market', type:'Shopping', rating:' 4.5', dur:'2 hrs', dist:'0 km', desc:'Evening stroll on Mall Road. Shop for woollen caps, shawls, wooden toys, and Tibetan trinkets. Great for picking up souvenirs.', food:' Singori sweet (₹25) + kulhad doodh (₹30) — must try with kids', selfie:' Kids with street food on Mall Road — always great shots', nearby:[] }
      ],
      spiritual: [
        { time:'6:00 AM', icon:'', title:'Maa Surkanda Devi Temple', type:'Temple', rating:' 4.8', dur:'4 hrs', dist:'24 km', desc:'Start your spiritual journey at the highest-rated temple in the region. A Shakti Peetha on a hilltop in Dhanaulti — take the ropeway or trek 2 km uphill. Stunning Himalayan views.', food:' Prasad and tea at the temple complex', selfie:' Temple entrance with Himalayan backdrop — stunning at dawn', nearby:[{name:'Dhanaulti Eco Park',tag:'Optional · 2 km · Pine forest park, very peaceful'}] },
        { time:'11:00 AM', icon:'', title:'Prakasheshwar Mahadev Mandir', type:'Temple', rating:' 4.7', dur:'1.5 hrs', dist:'8 km', desc:'Ancient Shiva temple in Khala Gaon on the way back from Dhanaulti. Peaceful atmosphere, spiritual energy, especially on Monday mornings.', food:' Chai at the small stalls nearby (₹15)', selfie:' Stone temple entrance framed by deodar trees', nearby:[{name:'Santura Devi Temple',tag:'Optional · 2 km · Hilltop shrine, short walk, valley views'}] },
        { time:'1:30 PM', icon:'', title:'Garhwali Thali Lunch', type:'Restaurant', rating:' Local Fav', dur:'1 hr', dist:'~5 km', desc:'After morning temple visits, have an authentic Garhwali thali — chainsoo, kafuli, aloo gutke, phannu, rice, and roti. The ideal mountain meal.', food:' Full thali at a local dhaba (₹120–180)', selfie:'', nearby:[] },
        { time:'3:30 PM', icon:'', title:'Jwala Devi Temple', type:'Temple', rating:' 4.6', dur:'2 hrs', dist:'7 km', desc:'Dedicated to Goddess Durga on Benog Tibba at 2,100 m. Reached via a short forest trek. Serene, less crowded, with dense oak forest all around.', food:' Fresh air and forest surroundings — bring your own water', selfie:' Forest trail on the way up — natural, spiritual photography', nearby:[{name:'Benog Wildlife Sanctuary',tag:'Optional · Same area · Himalayan birds & wildlife'}] },
        { time:'6:00 PM', icon:'', title:'Shedup Choepelling Temple', type:'Buddhist Temple', rating:' 4.8', dur:'1.5 hrs', dist:'4 km', desc:'End your spiritual day at the Tibetan Buddhist monastery in Happy Valley. Prayer flags, monks, butter lamps, and a giant Buddha statue. Peaceful and deeply moving.', food:' Butter tea at the Happy Valley Tibetan stalls (₹20)', selfie:' Buddha statue from below with the sky behind — stunning shot', nearby:[] }
      ],
      explorer: [
        { time:'6:00 AM', icon:'', title:'Lal Tibba Sunrise Trek', type:'Trek + Selfie', rating:' 4.9', dur:'2 hrs', dist:'5 km', desc:'Start early. Trek to the highest point in Mussoorie. Almost no tourists at sunrise. The telescope shows Himalayan peaks 300 km away. Unmissable.', food:' Chai at Lal Tibba Binocular Café (₹20)', selfie:' 360 panorama shots — worth waking up early for', nearby:[{name:'Pari Tibba (Fairy Hill)',tag:'Optional · 5 km · Lesser-known viewpoint, almost zero tourists'}] },
        { time:'9:00 AM', icon:'', title:'Landour & Char Dukan', type:'Hidden Gem', rating:' 4.8', dur:'1.5 hrs', dist:'4 km', desc:'Wander the colonial lanes of Landour. Ruskin Bond lives here. Char Dukan\'s four tiny shops are more charming than anything on Mall Road.', food:' Landour Bakehouse — carrot cake, croissants, freshly baked bread', selfie:' Stone steps, cobblestone lanes, misty old buildings', nearby:[{name:'Sisters Bazaar',tag:'Optional · 5 min · Artisan chocolates, homemade jams, mountain cheese'}] },
        { time:'11:30 AM', icon:'', title:'George Everest House', type:'Hidden Gem', rating:' 4.7', dur:'1.5 hrs', dist:'6 km', desc:'Ruins of the estate of the man after whom Everest is named. Views of two valleys simultaneously. Almost no tourists come here despite being extraordinary.', food:' Carry snacks — no food stalls here', selfie:' Ruins + valley = Instagram gold. Golden hour here is magic.', nearby:[{name:'Hathipaon Trail',tag:'Optional · Same area · Quiet forest walk, 45 min'}] },
        { time:'1:30 PM', icon:'', title:'Lunch at Papa Laphing', type:'Street Food', rating:' 4.6', dur:'45 min', dist:'~5 km', desc:'Seek out this tiny stall for cold spicy laphing noodles — a dish completely unique to Tibetan hill-station culture. Cheap, delicious, and completely off the tourist radar.', food:' Laphing (₹35) + momos (₹80). Total: under ₹120', selfie:'', nearby:[] },
        { time:'3:00 PM', icon:'', title:'Jabarkhet Nature Reserve', type:'Eco-Tourism', rating:' 4.8', dur:'2.5 hrs', dist:'5 km', desc:'One of the most biodiverse forest patches near Mussoorie. Guided nature walk with a naturalist. 100+ bird species, Himalayan flora, completely untouched forest.', food:' Carry water — no stalls inside the reserve', selfie:' Bird photography and macro flower shots — a nature photographer\'s paradise', nearby:[{name:'Mossy Falls',tag:'Optional · 7 km · Secret waterfall, near-zero tourists'}] },
        { time:'6:00 PM', icon:'', title:'Sainji Corn Village (if Oct–Nov)', type:'Hidden Village', rating:' 4.9', dur:'1.5 hrs', dist:'15 km', desc:'End your explorer day at the most unique spot near Mussoorie — a village where golden corncobs hang from every home during harvest season. Like nothing you\'ve ever seen.', food:' Fresh corn directly from villagers (₹10–20 per cob)', selfie:' Golden corncob walls — most unique photo in all of Mussoorie', nearby:[] }
=======
  // ── DATA ──
  const ITINERARY_DATA = {
    day1: {
      adventure: [
        { time:'5:30 AM', icon:'🌄', title:'Lal Tibba Sunrise', type:'Selfie Spot', rating:'⭐ 4.9', dur:'1.5 hrs', dist:'5 km', desc:'Start your Mussoorie trip at the top. Trek up to the highest point for a Himalayan sunrise — Bandarpunch and Kedarnath are visible on clear days.', food:'☕ Chai at Lal Tibba Binocular Café (₹20)', selfie:'📸 Shoot from the telescope platform looking west', nearby:[{name:'Landour Loop Walk',tag:'Optional · 30 min · Free'}] },
        { time:'8:00 AM', icon:'🏘️', title:'Char Dukan, Landour', type:'Street Food', rating:'⭐ 4.7', dur:'1 hr', dist:'4 km', desc:'Walk down to Landour\'s iconic four-shop lane. Ruskin Bond\'s neighbourhood. Hot Maggi, omelette, and thick chai with a valley view.', food:'🍜 Maggi + egg omelette + masala chai (₹100 total)', selfie:'📸 Stone steps and foggy lanes — dreamy morning shots', nearby:[{name:'Sisters Bazaar',tag:'Optional · 10 min walk · Artisan chocolates & jams'}] },
        { time:'11:00 AM', icon:'🚡', title:'Gun Hill Ropeway', type:'Selfie Spot', rating:'⭐ 4.6', dur:'2 hrs', dist:'2 km', desc:'Take the ropeway up to Mussoorie\'s second-highest peak. 360° views of Doon Valley and the Himalayas. The ropeway ride itself is a photo opportunity.', food:'🌽 Bhutta (roasted corn) on the way up (₹20)', selfie:'📸 Shoot from the top railing facing north for the best Himalayan backdrop', nearby:[{name:'Nag Devta Temple',tag:'Optional · 3 km · Quiet temple in deodar forest'}] },
        { time:'1:00 PM', icon:'🥟', title:'Lunch at Kalsang Restaurant', type:'Restaurant', rating:'⭐ 4.5', dur:'1 hr', dist:'0.5 km', desc:'Best Tibetan food in Mussoorie. Steamed momos, thukpa, and laphing. Completely authentic, run by a Tibetan family.', food:'🥟 Momos (₹100) + Thukpa (₹120). Skip dessert here.', selfie:'', nearby:[] },
        { time:'3:00 PM', icon:'🌊', title:'Kempty Falls', type:'Waterfall', rating:'⭐ 4.4', dur:'2 hrs', dist:'15 km', desc:'Mussoorie\'s most iconic waterfall — 40 ft drop into a natural pool. Fun, photogenic, and refreshing. Afternoon means fewer crowds than morning.', food:'🍟 Bhutta and pakoras at the stalls near the falls (₹30–50)', selfie:'📸 Stand at the base of the fall for a dramatic upward shot', nearby:[{name:'Bhatta Falls',tag:'Optional · 7 km back · Uncrowded, forest waterfall — hidden gem'}] },
        { time:'6:00 PM', icon:'🛍️', title:'Mall Road Evening', type:'Experience', rating:'⭐ 4.5', dur:'2 hrs', dist:'0 km', desc:'The heart of Mussoorie comes alive at dusk. Shop for Pashmina shawls, wooden crafts, and Tibetan souvenirs. Street food everywhere.', food:'🥚 Lovely Omelette Centre (₹60) + jalebi from the sweet shop', selfie:'📸 Evening lights on Mall Road at 7 PM — warm golden glow shots', nearby:[] }
      ],
      family: [
        { time:'8:00 AM', icon:'🌸', title:'Company Garden', type:'Garden', rating:'⭐ 4.3', dur:'1.5 hrs', dist:'2 km', desc:'Start your day at this colourful botanical garden. Manicured lawns, seasonal flowers, fountains, and a small toy train. Perfect for kids to run around.', food:'🍦 Ice cream and corn stalls inside the garden (₹30–50)', selfie:'📸 Flower beds + family group shots near the central fountain', nearby:[{name:'Camel\'s Back Road',tag:'Optional · 0.5 km · Flat paved walk, great for strollers'}] },
        { time:'10:00 AM', icon:'🚡', title:'Gun Hill Ropeway', type:'Selfie Spot', rating:'⭐ 4.6', dur:'2 hrs', dist:'2 km', desc:'Kids love the ropeway! Take the cable car up for valley views. Easy walk at the top. Doon Valley visible on one side, Himalayas on the other.', food:'🌽 Bhutta (roasted corn) at the top (₹20)', selfie:'📸 Family shot with the entire Doon Valley in the background', nearby:[{name:'Nag Devta Temple',tag:'Optional · 3 km · Quiet, easy visit with kids'}] },
        { time:'12:30 PM', icon:'🥚', title:'Lunch — Lovely Omelette Centre + Nearby', type:'Street Food', rating:'⭐ 4.5', dur:'1 hr', dist:'0 km', desc:'Quick, filling, and delicious. Omelettes, sandwiches, and hot Maggi on Mall Road. Kids and adults both love it. Very affordable.', food:'🥚 Cheese omelette + toast per person (₹60–80)', selfie:'', nearby:[] },
        { time:'2:00 PM', icon:'🌊', title:'Kempty Falls', type:'Waterfall', rating:'⭐ 4.4', dur:'2.5 hrs', dist:'15 km', desc:'A must-do with family. Kids can splash in the natural pool at the base. Take a local taxi — the drive itself is scenic and enjoyable.', food:'🍟 Stalls at the falls for bhutta, pakoras, and cold drinks', selfie:'📸 Kids at the waterfall base — classic Mussoorie family photo', nearby:[{name:'Doma\'s Inn',tag:'Optional · On way back · Great momos for a quick snack'}] },
        { time:'5:30 PM', icon:'🛍️', title:'Mall Road & Tibetan Market', type:'Shopping', rating:'⭐ 4.5', dur:'2 hrs', dist:'0 km', desc:'Evening stroll on Mall Road. Shop for woollen caps, shawls, wooden toys, and Tibetan trinkets. Great for picking up souvenirs.', food:'🍡 Singori sweet (₹25) + kulhad doodh (₹30) — must try with kids', selfie:'📸 Kids with street food on Mall Road — always great shots', nearby:[] }
      ],
      spiritual: [
        { time:'6:00 AM', icon:'🏔️', title:'Maa Surkanda Devi Temple', type:'Temple', rating:'⭐ 4.8', dur:'4 hrs', dist:'24 km', desc:'Start your spiritual journey at the highest-rated temple in the region. A Shakti Peetha on a hilltop in Dhanaulti — take the ropeway or trek 2 km uphill. Stunning Himalayan views.', food:'🍵 Prasad and tea at the temple complex', selfie:'📸 Temple entrance with Himalayan backdrop — stunning at dawn', nearby:[{name:'Dhanaulti Eco Park',tag:'Optional · 2 km · Pine forest park, very peaceful'}] },
        { time:'11:00 AM', icon:'🕉️', title:'Prakasheshwar Mahadev Mandir', type:'Temple', rating:'⭐ 4.7', dur:'1.5 hrs', dist:'8 km', desc:'Ancient Shiva temple in Khala Gaon on the way back from Dhanaulti. Peaceful atmosphere, spiritual energy, especially on Monday mornings.', food:'🫖 Chai at the small stalls nearby (₹15)', selfie:'📸 Stone temple entrance framed by deodar trees', nearby:[{name:'Santura Devi Temple',tag:'Optional · 2 km · Hilltop shrine, short walk, valley views'}] },
        { time:'1:30 PM', icon:'🍱', title:'Garhwali Thali Lunch', type:'Restaurant', rating:'⭐ Local Fav', dur:'1 hr', dist:'~5 km', desc:'After morning temple visits, have an authentic Garhwali thali — chainsoo, kafuli, aloo gutke, phannu, rice, and roti. The ideal mountain meal.', food:'🍱 Full thali at a local dhaba (₹120–180)', selfie:'', nearby:[] },
        { time:'3:30 PM', icon:'🛕', title:'Jwala Devi Temple', type:'Temple', rating:'⭐ 4.6', dur:'2 hrs', dist:'7 km', desc:'Dedicated to Goddess Durga on Benog Tibba at 2,100 m. Reached via a short forest trek. Serene, less crowded, with dense oak forest all around.', food:'🌿 Fresh air and forest surroundings — bring your own water', selfie:'📸 Forest trail on the way up — natural, spiritual photography', nearby:[{name:'Benog Wildlife Sanctuary',tag:'Optional · Same area · Himalayan birds & wildlife'}] },
        { time:'6:00 PM', icon:'☸️', title:'Shedup Choepelling Temple', type:'Buddhist Temple', rating:'⭐ 4.8', dur:'1.5 hrs', dist:'4 km', desc:'End your spiritual day at the Tibetan Buddhist monastery in Happy Valley. Prayer flags, monks, butter lamps, and a giant Buddha statue. Peaceful and deeply moving.', food:'🫖 Butter tea at the Happy Valley Tibetan stalls (₹20)', selfie:'📸 Buddha statue from below with the sky behind — stunning shot', nearby:[] }
      ],
      explorer: [
        { time:'6:00 AM', icon:'🌄', title:'Lal Tibba Sunrise Trek', type:'Trek + Selfie', rating:'⭐ 4.9', dur:'2 hrs', dist:'5 km', desc:'Start early. Trek to the highest point in Mussoorie. Almost no tourists at sunrise. The telescope shows Himalayan peaks 300 km away. Unmissable.', food:'☕ Chai at Lal Tibba Binocular Café (₹20)', selfie:'📸 360° panorama shots — worth waking up early for', nearby:[{name:'Pari Tibba (Fairy Hill)',tag:'Optional · 5 km · Lesser-known viewpoint, almost zero tourists'}] },
        { time:'9:00 AM', icon:'🏘️', title:'Landour & Char Dukan', type:'Hidden Gem', rating:'⭐ 4.8', dur:'1.5 hrs', dist:'4 km', desc:'Wander the colonial lanes of Landour. Ruskin Bond lives here. Char Dukan\'s four tiny shops are more charming than anything on Mall Road.', food:'🥐 Landour Bakehouse — carrot cake, croissants, freshly baked bread', selfie:'📸 Stone steps, cobblestone lanes, misty old buildings', nearby:[{name:'Sisters Bazaar',tag:'Optional · 5 min · Artisan chocolates, homemade jams, mountain cheese'}] },
        { time:'11:30 AM', icon:'🏛️', title:'George Everest House', type:'Hidden Gem', rating:'⭐ 4.7', dur:'1.5 hrs', dist:'6 km', desc:'Ruins of the estate of the man after whom Everest is named. Views of two valleys simultaneously. Almost no tourists come here despite being extraordinary.', food:'🧃 Carry snacks — no food stalls here', selfie:'📸 Ruins + valley = Instagram gold. Golden hour here is magic.', nearby:[{name:'Hathipaon Trail',tag:'Optional · Same area · Quiet forest walk, 45 min'}] },
        { time:'1:30 PM', icon:'🥟', title:'Lunch at Papa Laphing', type:'Street Food', rating:'⭐ 4.6', dur:'45 min', dist:'~5 km', desc:'Seek out this tiny stall for cold spicy laphing noodles — a dish completely unique to Tibetan hill-station culture. Cheap, delicious, and completely off the tourist radar.', food:'🍜 Laphing (₹35) + momos (₹80). Total: under ₹120', selfie:'', nearby:[] },
        { time:'3:00 PM', icon:'🌿', title:'Jabarkhet Nature Reserve', type:'Eco-Tourism', rating:'⭐ 4.8', dur:'2.5 hrs', dist:'5 km', desc:'One of the most biodiverse forest patches near Mussoorie. Guided nature walk with a naturalist. 100+ bird species, Himalayan flora, completely untouched forest.', food:'🌿 Carry water — no stalls inside the reserve', selfie:'📸 Bird photography and macro flower shots — a nature photographer\'s paradise', nearby:[{name:'Mossy Falls',tag:'Optional · 7 km · Secret waterfall, near-zero tourists'}] },
        { time:'6:00 PM', icon:'🌽', title:'Sainji Corn Village (if Oct–Nov)', type:'Hidden Village', rating:'⭐ 4.9', dur:'1.5 hrs', dist:'15 km', desc:'End your explorer day at the most unique spot near Mussoorie — a village where golden corncobs hang from every home during harvest season. Like nothing you\'ve ever seen.', food:'🌽 Fresh corn directly from villagers (₹10–20 per cob)', selfie:'📸 Golden corncob walls — most unique photo in all of Mussoorie', nearby:[] }
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
      ]
    }
  };

  // Build Day 2 by rotating through remaining highlights
  const day2Base = {
    adventure: [
<<<<<<< HEAD
      { time:'7:00 AM', icon:'', title:'Benog Hill Trek', type:'Trek', rating:' 4.6', dur:'4–5 hrs', dist:'11 km', desc:'Full morning trek through Benog Wildlife Sanctuary. Dense forest, wildlife sightings, and the Jwala Devi Temple at 2,100 m. Best trek for adventure seekers.', food:' Pack a breakfast from your hotel. Light snacks only.', selfie:' Forest canopy and distant Himalayan peaks from the summit', nearby:[{name:'Bhadraj Temple Trek',tag:'Optional · Same area · 6 km moderate trek, Yamuna Valley views'}] },
      { time:'2:00 PM', icon:'', title:'George Everest House', type:'Hidden Gem', rating:' 4.7', dur:'1.5 hrs', dist:'6 km', desc:'Historic ruins with simultaneous views of two valleys. Completely off the tourist radar. Afternoon light makes the landscape dramatic.', food:' Chai and snacks at Hathipaon area dhabas', selfie:' Old stone ruins + valley background — dramatic afternoon light', nearby:[] },
      { time:'4:00 PM', icon:'', title:'Jabarkhet Nature Reserve', type:'Eco-Trek', rating:' 4.8', dur:'2 hrs', dist:'5 km', desc:'Afternoon guided walk through Mussoorie\'s most biodiverse forest. Spot Himalayan birds and rare flora with a naturalist guide.', food:' Carry your own water and snacks', selfie:' Birdwatching and macro forest photography', nearby:[{name:'Mossy Falls',tag:'Optional · 7 km · Secret waterfall hidden in the forest'}] },
      { time:'6:30 PM', icon:'', title:'Tibetan Market + Mall Road', type:'Shopping', rating:' 4.7', dur:'1.5 hrs', dist:'0 km', desc:'Wind down with shopping. Tibetan Market for prayer flags and carpets, Mall Road for Pashmina shawls and wooden souvenirs.', food:' Doma\'s Inn for momos (₹100) as a dinner starter', selfie:' Colourful Tibetan market stalls — great evening photos', nearby:[] }
    ],
    family: [
      { time:'8:00 AM', icon:'', title:'Jwala Devi Temple', type:'Temple', rating:' 4.6', dur:'2 hrs', dist:'7 km', desc:'Easy morning temple visit through the forest. Kids enjoy the forest walk. Peaceful and not too far from Mussoorie.', food:' Prasad at the temple. Pack water for the walk.', selfie:' Kids on the forest trail to the temple', nearby:[{name:'Benog Wildlife Sanctuary',tag:'Optional · Same area · Look for Himalayan birds'}] },
      { time:'11:00 AM', icon:'', title:'Landour & Char Dukan', type:'Experience', rating:' 4.8', dur:'2 hrs', dist:'4 km', desc:'Walk the charming colonial lanes with kids. Char Dukan\'s cosy shops are perfect for a mid-morning break with hot Maggi and chai.', food:' Maggi + chai + egg omelette at Char Dukan (₹100)', selfie:' Kids on old Landour steps — timeless hill station photos', nearby:[{name:'Landour Bakehouse',tag:'Optional · 5 min · Carrot cake and croissants — kids love it'}] },
      { time:'1:30 PM', icon:'', title:'Lunch + Tibetan Market', type:'Shopping', rating:' 4.7', dur:'2 hrs', dist:'0.5 km', desc:'Lunch at Kalsang (momos and rice) then browse the Tibetan market for prayer flags, singing bowls, and affordable Tibetan jewellery and clothes.', food:' Kalsang Restaurant: momos + fried rice (₹200/person)', selfie:' Kids with singing bowls or prayer flags — cute shots', nearby:[] },
      { time:'4:00 PM', icon:'', title:'Maa Surkanda Devi Ropeway', type:'Temple', rating:' 4.8', dur:'3 hrs', dist:'24 km', desc:'Take the ropeway to the highest-rated temple in the area. Kids enjoy the cable car. Incredible mountain panorama at the top.', food:' Temple prasad + local chai near the base station', selfie:' Ropeway cable car with mountains — great shot from inside', nearby:[{name:'Dhanaulti Eco Park',tag:'Optional · 2 km · Pine forest park, great for a short walk'}] }
    ],
    spiritual: [
      { time:'6:30 AM', icon:'', title:'Bhadraj Temple Trek', type:'Temple + Trek', rating:' 4.7', dur:'3 hrs', dist:'5 km', desc:'Morning trek to the ridge-top Lord Balarama temple. Panoramic Yamuna Valley and Himalayan views. Spiritual and physically rewarding.', food:' Pack breakfast from your hotel. Light and easy.', selfie:' Ridge-top temple with valley views — powerful dawn shot', nearby:[{name:'Cloud\'s End Forest Trek',tag:'Optional · 8 km · Dense forest, misty, meditative'}] },
      { time:'11:00 AM', icon:'', title:'Happy Valley & Shedup Temple', type:'Buddhist', rating:' 4.8', dur:'2 hrs', dist:'4 km', desc:'Visit the Tibetan Buddhist monastery and the giant Buddha in Happy Valley. Prayer flags, monks, butter lamps — a completely different spiritual experience.', food:' Butter tea and thukpa at Happy Valley stalls (₹30–80)', selfie:' Buddha statue from below — sky + mountains', nearby:[{name:'Nag Devta Temple',tag:'Optional · 3 km · Quiet serpent-deity temple in deodar forest'}] },
      { time:'2:00 PM', icon:'', title:'Garhwali Thali Lunch', type:'Restaurant', rating:' Local Fav', dur:'1 hr', dist:'varies', desc:'Authentic Pahadi thali from a local dhaba — chainsoo, kafuli, aloo gutke, and phannu. The flavours of the mountains.', food:' Full thali (₹130–180). Try the local rhododendron squash too.', selfie:'', nearby:[] },
      { time:'4:00 PM', icon:'', title:'Santura Devi Temple', type:'Temple', rating:' 4.8', dur:'1.5 hrs', dist:'6 km', desc:'A peaceful hilltop shrine reached by a short walk from the road. Valley views, very few tourists, and a deeply serene atmosphere. Perfect to end your spiritual trip.', food:' Bring your own water for the walk', selfie:' Small shrine framed by valley and sky — intimate, spiritual shot', nearby:[] }
    ],
    explorer: [
      { time:'6:00 AM', icon:'', title:'Pari Tibba (Fairy Hill)', type:'Hidden Viewpoint', rating:' 4.5', dur:'2 hrs', dist:'9 km', desc:'Wake up early for Mussoorie\'s most underrated viewpoint. Pari Tibba (Fairy Hill) offers Himalayan panoramas rivalling Lal Tibba but with almost zero other visitors.', food:' Bring your own chai in a thermos — worth it for sunrise', selfie:' Foggy hillside + distant peaks — only place you\'ll have all to yourself', nearby:[{name:'Cloud\'s End Forest Walk',tag:'Optional · 8 km · Misty, dense forest, completely serene'}] },
      { time:'9:00 AM', icon:'', title:'Jharipani Falls', type:'Hidden Waterfall', rating:' 4.6', dur:'2 hrs', dist:'9 km', desc:'9 km from town but completely unknown to most tourists. 1.5 km forest walk from the road — downhill in, uphill out. Pristine and uncrowded.', food:' Pack a snack — no stalls here. Part of the adventure.', selfie:' Lone waterfall in a quiet forest — slow shutter for silky water effect', nearby:[{name:'Mossy Falls',tag:'Optional · 7 km · Another secret waterfall — combine both on same trip'}] },
      { time:'12:30 PM', icon:'', title:'Sisters Bazaar Lunch + Shopping', type:'Artisan Market', rating:' 4.9', dur:'1.5 hrs', dist:'5 km', desc:'Tiny artisan bazaar near Ruskin Bond\'s home. Handmade chocolates, mountain cheese, wild honey, and homemade jams. Have lunch at Landour Bakehouse next door.', food:' Carrot cake + fresh bread at Landour Bakehouse (₹200)', selfie:' Colonial shop fronts and cobblestone lane in Landour', nearby:[] },
      { time:'3:00 PM', icon:'', title:'Sainji Corn Village', type:'Hidden Village', rating:' 4.9', dur:'2 hrs', dist:'15 km', desc:'The most unique place near Mussoorie. Golden corncobs hanging from every home during harvest season (Oct–Nov). A photographer\'s dream that most tourists have no idea exists.', food:' Fresh bhutta straight from the field (₹15)', selfie:' Golden corn walls — the shot nobody else has from their Mussoorie trip', nearby:[{name:'Dhanaulti',tag:'Optional · 2 km further · Quiet, less-crowded hill town worth visiting'}] }
=======
      { time:'7:00 AM', icon:'🥾', title:'Benog Hill Trek', type:'Trek', rating:'⭐ 4.6', dur:'4–5 hrs', dist:'11 km', desc:'Full morning trek through Benog Wildlife Sanctuary. Dense forest, wildlife sightings, and the Jwala Devi Temple at 2,100 m. Best trek for adventure seekers.', food:'🧃 Pack a breakfast from your hotel. Light snacks only.', selfie:'📸 Forest canopy and distant Himalayan peaks from the summit', nearby:[{name:'Bhadraj Temple Trek',tag:'Optional · Same area · 6 km moderate trek, Yamuna Valley views'}] },
      { time:'2:00 PM', icon:'🏛️', title:'George Everest House', type:'Hidden Gem', rating:'⭐ 4.7', dur:'1.5 hrs', dist:'6 km', desc:'Historic ruins with simultaneous views of two valleys. Completely off the tourist radar. Afternoon light makes the landscape dramatic.', food:'☕ Chai and snacks at Hathipaon area dhabas', selfie:'📸 Old stone ruins + valley background — dramatic afternoon light', nearby:[] },
      { time:'4:00 PM', icon:'💎', title:'Jabarkhet Nature Reserve', type:'Eco-Trek', rating:'⭐ 4.8', dur:'2 hrs', dist:'5 km', desc:'Afternoon guided walk through Mussoorie\'s most biodiverse forest. Spot Himalayan birds and rare flora with a naturalist guide.', food:'🌿 Carry your own water and snacks', selfie:'📸 Birdwatching and macro forest photography', nearby:[{name:'Mossy Falls',tag:'Optional · 7 km · Secret waterfall hidden in the forest'}] },
      { time:'6:30 PM', icon:'🛒', title:'Tibetan Market + Mall Road', type:'Shopping', rating:'⭐ 4.7', dur:'1.5 hrs', dist:'0 km', desc:'Wind down with shopping. Tibetan Market for prayer flags and carpets, Mall Road for Pashmina shawls and wooden souvenirs.', food:'🥟 Doma\'s Inn for momos (₹100) as a dinner starter', selfie:'📸 Colourful Tibetan market stalls — great evening photos', nearby:[] }
    ],
    family: [
      { time:'8:00 AM', icon:'🛕', title:'Jwala Devi Temple', type:'Temple', rating:'⭐ 4.6', dur:'2 hrs', dist:'7 km', desc:'Easy morning temple visit through the forest. Kids enjoy the forest walk. Peaceful and not too far from Mussoorie.', food:'🌿 Prasad at the temple. Pack water for the walk.', selfie:'📸 Kids on the forest trail to the temple', nearby:[{name:'Benog Wildlife Sanctuary',tag:'Optional · Same area · Look for Himalayan birds'}] },
      { time:'11:00 AM', icon:'🌸', title:'Landour & Char Dukan', type:'Experience', rating:'⭐ 4.8', dur:'2 hrs', dist:'4 km', desc:'Walk the charming colonial lanes with kids. Char Dukan\'s cosy shops are perfect for a mid-morning break with hot Maggi and chai.', food:'🍜 Maggi + chai + egg omelette at Char Dukan (₹100)', selfie:'📸 Kids on old Landour steps — timeless hill station photos', nearby:[{name:'Landour Bakehouse',tag:'Optional · 5 min · Carrot cake and croissants — kids love it'}] },
      { time:'1:30 PM', icon:'🛍️', title:'Lunch + Tibetan Market', type:'Shopping', rating:'⭐ 4.7', dur:'2 hrs', dist:'0.5 km', desc:'Lunch at Kalsang (momos and rice) then browse the Tibetan market for prayer flags, singing bowls, and affordable Tibetan jewellery and clothes.', food:'🥟 Kalsang Restaurant: momos + fried rice (₹200/person)', selfie:'📸 Kids with singing bowls or prayer flags — cute shots', nearby:[] },
      { time:'4:00 PM', icon:'🏔️', title:'Maa Surkanda Devi Ropeway', type:'Temple', rating:'⭐ 4.8', dur:'3 hrs', dist:'24 km', desc:'Take the ropeway to the highest-rated temple in the area. Kids enjoy the cable car. Incredible mountain panorama at the top.', food:'🍵 Temple prasad + local chai near the base station', selfie:'📸 Ropeway cable car with mountains — great shot from inside', nearby:[{name:'Dhanaulti Eco Park',tag:'Optional · 2 km · Pine forest park, great for a short walk'}] }
    ],
    spiritual: [
      { time:'6:30 AM', icon:'⛰️', title:'Bhadraj Temple Trek', type:'Temple + Trek', rating:'⭐ 4.7', dur:'3 hrs', dist:'5 km', desc:'Morning trek to the ridge-top Lord Balarama temple. Panoramic Yamuna Valley and Himalayan views. Spiritual and physically rewarding.', food:'🌿 Pack breakfast from your hotel. Light and easy.', selfie:'📸 Ridge-top temple with valley views — powerful dawn shot', nearby:[{name:'Cloud\'s End Forest Trek',tag:'Optional · 8 km · Dense forest, misty, meditative'}] },
      { time:'11:00 AM', icon:'☸️', title:'Happy Valley & Shedup Temple', type:'Buddhist', rating:'⭐ 4.8', dur:'2 hrs', dist:'4 km', desc:'Visit the Tibetan Buddhist monastery and the giant Buddha in Happy Valley. Prayer flags, monks, butter lamps — a completely different spiritual experience.', food:'🫖 Butter tea and thukpa at Happy Valley stalls (₹30–80)', selfie:'📸 Buddha statue from below — sky + mountains', nearby:[{name:'Nag Devta Temple',tag:'Optional · 3 km · Quiet serpent-deity temple in deodar forest'}] },
      { time:'2:00 PM', icon:'🍱', title:'Garhwali Thali Lunch', type:'Restaurant', rating:'⭐ Local Fav', dur:'1 hr', dist:'varies', desc:'Authentic Pahadi thali from a local dhaba — chainsoo, kafuli, aloo gutke, and phannu. The flavours of the mountains.', food:'🍱 Full thali (₹130–180). Try the local rhododendron squash too.', selfie:'', nearby:[] },
      { time:'4:00 PM', icon:'🌸', title:'Santura Devi Temple', type:'Temple', rating:'⭐ 4.8', dur:'1.5 hrs', dist:'6 km', desc:'A peaceful hilltop shrine reached by a short walk from the road. Valley views, very few tourists, and a deeply serene atmosphere. Perfect to end your spiritual trip.', food:'🌿 Bring your own water for the walk', selfie:'📸 Small shrine framed by valley and sky — intimate, spiritual shot', nearby:[] }
    ],
    explorer: [
      { time:'6:00 AM', icon:'🧚', title:'Pari Tibba (Fairy Hill)', type:'Hidden Viewpoint', rating:'⭐ 4.5', dur:'2 hrs', dist:'9 km', desc:'Wake up early for Mussoorie\'s most underrated viewpoint. Pari Tibba (Fairy Hill) offers Himalayan panoramas rivalling Lal Tibba but with almost zero other visitors.', food:'🌿 Bring your own chai in a thermos — worth it for sunrise', selfie:'📸 Foggy hillside + distant peaks — only place you\'ll have all to yourself', nearby:[{name:'Cloud\'s End Forest Walk',tag:'Optional · 8 km · Misty, dense forest, completely serene'}] },
      { time:'9:00 AM', icon:'💦', title:'Jharipani Falls', type:'Hidden Waterfall', rating:'⭐ 4.6', dur:'2 hrs', dist:'9 km', desc:'9 km from town but completely unknown to most tourists. 1.5 km forest walk from the road — downhill in, uphill out. Pristine and uncrowded.', food:'🧃 Pack a snack — no stalls here. Part of the adventure.', selfie:'📸 Lone waterfall in a quiet forest — slow shutter for silky water effect', nearby:[{name:'Mossy Falls',tag:'Optional · 7 km · Another secret waterfall — combine both on same trip'}] },
      { time:'12:30 PM', icon:'🏘️', title:'Sisters Bazaar Lunch + Shopping', type:'Artisan Market', rating:'⭐ 4.9', dur:'1.5 hrs', dist:'5 km', desc:'Tiny artisan bazaar near Ruskin Bond\'s home. Handmade chocolates, mountain cheese, wild honey, and homemade jams. Have lunch at Landour Bakehouse next door.', food:'🥐 Carrot cake + fresh bread at Landour Bakehouse (₹200)', selfie:'📸 Colonial shop fronts and cobblestone lane in Landour', nearby:[] },
      { time:'3:00 PM', icon:'🌽', title:'Sainji Corn Village', type:'Hidden Village', rating:'⭐ 4.9', dur:'2 hrs', dist:'15 km', desc:'The most unique place near Mussoorie. Golden corncobs hanging from every home during harvest season (Oct–Nov). A photographer\'s dream that most tourists have no idea exists.', food:'🌽 Fresh bhutta straight from the field (₹15)', selfie:'📸 Golden corn walls — the shot nobody else has from their Mussoorie trip', nearby:[{name:'Dhanaulti',tag:'Optional · 2 km further · Quiet, less-crowded hill town worth visiting'}] }
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
    ]
  };

  const day3Extras = {
<<<<<<< HEAD
    adventure: { time:'Full Day', icon:'', title:'Nag Tibba Base Camp Trek', type:'Trek', rating:' 4.9', dur:'Full Day', dist:'55 km', desc:'The best trek near Mussoorie. Drive to Pantwari village (base camp) and trek through pristine forest to 3,022 m with 360 Himalayan views. Requires a local guide. Plan this as your final day highlight.', food:' Pack food from Mussoorie. Local guide arranges lunch at base camp.', selfie:' Summit views — Bandarpunch, Swargarohini, Gangotri peaks visible', nearby:[{name:'Dhanaulti',tag:'Pass through on way back · Pine forest eco park worth a quick stop'}] },
    family:    { time:'Full Day', icon:'', title:'Maa Surkanda Devi + Dhanaulti Day Trip', type:'Temple + Nature', rating:' 4.8', dur:'Full Day', dist:'24–26 km', desc:'Perfect third-day family day trip. Ropeway at Maa Surkanda Devi, then Dhanaulti Eco Park for a pine forest walk. Kids love both. Very different experience from Mussoorie town.', food:' Dhanaulti has good local food dhabas with Garhwali thali', selfie:' Kids in pine forest + ropeway shots = great family memories', nearby:[{name:'Sainji Corn Village',tag:'Optional · Oct–Nov only · 15 km · Extraordinary corn harvest village'}] },
    spiritual: { time:'Full Day', icon:'', title:'Maa Surkanda Devi + Dhanaulti Temples', type:'Pilgrimage', rating:' 4.8', dur:'Full Day', dist:'24 km', desc:'Complete your spiritual journey at the highest and most revered temple in the area. Surkanda Devi at 2,900 m — a Shakti Peetha that devotees travel hundreds of kilometres to visit.', food:' Prasad and temple langar available at the complex', selfie:' Shakti Peetha on a hilltop with Himalayan range behind — powerful', nearby:[{name:'Chamba Temple',tag:'Optional · 20 km further · Another important temple on this spiritual circuit'}] },
    explorer:  { time:'Full Day', icon:'', title:'Jabarkhet Reserve + Nag Tibba Day Hike', type:'Full Nature Day', rating:' 4.9', dur:'Full Day', dist:'55 km', desc:'Ultimate explorer day. Morning guided nature walk at Jabarkhet, then drive to Pantwari for a challenging Nag Tibba day hike (not full trek). The deepest into nature you can go from Mussoorie in one day.', food:' Pack food — this is a full wilderness day. Reward yourself with a big Garhwali thali dinner.', selfie:' Himalayan panorama from Nag Tibba — the shot of a lifetime', nearby:[{name:'Mossy Falls',tag:'Optional on way back · 7 km · End the day at a secret waterfall'}] }
=======
    adventure: { time:'Full Day', icon:'🏔️', title:'Nag Tibba Base Camp Trek', type:'Trek', rating:'⭐ 4.9', dur:'Full Day', dist:'55 km', desc:'The best trek near Mussoorie. Drive to Pantwari village (base camp) and trek through pristine forest to 3,022 m with 360° Himalayan views. Requires a local guide. Plan this as your final day highlight.', food:'🏕️ Pack food from Mussoorie. Local guide arranges lunch at base camp.', selfie:'📸 Summit views — Bandarpunch, Swargarohini, Gangotri peaks visible', nearby:[{name:'Dhanaulti',tag:'Pass through on way back · Pine forest eco park worth a quick stop'}] },
    family:    { time:'Full Day', icon:'🏔️', title:'Maa Surkanda Devi + Dhanaulti Day Trip', type:'Temple + Nature', rating:'⭐ 4.8', dur:'Full Day', dist:'24–26 km', desc:'Perfect third-day family day trip. Ropeway at Maa Surkanda Devi, then Dhanaulti Eco Park for a pine forest walk. Kids love both. Very different experience from Mussoorie town.', food:'🍱 Dhanaulti has good local food dhabas with Garhwali thali', selfie:'📸 Kids in pine forest + ropeway shots = great family memories', nearby:[{name:'Sainji Corn Village',tag:'Optional · Oct–Nov only · 15 km · Extraordinary corn harvest village'}] },
    spiritual: { time:'Full Day', icon:'🏔️', title:'Maa Surkanda Devi + Dhanaulti Temples', type:'Pilgrimage', rating:'⭐ 4.8', dur:'Full Day', dist:'24 km', desc:'Complete your spiritual journey at the highest and most revered temple in the area. Surkanda Devi at 2,900 m — a Shakti Peetha that devotees travel hundreds of kilometres to visit.', food:'🍵 Prasad and temple langar available at the complex', selfie:'📸 Shakti Peetha on a hilltop with Himalayan range behind — powerful', nearby:[{name:'Chamba Temple',tag:'Optional · 20 km further · Another important temple on this spiritual circuit'}] },
    explorer:  { time:'Full Day', icon:'🦅', title:'Jabarkhet Reserve + Nag Tibba Day Hike', type:'Full Nature Day', rating:'⭐ 4.9', dur:'Full Day', dist:'55 km', desc:'Ultimate explorer day. Morning guided nature walk at Jabarkhet, then drive to Pantwari for a challenging Nag Tibba day hike (not full trek). The deepest into nature you can go from Mussoorie in one day.', food:'🏕️ Pack food — this is a full wilderness day. Reward yourself with a big Garhwali thali dinner.', selfie:'📸 Himalayan panorama from Nag Tibba — the shot of a lifetime', nearby:[{name:'Mossy Falls',tag:'Optional on way back · 7 km · End the day at a secret waterfall'}] }
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  };

  const PLAN_STYLE_LABELS = {
    adventure: 'Adventure',
    family: 'Family',
    spiritual: 'Spiritual',
    explorer: 'Explorer'
  };

  function collectCityPlanStops() {
    const categoryIds = PLAN_CATEGORY_ORDER[selectedCity][selectedStyle];
    const stops = [];
    const seen = new Set();
    const categories = [];
    const addStop = (source, categoryTitle) => {
      const title = source.name;
      const key = title.trim().toLowerCase()
        .replace(/\b(trek|walk)\b/g, ' ')
<<<<<<< HEAD
        .replace(/[a-z0-9]+/g, ' ')
=======
        .replace(/[^a-z0-9]+/g, ' ')
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
        .trim();
      if (seen.has(key)) return;
      seen.add(key);
      stops.push({
        time: '',
<<<<<<< HEAD
        icon: source.icon || '',
=======
        icon: source.icon || '📍',
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
        title,
        type: source.type || categoryTitle,
        rating: source.rating || 'Suggested stop',
        dur: 'Allow time to explore',
        dist: 'Check local route',
        desc: source.desc || `Explore ${title} as part of your ${PLAN_CITY_LABELS[selectedCity]} trip.`,
        food: '',
        selfie: '',
        nearby: []
      });
    };

    if (selectedCity === 'banaras') {
      categoryIds.forEach(categoryId => {
        const category = BANARAS_CATEGORIES.find(item => item.id === categoryId);
        if (category) categories.push({ title: category.title, items: category.items });
      });
    } else {
      categoryIds.forEach(categoryId => {
        const screen = document.getElementById(`screen-chakrata-${categoryId}`);
        if (!screen) return;
        const title = screen.querySelector('.list-header-title')?.textContent.trim() || categoryId;
        const items = [];
        screen.querySelectorAll('.temple-card, .featured-card, .selfie-card').forEach(card => {
          const name = card.querySelector('.card-name2, .sc-name, .feat-name, .card-name')?.textContent.trim();
          if (!name) return;
          items.push({
            name,
            icon: card.querySelector('.card-emoji-box, .sc-emoji, .feat-emoji, .card-img')?.textContent.trim(),
            type: card.querySelector('.card-type, .sc-tag, .card-tag')?.textContent.trim(),
            rating: card.querySelector('.stars, .sc-stars, .feat-rating, .card-rating')?.textContent.trim(),
            desc: card.querySelector('.card-desc2, .sc-desc, .feat-desc')?.textContent.trim()
          });
        });
        categories.push({ title, items });
      });
    }

    for (let itemIndex = 0; categories.some(category => itemIndex < category.items.length); itemIndex++) {
      categories.forEach(category => {
        const item = category.items[itemIndex];
        if (item) addStop(item, category.title);
      });
    }
    return stops;
  }

  function createCityPlanDays(daysCount) {
    const itineraryStops = collectCityPlanStops();
    const daySizes = daysCount === 1 ? [5] : daysCount === 2 ? [5, 4] : [5, 4, 1];
    const times = ['7:00 AM', '9:30 AM', '12:00 PM', '2:30 PM', '5:00 PM'];
    let offset = 0;
    return daySizes.map((size, dayIndex) => {
      const stops = itineraryStops.slice(offset, offset + size).map((stop, stopIndex) => ({
        ...stop,
        time: times[stopIndex]
      }));
      offset += size;
      return { label: `Day ${dayIndex + 1}`, stops };
    }).filter(day => day.stops.length);
  }

  function clonePlanDays(days) {
    return days.map(day => ({
      label: day.label,
      stops: day.stops.map(stop => ({
        ...stop,
        nearby: (stop.nearby || []).map(item => ({ ...item }))
      }))
    }));
  }

  function updatePlanSummary() {
    const totalStops = activeItineraryDays.reduce((count, day) => count + day.stops.length, 0);
    document.getElementById('plan-chips').innerHTML = `
      <div class="plan-chip plan-chip-blue">${selectedDays} Day${selectedDays > 1 ? 's' : ''}</div>
      <div class="plan-chip plan-chip-green">${totalStops} Stops</div>
      <div class="plan-chip plan-chip-orange">${PLAN_STYLE_LABELS[selectedStyle]}</div>
      <div class="plan-chip plan-chip-purple">${selectedCity === 'mussoorie' ? 'Nearby Gems Included' : 'City Highlights'}</div>
    `;
  }

  function renderPlanDays() {
    let html = '';
    activeItineraryDays.forEach((day, dayIndex) => {
      html += `<div style="margin-bottom:20px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
          <div style="background:#1b6ca8;color:#fff;padding:5px 16px;border-radius:20px;font-size:13px;font-weight:800">${day.label}</div>
          <div style="flex:1;height:1px;background:#dde"></div>
        </div>`;

      day.stops.forEach((stop, stopIndex) => {
        const isLast = stopIndex === day.stops.length - 1;
        html += `
        <div style="display:flex;gap:12px;margin-bottom:${isLast ? '0' : '6px'}">
          <div style="display:flex;flex-direction:column;align-items:center;width:36px;flex-shrink:0">
            <div style="width:36px;height:36px;background:#1b6ca8;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0">${stop.icon}</div>
            ${!isLast ? '<div style="width:2px;flex:1;background:#dde;margin:4px 0;min-height:20px"></div>' : ''}
          </div>
          <div style="flex:1;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.07);margin-bottom:10px">
            <div style="padding:12px 14px 10px">
              <div style="display:flex;justify-content:space-between;align-items:flex-start">
                <div style="font-size:11px;font-weight:700;color:#1b6ca8;background:#e3f2fd;padding:2px 8px;border-radius:5px">${stop.time}</div>
                <div style="font-size:10px;color:#888">${stop.rating}</div>
              </div>
              <div class="itinerary-stop-title" style="font-size:14px;font-weight:800;color:#1a1a2e;margin-top:7px">${stop.title}</div>
              <div style="font-size:10px;font-weight:600;color:#2d6a9f;margin-top:2px">${stop.type} · ${stop.dur} · ${stop.dist}</div>
              <div style="font-size:12px;color:#555;margin-top:8px;line-height:1.6">${stop.desc}</div>
            </div>
            ${stop.food ? `<div style="border-top:1px solid #f5f5f5;padding:9px 14px;background:#fffbf0;display:flex;gap:8px;align-items:flex-start">
              <span style="font-size:12px;color:#b45309;line-height:1.5">${stop.food}</span>
            </div>` : ''}
            ${stop.selfie ? `<div style="border-top:1px solid #f5f5f5;padding:9px 14px;background:#fdf4ff;display:flex;gap:8px;align-items:flex-start">
              <span style="font-size:12px;color:#7e22ce;line-height:1.5">${stop.selfie}</span>
            </div>` : ''}
<<<<<<< HEAD
            ${stop.nearby && stop.nearby.length ? stop.nearby.map((nearby, nearbyIndex) => 
              `<div style="border-top:1px dashed #e0e0e0;padding:9px 14px;display:flex;justify-content:space-between;align-items:center;background:#f9f9f9">
                <div>
                  <div style="font-size:11px;font-weight:700;color:#22c55e"> Also Nearby</div>
=======
            ${stop.nearby && stop.nearby.length ? stop.nearby.map((nearby, nearbyIndex) => `
              <div style="border-top:1px dashed #e0e0e0;padding:9px 14px;display:flex;justify-content:space-between;align-items:center;background:#f9f9f9">
                <div>
                  <div style="font-size:11px;font-weight:700;color:#22c55e">💡 Also Nearby</div>
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
                  <div style="font-size:12px;font-weight:700;color:#1a1a2e;margin-top:1px">${nearby.name}</div>
                  <div style="font-size:10px;color:#888">${nearby.tag}</div>
                </div>
                <button type="button" class="itinerary-add-btn ${nearby.added ? 'itinerary-remove-btn' : ''}"
                  aria-label="${nearby.added ? 'Remove' : 'Add'} ${nearby.name} ${nearby.added ? 'from' : 'to'} itinerary"
                  onclick="toggleNearbyInItinerary(${dayIndex},${stopIndex},${nearbyIndex})">${nearby.added ? 'Remove' : 'Add +'}</button>
              </div>`).join('') : ''}
          </div>
        </div>`;
      });
      html += '</div>';
    });
    document.getElementById('itinerary-days').innerHTML = html;
  }

  function toggleNearbyInItinerary(dayIndex, stopIndex, nearbyIndex) {
    const day = activeItineraryDays[dayIndex];
    const sourceStop = day && day.stops[stopIndex];
    const nearby = sourceStop && sourceStop.nearby[nearbyIndex];
    if (!nearby) return;

    if (nearby.added) {
      const addedStopIndex = day.stops.findIndex(stop => stop.addedNearby === nearby);
      if (addedStopIndex !== -1) day.stops.splice(addedStopIndex, 1);
      nearby.added = false;
    } else {
      nearby.added = true;
      day.stops.splice(stopIndex + 1, 0, {
        time: 'Added stop',
<<<<<<< HEAD
        icon: '',
=======
        icon: '📍',
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
        title: nearby.name,
        type: 'Optional nearby stop',
        rating: 'Added to itinerary',
        dur: 'Flexible',
        dist: 'Check local route',
        desc: nearby.tag,
        food: '',
        selfie: '',
        nearby: [],
        addedNearby: nearby
      });
    }
    updatePlanSummary();
    renderPlanDays();
  }

  function generateItinerary() {
    if (!selectedDays || !selectedStyle) return;
    document.getElementById('plan-picker').style.display = 'none';
    document.getElementById('plan-result').style.display = 'block';
    window.scrollTo(0, 0);

    document.getElementById('plan-title').textContent = `Your ${selectedDays}-Day ${PLAN_CITY_LABELS[selectedCity]} Plan`;
    document.getElementById('plan-sub').textContent = selectedCity === 'mussoorie'
      ? `${PLAN_STYLE_LABELS[selectedStyle]} style · Top-rated spots · Nearby hidden gems`
      : `${PLAN_STYLE_LABELS[selectedStyle]} style · Curated ${PLAN_CITY_LABELS[selectedCity]} places`;

    const days = selectedCity === 'mussoorie'
      ? [
          { label: 'Day 1', stops: ITINERARY_DATA.day1[selectedStyle] },
          ...(selectedDays >= 2 ? [{ label: 'Day 2', stops: day2Base[selectedStyle] }] : []),
          ...(selectedDays >= 3 ? [{ label: 'Day 3', stops: [day3Extras[selectedStyle]] }] : [])
        ]
      : createCityPlanDays(selectedDays);
    activeItineraryDays = clonePlanDays(days);
    updatePlanSummary();
    renderPlanDays();
  }

<<<<<<< HEAD
  //  FOOD 
=======
  // ── FOOD ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let foodFilter='all';
  function setFoodFilter(el,type){
    document.querySelectorAll('#screen-food .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});
    el.style.background='#b91c1c';el.style.color='#fff';el.style.borderColor='#b91c1c';
    foodFilter=type;applyFoodFilter();
  }
  function filterFood(q){applyFoodFilter(q);}
  function applyFoodFilter(q){
    q=(q||document.querySelector('#screen-food .search-row input').value||'').toLowerCase();
    let v=0;
    document.querySelectorAll('#food-cards .temple-card').forEach(card=>{
      const tag=card.dataset.ftag||'',text=card.textContent.toLowerCase();
      let show=true;
      if(foodFilter!=='all'&&!tag.includes(foodFilter))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });
    document.getElementById('food-count').textContent=v;
  }

<<<<<<< HEAD
  //  HIDDEN GEMS 
=======
  // ── HIDDEN GEMS ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let hiddenFilter='all';
  function setHiddenFilter(el,type){
    document.querySelectorAll('#screen-hidden .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});
    el.style.background='#b7791f';el.style.color='#fff';el.style.borderColor='#b7791f';
    hiddenFilter=type;applyHiddenFilter();
  }
  function filterHidden(q){applyHiddenFilter(q);}
  function applyHiddenFilter(q){
    q=(q||document.querySelector('#screen-hidden .search-row input').value||'').toLowerCase();
    let v=0;
    document.querySelectorAll('#hidden-cards .temple-card').forEach(card=>{
      const tag=card.dataset.htag||'',text=card.textContent.toLowerCase();
      let show=true;
      if(hiddenFilter!=='all'&&!tag.includes(hiddenFilter))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });
    document.getElementById('hidden-count').textContent=v;
  }

<<<<<<< HEAD
  //  TREKS 
=======
  // ── TREKS ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let trekFilter='all';
  function setTrekFilter(el,type){
    document.querySelectorAll('#screen-treks .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});
    el.style.background='#1b4332';el.style.color='#fff';el.style.borderColor='#1b4332';
    trekFilter=type;applyTrekFilter();
  }
  function filterTreks(q){applyTrekFilter(q);}
  function applyTrekFilter(q){
    q=(q||document.querySelector('#screen-treks .search-row input').value||'').toLowerCase();
    let v=0;
    document.querySelectorAll('#trek-cards .temple-card').forEach(card=>{
      const diff=card.dataset.diff||'',dur=card.dataset.duration||'',text=card.textContent.toLowerCase();
      let show=true;
      if(trekFilter==='easy'&&diff!=='easy')show=false;
      if(trekFilter==='moderate'&&diff!=='moderate')show=false;
      if(trekFilter==='hard'&&diff!=='hard')show=false;
      if(trekFilter==='day'&&dur!=='day')show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });
    document.getElementById('trek-count').textContent=v;
  }

<<<<<<< HEAD
  //  MARKET 
=======
  // ── MARKET ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let marketFilter='all';
  function setMarketFilter(el,type){
    document.querySelectorAll('#screen-market .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});
    el.style.background='#6b21a8';el.style.color='#fff';el.style.borderColor='#6b21a8';
    marketFilter=type;applyMarketFilter();
  }
  function filterMarket(q){applyMarketFilter(q);}
  function applyMarketFilter(q){
    q=(q||document.querySelector('#screen-market .search-row input').value||'').toLowerCase();
    let v=0;
    document.querySelectorAll('#market-cards .temple-card').forEach(card=>{
      const tag=card.dataset.mtag||'',text=card.textContent.toLowerCase();
      let show=true;
      if(marketFilter!=='all'&&!tag.includes(marketFilter))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });
    document.getElementById('market-count').textContent=v;
  }

<<<<<<< HEAD
  //  STAY 
=======
  // ── STAY ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let stayFilter='all';
  function setStayFilter(el,type){
    document.querySelectorAll('#screen-stay .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});
    el.style.background='#0f766e';el.style.color='#fff';el.style.borderColor='#0f766e';
    stayFilter=type;applyStayFilter();
  }
  function filterStay(q){applyStayFilter(q);}
  function applyStayFilter(q){
    q=(q||document.querySelector('#screen-stay .search-row input').value||'').toLowerCase();
    let v=0;
    document.querySelectorAll('#stay-cards .stay-card').forEach(card=>{
      const tag=card.dataset.stag||'',text=card.textContent.toLowerCase();
      let show=true;
      if(stayFilter==='hotel'&&!tag.includes('hotel'))show=false;
      if(stayFilter==='hostel'&&!tag.includes('hostel'))show=false;
      if(stayFilter==='homestay'&&!tag.includes('homestay'))show=false;
      if(stayFilter==='budget'&&!tag.includes('budget')&&!tag.includes('hostel'))show=false;
      if(stayFilter==='luxury'&&!tag.includes('luxury'))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });
    document.getElementById('stay-count').textContent=v;
  }

<<<<<<< HEAD
  //  CHAKRATA TEMPLES 
=======
  // ── CHAKRATA TEMPLES ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let ckTempleFilter='all';
  function setCkTempleFilter(el,type){document.querySelectorAll('#screen-chakrata-temples .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});el.style.background='#7b2d8b';el.style.color='#fff';el.style.borderColor='#7b2d8b';ckTempleFilter=type;applyCkTempleFilter();}
  function filterCkTemples(q){applyCkTempleFilter(q);}
  function applyCkTempleFilter(q){
    q=(q||document.querySelector('#screen-chakrata-temples .search-row input').value||'').toLowerCase();let v=0;
    document.querySelectorAll('#ck-temple-cards .temple-card').forEach(card=>{
      const type=card.dataset.cktype||'',dist=parseInt(card.dataset.ckdist||'99'),text=card.textContent.toLowerCase();let show=true;
      if(ckTempleFilter==='shiva'&&type!=='shiva')show=false;
      if(ckTempleFilter==='devi'&&type!=='devi')show=false;
      if(ckTempleFilter==='top'&&parseFloat(card.querySelector('.stars')?.textContent||'0')<4.7)show=false;
      if(ckTempleFilter==='nearby'&&dist>10)show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-temple-count').textContent=v;
  }

<<<<<<< HEAD
  //  CHAKRATA TREKS 
=======
  // ── CHAKRATA TREKS ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let ckTrekFilter='all';
  function setCkTrekFilter(el,type){document.querySelectorAll('#screen-chakrata-treks .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});el.style.background='#064e3b';el.style.color='#fff';el.style.borderColor='#064e3b';ckTrekFilter=type;applyCkTrekFilter();}
  function filterCkTreks(q){applyCkTrekFilter(q);}
  function applyCkTrekFilter(q){
    q=(q||document.querySelector('#screen-chakrata-treks .search-row input').value||'').toLowerCase();let v=0;
    document.querySelectorAll('#ck-trek-cards .temple-card').forEach(card=>{
      const diff=card.dataset.ckdiff||'',dur=card.dataset.ckdur||'',text=card.textContent.toLowerCase();let show=true;
      if(ckTrekFilter==='easy'&&diff!=='easy')show=false;
      if(ckTrekFilter==='moderate'&&diff!=='moderate')show=false;
      if(ckTrekFilter==='day'&&dur!=='day')show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-trek-count').textContent=v;
  }

<<<<<<< HEAD
  //  CHAKRATA SELFIE 
=======
  // ── CHAKRATA SELFIE ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let ckSelfieFilter='all';
  function setCkSelfieFilter(el,type){document.querySelectorAll('#screen-chakrata-selfie .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});el.style.background='#d63384';el.style.color='#fff';el.style.borderColor='#d63384';ckSelfieFilter=type;applyCkSelfieFilter();}
  function filterCkSelfie(q){applyCkSelfieFilter(q);}
  function applyCkSelfieFilter(q){
    q=(q||document.querySelector('#screen-chakrata-selfie .search-row input').value||'').toLowerCase();let v=0;
    const featured=document.querySelector('#screen-chakrata-selfie .featured-card');
    if(featured){
      const tags=featured.dataset.cktags||'',text=featured.textContent.toLowerCase();let show=true;
      if(ckSelfieFilter!=='all'&&!tags.includes(ckSelfieFilter))show=false;
      if(q&&!text.includes(q))show=false;
      featured.style.display=show?'block':'none';if(show)v++;
    }
    document.querySelectorAll('#ck-selfie-cards .selfie-card').forEach(card=>{
      const tags=card.dataset.cktags||'',text=card.textContent.toLowerCase();let show=true;
      if(ckSelfieFilter!=='all'&&!tags.includes(ckSelfieFilter))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-selfie-count').textContent=v;
  }

<<<<<<< HEAD
  //  CHAKRATA FOOD 
=======
  // ── CHAKRATA FOOD ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let ckFoodFilter='all';
  function setCkFoodFilter(el,type){document.querySelectorAll('#screen-chakrata-food .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});el.style.background='#b91c1c';el.style.color='#fff';el.style.borderColor='#b91c1c';ckFoodFilter=type;applyCkFoodFilter();}
  function filterCkFood(q){applyCkFoodFilter(q);}
  function applyCkFoodFilter(q){
    q=(q||document.querySelector('#screen-chakrata-food .search-row input').value||'').toLowerCase();let v=0;
    document.querySelectorAll('#ck-food-cards .temple-card').forEach(card=>{
      const tag=card.dataset.ckftag||'',text=card.textContent.toLowerCase();let show=true;
      if(ckFoodFilter!=='all'&&!tag.includes(ckFoodFilter))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-food-count').textContent=v;
  }

<<<<<<< HEAD
  //  CHAKRATA STAY 
=======
  // ── CHAKRATA STAY ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let ckStayFilter='all';
  function setCkStayFilter(el,type){document.querySelectorAll('#screen-chakrata-stay .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});el.style.background='#0f766e';el.style.color='#fff';el.style.borderColor='#0f766e';ckStayFilter=type;applyCkStayFilter();}
  function filterCkStay(q){applyCkStayFilter(q);}
  function applyCkStayFilter(q){
    q=(q||document.querySelector('#screen-chakrata-stay .search-row input').value||'').toLowerCase();let v=0;
    document.querySelectorAll('#ck-stay-cards .stay-card').forEach(card=>{
      const tag=card.dataset.ckstag||'',text=card.textContent.toLowerCase();let show=true;
      if(ckStayFilter==='hotel'&&!tag.includes('hotel'))show=false;
      if(ckStayFilter==='homestay'&&!tag.includes('homestay'))show=false;
      if(ckStayFilter==='budget'&&!tag.includes('budget'))show=false;
      if(ckStayFilter==='luxury'&&!tag.includes('luxury'))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-stay-count').textContent=v;
  }

<<<<<<< HEAD
  //  CHAKRATA HIDDEN 
=======
  // ── CHAKRATA HIDDEN ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  let ckHiddenFilter='all';
  function setCkHiddenFilter(el,type){document.querySelectorAll('#screen-chakrata-hidden .filter-chip').forEach(c=>{c.style.background='';c.style.color='';c.style.borderColor='';});el.style.background='#78350f';el.style.color='#fff';el.style.borderColor='#78350f';ckHiddenFilter=type;applyCkHiddenFilter();}
  function filterCkHidden(q){applyCkHiddenFilter(q);}
  function applyCkHiddenFilter(q){
    q=(q||document.querySelector('#screen-chakrata-hidden .search-row input').value||'').toLowerCase();let v=0;
    document.querySelectorAll('#ck-hidden-cards .temple-card').forEach(card=>{
      const tag=card.dataset.ckhtag||'',text=card.textContent.toLowerCase();let show=true;
      if(ckHiddenFilter!=='all'&&!tag.includes(ckHiddenFilter))show=false;
      if(q&&!text.includes(q))show=false;
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-hidden-count').textContent=v;
  }

<<<<<<< HEAD
  //  CHAKRATA MARKET 
=======
  // ── CHAKRATA MARKET ──
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  function filterCkMarket(q){
    q=(q||'').toLowerCase();let v=0;
    document.querySelectorAll('#ck-market-cards .temple-card').forEach(card=>{
      const show=!q||card.textContent.toLowerCase().includes(q);
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-market-count').textContent=v;
  }

<<<<<<< HEAD
  //  SHARED SAVE 
  function toggleSaveBtn(btn) {
    const isSaved = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', String(!isSaved));
    btn.textContent = isSaved ? 'Save' : 'Saved';
    btn.style.cssText = isSaved
      ? 'background:#f4f6fb;color:#555;border:1.5px solid #e0e0e0;flex:1;padding:8px 0;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px'
      : 'background:#ffe4e6;color:#e11d48;border-color:#fecdd3;flex:1;padding:8px 0;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px';
=======
  // ── SHARED SAVE ──
  function toggleSaveBtn(btn) {
    if (btn.textContent.includes('🤍')) { btn.innerHTML='❤️ Saved'; btn.style.cssText='background:#ffe4e6;color:#e11d48;border-color:#fecdd3;flex:1;padding:8px 0;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px'; }
    else { btn.innerHTML='🤍 Save'; btn.style.cssText='background:#f4f6fb;color:#555;border:1.5px solid #e0e0e0;flex:1;padding:8px 0;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px'; }
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  }

  function getCardName(button) {
    const card = button.closest('.temple-card, .selfie-card, .featured-card, .stay-card, .gem-card, .place-card');
    if (!card) return '';
    const name = card.querySelector(
      '.card-name, .card-name2, .gem-name, .temple-name, .selfie-name, .sc-name, .feat-name, .stay-name'
    );
    return name ? name.textContent.trim() : card.dataset.name || card.textContent.replace(/\s+/g, ' ').trim().slice(0, 80);
  }

  function getCardDestination(button) {
    const card = button.closest('.temple-card, .selfie-card, .featured-card, .stay-card, .gem-card, .place-card');
    const screen = card && card.closest('.screen');
    const cityKey = screen && screen.id.startsWith('screen-chakrata-')
      ? 'chakrata'
      : screen && screen.id.startsWith('screen-banaras-')
        ? 'banaras'
        : screen && screen.id === 'screen-home'
          ? selectedCity
          : 'mussoorie';
    return {
      city: CITY_CONTEXT[cityKey].label,
      mapsCity: cityKey === 'banaras' ? 'Varanasi' : CITY_CONTEXT[cityKey].label,
      state: cityKey === 'banaras' ? 'Uttar Pradesh' : 'Uttarakhand'
    };
  }

  function openDirections(button) {
    const name = getCardName(button);
    const destination = getCardDestination(button);
    const query = name ? `${name}, ${destination.mapsCity}, ${destination.state}` : `${destination.mapsCity}, ${destination.state}`;
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank', 'noopener');
  }

  function shareCard(button) {
    const name = getCardName(button) || 'this place';
    const destination = getCardDestination(button);
    const query = `${name}, ${destination.mapsCity}, ${destination.state}`;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
<<<<<<< HEAD
    const message = `Check out ${name} in ${destination.city} on Safar:\n${mapsUrl}`;
=======
    const message = `Check out ${name} in ${destination.city} on सfar:\n${mapsUrl}`;
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  function setNotificationsOpen(isOpen) {
    const panel = document.getElementById('notification-panel');
    const button = document.querySelector('.notif-btn');
    if (!panel || !button) {
      console.error('The notifications panel is not available.');
      return;
    }
    panel.hidden = !isOpen;
    button.setAttribute('aria-expanded', String(isOpen));
  }

  function toggleNotifications() {
    const panel = document.getElementById('notification-panel');
    if (!panel) {
      console.error('The notifications panel is not available.');
      return;
    }
    setNotificationsOpen(panel.hidden);
  }

  document.addEventListener('click', event => {
    const panel = document.getElementById('notification-panel');
    if (panel && !panel.hidden && !event.target.closest('.notification-wrapper')) {
      setNotificationsOpen(false);
    }

    const button = event.target.closest('button');
    if (!button) return;

    if (button.classList.contains('notif-btn')) {
      event.stopPropagation();
      toggleNotifications();
    } else if (button.classList.contains('notification-close')) {
      event.stopPropagation();
      setNotificationsOpen(false);
      document.querySelector('.notif-btn').focus();
    } else if (
      button.textContent.includes('Directions') ||
      button.textContent.includes('Location')
    ) {
      event.stopPropagation();
      openDirections(button);
    } else if (
      button.classList.contains('btn-share') ||
      button.textContent.includes('Share')
    ) {
      event.stopPropagation();
      shareCard(button);
    } else if (button.textContent.includes('Ask Host')) {
      event.stopPropagation();
      window.alert('Host chat is coming soon.');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const panel = document.getElementById('notification-panel');
    if (!panel || panel.hidden) return;
    setNotificationsOpen(false);
    document.querySelector('.notif-btn').focus();
  });

  renderBanarasScreens();

  document.querySelectorAll('.temple-card, .selfie-card, .stay-card, .featured-card').forEach(card => {
    if (card.closest('#food-cards, #ck-food-cards, #banaras-food-cards')) return;
    const actions = card.querySelector('.card-actions, .sc-actions, .feat-actions');
    if (!actions) return;

    const photosLink = document.createElement('a');
    photosLink.className = `${actions.classList.contains('feat-actions') ? 'feat-btn' : 'action-btn'} btn-photos`;
    const placeName = getCardName(card.querySelector('.card-actions, .sc-actions, .feat-actions'));
    const screenId = card.closest('.screen')?.id || '';
    const destination = screenId.includes('chakrata')
      ? { city: 'Chakrata', state: 'Uttarakhand' }
      : screenId.includes('banaras')
        ? { city: 'Varanasi', state: 'Uttar Pradesh' }
        : { city: 'Mussoorie', state: 'Uttarakhand' };
    const query = `${placeName}, ${destination.city}, ${destination.state}`;
    photosLink.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
    photosLink.target = '_blank';
    photosLink.rel = 'noopener noreferrer';
<<<<<<< HEAD
    photosLink.textContent = ' Photos';
=======
    photosLink.textContent = '📷 Photos';
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
    photosLink.setAttribute('aria-label', `View photos of ${placeName}`);
    actions.appendChild(photosLink);
  });

  function renderFoodRating(widget, rating) {
    widget.dataset.rating = rating || '';
    widget.querySelectorAll('.food-rating-button').forEach(button => {
      const selected = button.dataset.value === rating;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    widget.querySelector('.food-rating-status').textContent = rating
      ? 'Your rating is saved on this device'
      : 'Choose Good or Bad';
  }

<<<<<<< HEAD
  const PLACE_PHOTOS = {
    'Welcomhotel by ITC — The Savoy': { src: 'assets/places/welcomhotel-by-itc-the-savoy.jpg', alt: 'Welcomhotel by ITC — The Savoy' },
    'Brahmakamal': { src: 'assets/places/brahmakamal.jpg', alt: 'Brahmakamal' },
    'The Claridges Nabha Residence': { src: 'assets/places/the-claridges-nabha-residence.jpg', alt: 'The Claridges Nabha Residence' },
    'The Vintage Hill Village': { src: 'assets/places/the-vintage-hill-village.jpg', alt: 'The Vintage Hill Village' },
    'Hotel Wraveler Inn': { src: 'assets/places/hotel-wraveler-inn.jpg', alt: 'Hotel Wraveler Inn' },
    'A Santorini Home by le Rêve': { src: 'assets/places/a-santorini-home-by-le-r-ve.jpg', alt: 'A Santorini Home by le Rêve' },
    'Ananta Prana Homestay': { src: 'assets/places/ananta-prana-homestay.jpg', alt: 'Ananta Prana Homestay' },
    'Landour Vintage Homestay': { src: 'assets/places/landour-vintage-homestay.jpg', alt: 'Landour Vintage Homestay' },
    'The Brigadiers Cottage': { src: 'assets/places/the-brigadiers-cottage.jpg', alt: 'The Brigadiers Cottage' },
    'Shalom Backpackers Mussoorie': { src: 'assets/places/shalom-backpackers-mussoorie.jpg', alt: 'Shalom Backpackers Mussoorie' },
    'The Hosteller — Mall Road': { src: 'assets/places/the-hosteller-mall-road.jpg', alt: 'The Hosteller — Mall Road' },
    'Zostel Plus Mussoorie': { src: 'assets/places/zostel-plus-mussoorie.jpg', alt: 'Zostel Plus Mussoorie' },
    'The Social Stays Mussoorie': { src: 'assets/places/the-social-stays-mussoorie.jpg', alt: 'The Social Stays Mussoorie' },
    'Nag Tibba Trek': { src: 'assets/places/nag-tibba-trek.jpg', alt: 'Nag Tibba Trek' },
    'Lal Tibba Trek': { src: 'assets/places/lal-tibba-trek.jpg', alt: 'Lal Tibba Trek' },
    'Camel\'s Back Road Walk': { src: 'assets/places/camels-back-road.jpg', alt: 'Camel\'s Back Road Walk' },
    'George Everest Heritage Trail': { src: 'assets/places/george-everest-heritage-trail.jpg', alt: 'George Everest Heritage Trail' },
    'Benog Hill Trek': { src: 'assets/places/benog-hill-trek.jpg', alt: 'Benog Hill Trek' },
    'Cloud\'s End Forest Trek': { src: 'assets/places/clouds-end-forest-trek.jpg', alt: 'Cloud\'s End Forest Trek' },
    'Jabarkhet Reserve Forest Trail': { src: 'assets/places/jabarkhet-reserve-forest-trail.jpg', alt: 'Jabarkhet Reserve Forest Trail' },
    'Bhadraj Temple Trek': { src: 'assets/places/bhadraj-temple-trek.jpg', alt: 'Bhadraj Temple Trek' },
    'Gun Hill': { src: 'assets/places/gun-hill.jpg', alt: 'Gun Hill' },
    'Kempty Falls': { src: 'assets/places/kempty-falls.jpg', alt: 'Kempty Falls' },
    'Landour & Char Dukan': { src: 'assets/places/landour-char-dukan.jpg', alt: 'Landour & Char Dukan' },
    'George Everest House': { src: 'assets/places/george-everest-house.jpg', alt: 'George Everest House' },
    'Cloud’s End': { src: 'assets/places/cloud-s-end.jpg', alt: 'Cloud’s End' },
    'Mall Road': { src: 'assets/places/mall-road-mussoorie.jpg', alt: 'Mall Road, Mussoorie' },
    'Dalai Hills': { src: 'assets/places/dalai-hills.jpg', alt: 'Dalai Hills' },
    'Bhatta Falls': { src: 'assets/places/bhatta-falls.jpg', alt: 'Bhatta Falls' },
    'Jwala Devi': { src: 'assets/places/jwala-devi-mussoorie.jpg', alt: 'Jwala Devi Temple, Mussoorie' },
    'Jwala Devi Temple': { src: 'assets/places/jwala-devi-mussoorie.jpg', alt: 'Jwala Devi Temple, Mussoorie' },
    'Company Garden': { src: 'assets/places/company-garden.jpg', alt: 'Company Garden' },
    'Lal Tibba': { src: 'assets/places/lal-tibba.jpg', alt: 'Lal Tibba' },
    'Lakhamandal': { src: 'assets/places/lakhamandal-temple.jpg', alt: 'Lakhamandal Temple' },
    'Lakhamandal Temple': { src: 'assets/places/lakhamandal-temple.jpg', alt: 'Lakhamandal Temple' },
    'Shedup Choepelling Temple': { src: 'assets/places/shedup-choepelling-temple.jpg', alt: 'Shedup Choepelling Temple, Mussoorie' },
    'Jharipani Falls': { src: 'assets/places/jharipani-falls.jpg', alt: 'Jharipani Falls, Mussoorie' },
    'Mossy Falls': { src: 'assets/places/mossy-falls.jpg', alt: 'Mossy Falls, Mussoorie' },
    'Jabarkhet Nature Reserve': { src: 'assets/places/jabarkhet-reserve-forest-trail.jpg', alt: 'Jabarkhet Nature Reserve, Mussoorie' },
    'Benog Wildlife Sanctuary': { src: 'assets/places/benog-wildlife-sanctuary.jpg', alt: 'Benog Wildlife Sanctuary, Mussoorie' },
    'Happy Valley': { src: 'assets/places/happy-valley.jpg', alt: 'Happy Valley, Mussoorie' },
    'Sisters Bazaar, Landour': { src: 'assets/places/sisters-bazaar.jpg', alt: 'Sisters Bazaar, Landour' },
    'Tibetan Market': { src: 'assets/places/tibetan-market.jpg', alt: 'Tibetan Market, Mussoorie' },
    'Kulri Bazaar': { src: 'assets/places/kulri-bazaar.jpg', alt: 'Kulri Bazaar, Mussoorie' },
    'Mall Road Shops': { src: 'assets/places/mall-road-mussoorie.jpg', alt: 'Mall Road Shops, Mussoorie' },
    'Library Bazaar (Gandhi Chowk)': { src: 'assets/places/library-bazaar.jpg', alt: 'Library Bazaar, Mussoorie' },
    'Singori': { src: 'assets/places/singori.jpg', alt: 'Traditional Singori sweet' },
    'Papa Laphing': { src: 'assets/places/papa-laphing.jpg', alt: 'Laphing at Mussoorie' },
    'Char Dukan, Landour': { src: 'assets/places/landour-char-dukan.jpg', alt: 'Char Dukan, Landour' },
    'The Hosteller Chakrata': { src: 'assets/places/the-hosteller-chakrata.jpg', alt: 'The Hosteller Chakrata' },
    'Tree House Tiger Fall Eco Resort': { src: 'assets/places/tree-house-tiger-fall-eco-resort.jpg', alt: 'Tree House Tiger Fall Eco Resort' },
    'Mohana House Home Stay': { src: 'assets/places/mohana-house-home-stay.jpg', alt: 'Mohana House Home Stay' },
    'Pinaceae Resort': { src: 'assets/places/pinaceae-resort.jpg', alt: 'Pinaceae Resort' },
    'Sunlight HomeStay Mohana': { src: 'assets/places/sunlight-homestay-mohana.jpg', alt: 'Sunlight HomeStay Mohana' },
    'Kanasar Homestay': { src: 'assets/places/kanasar-homestay.jpg', alt: 'Kanasar Homestay' },
    'Panchvati Eco Homestay': { src: 'assets/places/panchvati-eco-homestay.jpg', alt: 'Panchvati Eco Homestay' },
    'Tiger Falls Trek': { src: 'assets/places/tiger-falls-trek.jpg', alt: 'Tiger Falls Trek' },
    'Budher Caves Trek': { src: 'assets/places/budher-caves-trek.jpg', alt: 'Budher Caves Trek' },
    'Thana Danda Peak Trek': { src: 'assets/places/thana-danda-peak-trek.jpg', alt: 'Thana Danda Peak Trek' },
    'Chilmiri Neck': { src: 'assets/places/chilmiri-neck.jpg', alt: 'Chilmiri Neck' },
    'Moila Top': { src: 'assets/places/moila-top.jpg', alt: 'Moila Top' },
    'Moila Top Trek': { src: 'assets/places/moila-top-trek.jpg', alt: 'Moila Top Trek' },
    'Moila Top — 2,750m': { src: 'assets/places/moila-top-selfie.jpg', alt: 'Moila Top — 2,750m' },
    'Lokhandi Snow Point': { src: 'assets/places/lokhandi-snow-point.jpg', alt: 'Lokhandi Snow Point' },
    'Tiger Falls': { src: 'assets/places/tiger-falls.jpg', alt: 'Tiger Falls' },
    'Deoban "God\'s Forest"': { src: 'assets/places/deoban-god-s-forest.jpg', alt: 'Deoban "God\'s Forest"' },
    'Jaunsari Village Homestay Experience': { src: 'assets/places/jaunsari-village-homestay-experience.jpg', alt: 'Jaunsari Village Homestay Experience' },
    'Ramnagar Fort Riverside': { src: 'assets/places/ramnagar-fort-riverside.jpg', alt: 'Ramnagar Fort Riverside' },
    'BHU New Vishwanath Temple': { src: 'assets/places/bhu-new-vishwanath-temple.jpg', alt: 'BHU New Vishwanath Temple' },
    'Banaras Hindu University': { src: 'assets/places/bhu-campus-stroll.jpg', alt: 'Banaras Hindu University' },
    'Dashashwamedh Riverfront': { src: 'assets/places/dashashwamedh-riverfront.jpg', alt: 'Dashashwamedh Riverfront' },
    'Dashashwamedh Ghat': { src: 'assets/places/dashashwamedh-ghat-varanasi.jpg', alt: 'Dashashwamedh Ghat' },
    'Assi Ghat': { src: 'assets/places/assi-ghat-varanasi.jpg', alt: 'Assi Ghat' },
    'Sarnath': { src: 'assets/places/sarnath-varanasi.jpg', alt: 'Sarnath' },
    'Manikarnika Ghat Viewpoint': { src: 'assets/places/manikarnika-ghat-viewpoint.jpg', alt: 'Manikarnika Ghat Viewpoint' },
    'Old City Heritage-Lane Walk': { src: 'assets/places/vishwanath-gali-varanasi.jpg', alt: 'Old City Heritage-Lane Walk' },
    'Tulsi Ghat': { src: 'assets/places/tulsi-ghat-varanasi.jpg', alt: 'Tulsi Ghat, Varanasi' },
    'Bhadaini Ghat': { src: 'assets/places/bhadaini-ghat-varanasi.jpg', alt: 'Bhadaini Ghat, Varanasi' },
    'Chet Singh Ghat': { src: 'assets/places/chet-singh-ghat-varanasi.jpg', alt: 'Chet Singh Ghat, Varanasi' },
    'Kedar Ghat': { src: 'assets/places/kedar-ghat-varanasi.jpg', alt: 'Kedar Ghat, Varanasi' },
    'Darbhanga Ghat': { src: 'assets/places/darbhanga-ghat-varanasi.jpg', alt: 'Darbhanga Ghat, Varanasi' },
    'Manikarnika Ghat': { src: 'assets/places/manikarnika-ghat-varanasi.jpg', alt: 'Manikarnika Ghat, Varanasi' },
    'Man Mandir Ghat': { src: 'assets/places/man-mandir-ghat-varanasi.jpg', alt: 'Man Mandir Ghat, Varanasi' },
    'Scindia Ghat': { src: 'assets/places/scindia-ghat-varanasi.jpg', alt: 'Scindia Ghat, Varanasi' },
    'Lalita Ghat': { src: 'assets/places/lalita-ghat-varanasi.jpg', alt: 'Lalita Ghat, Varanasi' },
    'Sant Ravidas Ghat': { src: 'assets/places/sant-ravidas-ghat-varanasi.jpg', alt: 'Sant Ravidas Ghat, Varanasi' },
    'Panchaganga Ghat': { src: 'assets/places/panchaganga-ghat-varanasi.jpg', alt: 'Panchaganga Ghat, Varanasi' },
    'Kashi Vishwanath Temple': { src: 'assets/places/kashi-vishwanath-temple-varanasi.jpg', alt: 'Kashi Vishwanath Temple' },
    'Sankat Mochan Hanuman Temple': { src: 'assets/places/sankat-mochan-hanuman-temple-varanasi.jpg', alt: 'Sankat Mochan Hanuman Temple' },
    'Durga Kund Temple': { src: 'assets/places/durga-kund-temple-varanasi.jpg', alt: 'Durga Kund Temple' },
    'New Vishwanath Temple (BHU)': { src: 'assets/places/new-vishwanath-temple-bhu-varanasi.jpg', alt: 'New Vishwanath Temple at Banaras Hindu University' },
    'Tulsi Manas Temple': { src: 'assets/places/tulsi-manas-temple-varanasi.jpg', alt: 'Tulsi Manas Temple' },
    'Mulagandha Kuti Vihara': { src: 'assets/places/mulagandha-kuti-vihara-varanasi.jpg', alt: 'Mulagandha Kuti Vihara at Sarnath' },
    'Old City Guesthouses': { src: 'assets/places/old-city-guesthouses-varanasi.jpg', alt: 'Old-city guesthouses in Varanasi' },
    'Cantonment Hotels': { src: 'assets/places/cantonment-hotels-varanasi.jpg', alt: 'Hotels in Varanasi Cantonment' },
    'Sunrise Ghat Walk': { src: 'assets/places/sunrise-ghat-walk-varanasi.jpg', alt: 'Sunrise walk at a Varanasi ghat' },
    'Banarasi Paan': { src: 'assets/places/banarasi-paan-varanasi.jpg', alt: 'Banarasi paan' },
    'Assi Ghat Homestays': { src: 'assets/places/assi-ghat-varanasi.jpg', alt: 'Assi Ghat homestay area, Varanasi' },
    'Heritage Havelis': { src: 'assets/places/heritage-havelis.jpg', alt: 'Heritage haveli in Varanasi' },
    'Baati Chokha': { src: 'assets/places/baati-chokha.jpg', alt: 'Baati chokha meal' },
    'Lassi at Blue Lassi Shop': { src: 'assets/places/blue-lassi.jpg', alt: 'Blue Lassi Shop, Varanasi' },
    'Bajardiha Silk-Weaving Neighbourhood': { src: 'assets/places/bajardiha-silk-weaving-neighbourhood.jpg', alt: 'Silk weaving neighbourhood in Varanasi' },
    'Lalita Ghat and Nepali Temple': { src: 'assets/places/lalita-ghat-nepali-temple.jpg', alt: 'Lalita Ghat and Nepali Temple, Varanasi' },
    'Sankat Mochan Area Morning Walk': { src: 'assets/places/sankat-mochan-morning-walk.jpg', alt: 'Morning walk around Sankat Mochan, Varanasi' },
    'Chunar Fort Day Trip': { src: 'assets/places/chunar-fort.jpg', alt: 'Chunar Fort, Uttar Pradesh' },
    'Banarasi Silk Weavers': { src: 'assets/places/banarasi-silk-weavers.jpg', alt: 'Banarasi silk weaving' },
    'Vishwanath Gali': { src: 'assets/places/vishwanath-gali.jpg', alt: 'Vishwanath Gali, Varanasi' },
    'Chowk Sweets and Paan': { src: 'assets/places/chowk-sweets-paan.jpg', alt: 'Chowk sweets and paan shops, Varanasi' },
    'Assi to Dashashwamedh Ghat Walk': { src: 'assets/places/dashashwamedh-ghat-varanasi.jpg', alt: 'Assi to Dashashwamedh Ghat walking route' },
    'Sarnath Archaeological Circuit': { src: 'assets/places/sarnath-varanasi.jpg', alt: 'Sarnath Archaeological Circuit' },
    'BHU Campus Stroll': { src: 'assets/places/bhu-campus-stroll.jpg', alt: 'Banaras Hindu University campus walk' },
    'Mahasu Devta Temple': { src: 'assets/places/mahasu-devta-temple.jpg', alt: 'Mahasu Devta Temple near Chakrata' },
    'Hanol Temple': { src: 'assets/places/hanol-temple.jpg', alt: 'Hanol Mahasu Devta Temple' },
    'Deoban "God\'s Forest" Walk': { src: 'assets/places/deoban-god-s-forest.jpg', alt: 'Deoban forest walk near Chakrata' },
    'Tiger Falls': { src: 'assets/places/tiger-falls.jpg', alt: 'Tiger Falls, Chakrata' },
    'Moila Top': { src: 'assets/places/moila-top.jpg', alt: 'Moila Top, Chakrata' },
    'Chilmiri Neck': { src: 'assets/places/chilmiri-neck.jpg', alt: 'Chilmiri Neck, Chakrata' },
    'Lokhandi Snow Point': { src: 'assets/places/lokhandi-snow-point.jpg', alt: 'Lokhandi Snow Point, Chakrata' },
    'The Hosteller Chakrata': { src: 'assets/places/the-hosteller-chakrata.jpg', alt: 'The Hosteller Chakrata' },
    'Tree House Tiger Fall Eco Resort': { src: 'assets/places/tree-house-tiger-fall-eco-resort.jpg', alt: 'Tree House Tiger Fall Eco Resort' },
    'Mohana House Home Stay': { src: 'assets/places/mohana-house-home-stay.jpg', alt: 'Mohana House Home Stay' },
    'Pinaceae Resort': { src: 'assets/places/pinaceae-resort.jpg', alt: 'Pinaceae Resort, Chakrata' },
    'Sunlight HomeStay Mohana': { src: 'assets/places/sunlight-homestay-mohana.jpg', alt: 'Sunlight Homestay Mohana' },
    'Kanasar Homestay': { src: 'assets/places/kanasar-homestay.jpg', alt: 'Kanasar Homestay' },
    'Panchvati Eco Homestay': { src: 'assets/places/panchvati-eco-homestay.jpg', alt: 'Panchvati Eco Homestay' },
    'Maa Surkanda Devi': {
      src: 'assets/places/maa-surkanda-devi.jpg',
      alt: 'Surkanda Devi Temple'
    },
    'Bhadraj Temple': {
      src: 'assets/places/bhadraj-temple.jpg',
      alt: 'Bhadraj Temple'
    },
    'Nag Devta Temple': {
      src: 'assets/places/nag-devta-temple.jpg',
      alt: 'Nag Devta Temple'
    }
  };

  const HOME_PHOTOS = {
    'Kempty Falls': { src: 'assets/places/kempty-falls-alt.jpg', alt: 'Kempty Falls' },
    'Gun Hill': { src: 'assets/places/gun-hill-alt.jpg', alt: 'Gun Hill' },
    'Lal Tibba': { src: 'assets/places/lal-tibba-alt.jpg', alt: 'Lal Tibba' },
    'Tiger Falls': { src: 'assets/places/tiger-falls-alt.jpg', alt: 'Tiger Falls' },
    'Chilmiri Neck': { src: 'assets/places/chilmiri-neck-alt.jpg', alt: 'Chilmiri Neck' }
  };

  const CATEGORY_PHOTOS = {
    Food: { src: 'assets/categories/food.jpg', alt: 'Indian food' },
    Stay: { src: 'assets/categories/stay.jpg', alt: 'Hotel accommodation' },
    Temples: { src: 'assets/categories/temples.jpg', alt: 'Hindu temple' },
    'Selfie Spots': { src: 'assets/categories/selfie.jpg', alt: 'Mountain viewpoint' },
    'Hidden Gems': { src: 'assets/categories/hidden.jpg', alt: 'Hidden waterfall' },
    Treks: { src: 'assets/categories/treks.jpg', alt: 'Mountain trekking trail' },
    'Local Market': { src: 'assets/categories/market.jpg', alt: 'Local market' },
    'Must Visit': { src: 'assets/categories/visit.jpg', alt: 'Varanasi landmark' },
    Ghats: { src: 'assets/categories/ghats.jpg', alt: 'Varanasi riverfront ghats' },
    Walks: { src: 'assets/categories/walks.jpg', alt: 'Varanasi old-city walking lane' },
    'Photo Spots': { src: 'assets/categories/selfie.jpg', alt: 'Photography spot' }
  };

  function applyPlacePhotos() {
    document.querySelectorAll('.card-save, .btn-save-card').forEach(button => {
      button.textContent = 'Save';
      button.setAttribute('aria-pressed', 'false');
    });

    document.querySelectorAll('.cat-icon').forEach(icon => {
      const label = icon.closest('.cat-item')?.querySelector('.cat-label')?.textContent.trim() || '';
      icon.textContent = label.split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase();
    });

    document.querySelectorAll('.logo-icon').forEach(icon => {
      icon.textContent = 'S';
    });

    document.querySelectorAll('.card-emoji-box, .sc-emoji, .feat-emoji, .card-img, .gem-emoji').forEach(media => {
      const card = media.closest('.temple-card, .selfie-card, .featured-card, .stay-card, .gem-card, .place-card');
      const name = card ? getCardName(media) : '';
      const screenId = card?.closest('.screen')?.id || '';
      const exactPhoto = screenId === 'screen-home' || screenId === 'screen-chakrata-home'
        ? HOME_PHOTOS[name] || PLACE_PHOTOS[name]
        : PLACE_PHOTOS[name];
      let photo = exactPhoto;

      if (photo) {
        media.classList.add('photo-media');
        media.style.setProperty('--place-photo', `url("${photo.src}")`);
        media.setAttribute('role', 'img');
        media.setAttribute('aria-label', photo.alt);
        return;
      }

      if ((screenId.includes('banaras') || screenId.includes('temples') ||
        screenId.includes('stay') || screenId.includes('treks') ||
        screenId.includes('selfie') || screenId.includes('hidden')) &&
        (media.classList.contains('card-emoji-box') || media.classList.contains('sc-emoji'))) {
        media.classList.add('photo-unavailable');
        media.textContent = 'Photo unavailable';
      }
    });
  }

  function restoreInterfaceSymbols() {
    const categorySymbols = {
      Food: '🍜', Stay: '🏨', Temples: '🛕', 'Selfie Spots': '🤳',
      'Hidden Gems': '💎', Treks: '🥾', 'Local Market': '🛒',
      'Must Visit': '🛕', Ghats: '🌊', Walks: '🥾', 'Photo Spots': '📸'
    };
    const moodSymbols = {
      All: '✨', Adventure: '🏔️', Relaxing: '😌', Budget: '💰',
      Family: '👨‍👩‍👧', Religious: '🙏', Photography: '📸'
    };
    const navSymbols = { explore: '🏠', map: '🗺️', plan: '📅', community: '👥', profile: '👤' };

    document.querySelectorAll('.logo-icon').forEach(icon => icon.textContent = '🏔️');
    document.querySelectorAll('.notif-btn').forEach(button => button.textContent = '🔔');
    document.querySelectorAll('.feedback-btn').forEach(button => button.textContent = '💬 Feedback');
    document.querySelectorAll('.banner-icon').forEach(icon => icon.textContent = '🙋');
    document.querySelectorAll('.search-box > span, .search-row > span').forEach(icon => icon.textContent = '🔍');
    document.querySelectorAll('.hero-title').forEach(title => {
      if (!title.textContent.includes('👋')) title.textContent += ' 👋';
    });

    const citySymbols = ['🏔️', '🌲', '🪔'];
    document.querySelectorAll('.city-card').forEach((card, index) => {
      const symbol = card.firstElementChild;
      if (symbol) symbol.textContent = citySymbols[index] || '';
      const tagTexts = card.querySelectorAll(':scope > div > span');
      const tagSymbols = index === 0
        ? ['🌄', '🌊', '🛕', '🏨']
        : index === 1
          ? ['💦', '🌲', '🎭', '🥾']
          : ['🛕', '🌅', '🧵', '🍲'];
      tagTexts.forEach((tag, tagIndex) => {
        if (!tag.textContent.trim().startsWith(tagSymbols[tagIndex])) {
          tag.textContent = `${tagSymbols[tagIndex]} ${tag.textContent.trim()}`;
        }
      });
    });
    const cityPageSymbol = document.querySelector('#screen-city > div > div:nth-child(2) > div:first-child');
    if (cityPageSymbol) cityPageSymbol.textContent = '🗺️';

    const headerSymbols = {
      Temples: '🛕', 'Hidden Gems': '💎', 'Local Market': '🛒', Food: '🍜'
    };
    document.querySelectorAll('.list-header-title').forEach(title => {
      const label = title.textContent.trim();
      const symbol = headerSymbols[label];
      if (symbol && !label.includes(symbol)) title.textContent = `${symbol} ${label}`;
    });

    const headerEmoji = {
      Temples: '🛕', 'Hidden Gems': '💎', 'Local Market': '🛒', Food: '🍜'
    };
    document.querySelectorAll('.list-header').forEach(header => {
      const title = header.querySelector('.list-header-title')?.textContent.trim();
      const icon = header.querySelector('.list-header-emoji');
      const label = Object.keys(headerEmoji).find(key => title?.includes(key));
      if (icon && label) {
        icon.textContent = headerEmoji[label];
      } else if (icon) {
        icon.textContent = '';
      }
    });
    document.querySelectorAll('.cat-icon').forEach(icon => {
      const label = icon.closest('.cat-item')?.querySelector('.cat-label')?.textContent.trim();
      const photo = CATEGORY_PHOTOS[label];
      if (photo) {
        icon.replaceChildren();
        const image = document.createElement('img');
        image.src = photo.src;
        image.alt = photo.alt;
        icon.appendChild(image);
      } else {
        icon.textContent = categorySymbols[label] || '';
      }
    });
    document.querySelectorAll('.mood-chip').forEach(chip => {
      const label = chip.textContent.trim();
      chip.textContent = `${moodSymbols[label] || ''} ${label}`.trim();
    });
    document.querySelectorAll('.nav-item').forEach(item => {
      const icon = item.querySelector('.nav-icon');
      const key = item.id.replace('nav-', '');
      if (icon) icon.textContent = navSymbols[key] || '';
    });

    const gemSymbols = ['☕', '🌲', '🍜'];
    document.querySelectorAll('.gem-emoji').forEach((icon, index) => {
      icon.textContent = gemSymbols[index % gemSymbols.length];
    });
  }

=======
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
  document.querySelectorAll('#food-cards .temple-card, #ck-food-cards .temple-card, #banaras-food-cards .temple-card').forEach(card => {
    const list = card.closest('#food-cards, #ck-food-cards, #banaras-food-cards');
    const name = card.querySelector('.card-name2');
    if (!list || !name) return;

    const city = list.id === 'ck-food-cards' ? 'chakrata' : list.id === 'banaras-food-cards' ? 'banaras' : 'mussoorie';
<<<<<<< HEAD
    const foodId = name.textContent.trim().toLowerCase().replace(/[a-z0-9]+/g, '-').replace(/-|-$/g, '');
=======
    const foodId = name.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
    const storageKey = `explorly-food-rating-v1:${city}:${foodId}`;
    const savedRating = localStorage.getItem(storageKey);
    const widget = document.createElement('div');
    widget.className = 'food-rating';
    widget.setAttribute('role', 'group');
    widget.setAttribute('aria-label', `Rate ${name.textContent.trim()}`);
    widget.innerHTML = `
      <div class="food-rating-title">How was this food?</div>
      <div class="food-meter" aria-hidden="true">
        <span class="food-meter-segment"></span><span class="food-meter-segment"></span>
        <span class="food-meter-segment"></span><span class="food-meter-segment"></span>
        <span class="food-meter-segment"></span><span class="food-meter-marker"></span>
      </div>
      <div class="food-meter-labels" aria-hidden="true"><span>LOW</span><span>HIGH</span></div>
      <div class="food-rating-options">
<<<<<<< HEAD
        <button class="food-rating-button" type="button" data-value="bad" aria-pressed="false"> Bad</button>
        <button class="food-rating-button" type="button" data-value="good" aria-pressed="false"> Good</button>
=======
        <button class="food-rating-button" type="button" data-value="bad" aria-pressed="false">👎 Bad</button>
        <button class="food-rating-button" type="button" data-value="good" aria-pressed="false">👍 Good</button>
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
      </div>
      <div class="food-rating-status" aria-live="polite"></div>
    `;
    card.appendChild(widget);
    renderFoodRating(widget, savedRating === 'good' || savedRating === 'bad' ? savedRating : '');

    widget.querySelectorAll('.food-rating-button').forEach(button => {
      button.addEventListener('click', () => {
        const rating = button.dataset.value;
        localStorage.setItem(storageKey, rating);
        renderFoodRating(widget, rating);
      });
    });
<<<<<<< HEAD

  });

  applyPlacePhotos();
  restoreInterfaceSymbols();
=======
  });
>>>>>>> a4e597457ee2a7d0341d56a2832c81f18edf3c73
