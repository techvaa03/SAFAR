  //  FEEDBACK 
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

  let CITY_CONTEXT = {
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
  let CONTENT_MODE = false;
  const CITY_SCREEN_TEMPLATES = {
    'screen-home': String.raw`
<div class="screen" id="screen-home">
  <div class="hero">
    <div class="hero-overlay"></div>
    <svg class="mountains" viewBox="0 0 420 80" xmlns="http://www.w3.org/2000/svg">
      <polygon points="0,80 60,30 120,60 180,20 260,55 320,25 380,45 420,30 420,80" fill="rgba(255,255,255,0.08)"/>
      <polygon points="0,80 80,45 150,70 220,35 300,65 370,38 420,55 420,80" fill="rgba(255,255,255,0.05)"/>
    </svg>
    <div class="hero-content">
      <div class="top-bar">
        <div class="app-logo">
          <div class="logo-icon"></div>
          <div>
            <div class="app-name">Safar</div>
            <div class="app-tagline">Travel like you know someone there.</div>
          </div>
        </div>
        <button onclick="goTo('city')" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer"> Cities</button>
      </div>
      <div class="hero-title">Mussoorie</div>
      <div class="hero-subtitle">What are you looking for in Mussoorie today?</div>
    </div>
  </div>

  <div class="search-wrapper">
    <div class="search-box">
      <span></span>
      <input type="search" placeholder="Search places, food, hotels..." aria-label="Search Mussoorie places, food, and hotels" oninput="searchHome(this,'mussoorie')"/>
      <button type="button" class="filter-btn" onclick="searchHome(this.parentElement.querySelector('input'),'mussoorie')">Search</button>
    </div>
    <div class="home-search-results" hidden></div>
  </div>

  <div class="section">
    <div class="section-header">
      <span class="section-title">Explore by Category</span>
    </div>
    <div class="categories cards-scroll category-scroll">
      <div class="cat-item cat-food" onclick="goTo('food')"><div class="cat-icon"></div><span class="cat-label">Food</span></div>
      <div class="cat-item cat-stay" onclick="goTo('stay')"><div class="cat-icon"></div><span class="cat-label">Stay</span></div>
      <div class="cat-item cat-local" onclick="goTo('market')"><div class="cat-icon"></div><span class="cat-label">Local Market</span></div>
      <div class="cat-item cat-visit" onclick="goTo('mussoorie-visit')"><div class="cat-icon"></div><span class="cat-label">Must Visit</span></div>
    </div>
  </div>

  <div class="section" style="padding-top:18px;">
    <div class="section-header"><span class="section-title">Explore by Mood</span></div>
    <div class="mood-scroll">
      <div class="mood-chip active" onclick="setMood(this,'all')"> All</div>
      <div class="mood-chip" onclick="setMood(this,'adventure')"> Adventure</div>
      <div class="mood-chip" onclick="setMood(this,'relaxing')"> Relaxing</div>
      <div class="mood-chip" onclick="setMood(this,'budget')"> Budget</div>
      <div class="mood-chip" onclick="setMood(this,'family')"> Family</div>
      <div class="mood-chip" onclick="setMood(this,'religious')"> Religious</div>
      <div class="mood-chip" onclick="setMood(this,'photography')"> Photography</div>
    </div>
  </div>

  <div class="section" id="mussoorie-highlights" style="padding-top:18px;">
    <div class="section-header">
      <span class="section-title"> Trending Today</span>
    </div>
    <div class="cards-scroll">
      <div class="place-card" data-moods="adventure family photography budget" onclick="goTo('selfie')">
        <div class="card-img bg-teal"><span class="card-badge">Top Rated</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div>
        <div class="card-body"><div class="card-name">Kempty Falls</div><div class="card-meta"><span class="card-rating"> 4.4</span><span class="card-dist"> 15 km</span></div><span class="card-tag">Waterfall</span></div>
      </div>
      <div class="place-card" data-moods="adventure relaxing family photography" onclick="goTo('selfie')">
        <div class="card-img bg-purple"><span class="card-badge">Selfie Spot</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div>
        <div class="card-body"><div class="card-name">Gun Hill</div><div class="card-meta"><span class="card-rating"> 4.6</span><span class="card-dist"> 1.5 km</span></div><span class="card-tag">View Point</span></div>
      </div>
      <div class="place-card" data-moods="relaxing budget family religious" onclick="goTo('temples')">
        <div class="card-img bg-orange"><span class="card-badge">Must Visit</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div>
        <div class="card-body"><div class="card-name">Jwala Devi</div><div class="card-meta"><span class="card-rating"> 4.6</span><span class="card-dist"> 7 km</span></div><span class="card-tag">Temple</span></div>
      </div>
      <div class="place-card" data-moods="adventure relaxing photography" onclick="goTo('selfie')">
        <div class="card-img bg-green"><span class="card-badge">Hidden Gem</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div>
        <div class="card-body"><div class="card-name">Lal Tibba</div><div class="card-meta"><span class="card-rating"> 4.9</span><span class="card-dist"> 5 km</span></div><span class="card-tag">View Point</span></div>
      </div>
    </div>
  </div>

  <div class="section" style="padding-top:18px;">
    <div class="gem-card" data-moods="relaxing budget"><div class="gem-emoji"></div><div class="gem-info"><div class="gem-name">Café by the Clouds</div><div class="gem-desc">Tiny café with valley view, local chai & Maggi.</div><div class="gem-meta"><span class="gem-rating"> 4.8</span><span class="gem-verified"> Verified Local</span></div></div><span class="gem-arrow">Open</span></div>
    <div class="gem-card" data-moods="adventure photography" onclick="goTo('selfie')"><div class="gem-emoji"></div><div class="gem-info"><div class="gem-name">Lal Tibba Sunrise Trail</div><div class="gem-desc">Secret morning trail for Himalayan sunrise views.</div><div class="gem-meta"><span class="gem-rating"> 4.9</span><span class="gem-verified"> Verified Local</span></div></div><span class="gem-arrow">Open</span></div>
    <div class="gem-card" data-moods="budget family"><div class="gem-emoji" style="background:#e8f5e9"></div><div class="gem-info"><div class="gem-name">Sharma Ji ka Dhaba</div><div class="gem-desc">30-year-old family dhaba. Best rajma-chawal in Mussoorie.</div><div class="gem-meta"><span class="gem-rating"> 4.7</span><span class="gem-verified"> Verified Local</span></div></div><span class="gem-arrow">Open</span></div>
  </div>

  <div class="ask-local-banner" onclick="goTo('community')">
    <div class="banner-icon"></div>
    <div><div class="banner-title">Ask a Local</div><div class="banner-sub">Get real answers from people who live in Mussoorie</div></div>
    <button class="banner-arrow">Open</button>
  </div>

  <div class="nav-spacer"></div>
</div>
`,
    'screen-temples': String.raw`
<div class="screen" id="screen-temples">
  <div class="list-header temple-header">
    <div class="back-row">
      <button class="back-btn" onclick="goTo('home')">Back</button>
      <span class="breadcrumb">Mussoorie / Temples</span>
    </div>
    <div class="list-header-title"> Temples</div>
    <div class="list-header-sub">Sacred places in & around Mussoorie</div>
    <div class="list-header-emoji"></div>
  </div>

  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search temples..." oninput="filterTemples(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip temple-chip-active" onclick="setTempleFilter(this,'all')">All (7)</div>
      <div class="filter-chip" onclick="setTempleFilter(this,'hindu')">Hindu</div>
      <div class="filter-chip" onclick="setTempleFilter(this,'buddhist')">Buddhist</div>
      <div class="filter-chip" onclick="setTempleFilter(this,'top')">Top Rated</div>
      <div class="filter-chip" onclick="setTempleFilter(this,'nearby')">Nearby</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="temple-count" style="color:#7b2d8b;font-weight:700">7</span> temples</div>

  <div class="cards-list" id="temple-cards">
    <div class="temple-card top-pick" data-type="hindu" data-rating="4.8" data-dist="24">
      <div class="top-pick-banner"> HIGHEST RATED IN REGION</div>
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info"><div class="card-name2">Maa Surkanda Devi</div><span class="card-type hindu">Hindu Temple</span><div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(13,700 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Dhanaulti, Saklana Range · ~24 km</div></div></div>
      <div class="card-desc2">Shakti Peetha perched on a high peak — one of the most revered temples in Uttarakhand. Reachable via a ~2 km uphill trek or a 5-minute ropeway from Kaddukhal. Stunning Himalayan views from the top.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="temple-card" data-type="hindu" data-rating="4.7" data-dist="5">
      <div class="card-top"><div class="card-emoji-box bg-gold"></div><div class="card-info"><div class="card-name2">Bhadraj Temple</div><span class="card-type hindu">Hindu Temple</span><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(3,000 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Mussoorie Range · ~5 km</div></div></div>
      <div class="card-desc2">Ridge-top temple dedicated to Lord Balarama offering sweeping valley and mountain views. One of the oldest temples in the Mussoorie region. Best visited at sunrise.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="temple-card" data-type="hindu" data-rating="4.7" data-dist="8">
      <div class="card-top"><div class="card-emoji-box bg-purple"></div><div class="card-info"><div class="card-name2">Prakasheshwar Mahadev Mandir</div><span class="card-type hindu">Hindu Temple</span><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(9,400 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Khala Gaon · ~8 km</div></div></div>
      <div class="card-desc2">Ancient Shiva temple in Khala Gaon. Highly popular among locals and devotees during Mahashivratri and Sawan. Known for its peaceful surroundings and spiritual atmosphere.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="temple-card" data-type="hindu" data-rating="4.8" data-dist="6">
      <div class="card-top"><div class="card-emoji-box bg-crimson"></div><div class="card-info"><div class="card-name2">Santura Devi Temple</div><span class="card-type hindu">Hindu Temple</span><div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(214 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Ghatudhar, Nautha · ~6 km</div></div></div>
      <div class="card-desc2">Peaceful hilltop shrine with beautiful valley views, reached by a short walk from the road. Lesser-known but highly rated. Perfect for a quiet, spiritual morning.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="temple-card" data-type="hindu" data-rating="4.6" data-dist="7">
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info"><div class="card-name2">Jwala Devi Temple</div><span class="card-type hindu">Hindu Temple</span><div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(108 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Kandi Jethuki · ~7 km</div></div></div>
      <div class="card-desc2">Temple dedicated to Goddess Durga, set atop Benog Tibba at ~2,100 m. Reached via a short forest trek through dense oak and rhododendron trees. Serene and less crowded.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="temple-card" data-type="hindu" data-rating="4.5" data-dist="3">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info"><div class="card-name2">Nag Devta Temple</div><span class="card-type hindu">Hindu Temple</span><div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(417 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Cart Mackenzie Road · ~3 km</div></div></div>
      <div class="card-desc2">Quiet temple dedicated to the serpent deity and Lord Shiva. A short drive from Mall Road. Surrounded by tall deodar trees — calm and rarely crowded even on weekends.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="temple-card" data-type="buddhist" data-rating="4.8" data-dist="4">
      <div class="card-top"><div class="card-emoji-box bg-blue"></div><div class="card-info"><div class="card-name2">Shedup Choepelling Temple</div><span class="card-type buddhist">Buddhist Temple</span><div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(12 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Charleville, Mussoorie Range · ~4 km</div></div></div>
      <div class="card-desc2">Tibetan Buddhist monastery established after 1959, near the Dalai Hills and its hilltop Buddha statue. Prayer flags, monks, and mountain views — a unique cultural experience.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-selfie': String.raw`
<div class="screen" id="screen-selfie">
  <div class="list-header selfie-header">
    <div class="back-row">
      <button class="back-btn" onclick="goTo('home')">Back</button>
      <span class="breadcrumb">Mussoorie / Selfie Points</span>
    </div>
    <div class="list-header-title"> Selfie Points</div>
    <div class="list-header-sub">Best photo spots in Mussoorie</div>
    <div class="list-header-emoji"></div>
  </div>

  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search selfie spots..." oninput="filterSelfie(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip selfie-chip-active" onclick="setSelfieFilter(this,'all')">All (10)</div>
      <div class="filter-chip" onclick="setSelfieFilter(this,'view')">Valley View</div>
      <div class="filter-chip" onclick="setSelfieFilter(this,'sunset')">Sunset</div>
      <div class="filter-chip" onclick="setSelfieFilter(this,'hidden')">Hidden Gem</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="selfie-count" style="color:#d63384;font-weight:700">10</span> selfie spots</div>

  <!-- Featured -->
  <div class="featured-card" data-tags="view sunset" data-name="lal tibba">
    <div class="feat-top"><div class="feat-emoji"></div><div class="feat-info"><div class="feat-badge"> #1 SELFIE SPOT IN MUSSOORIE</div><div class="feat-name">Lal Tibba</div><div><span class="feat-rating"> 4.9</span><span class="feat-reviews"> · (8,200+ visitors)</span></div><div class="feat-loc"> Landour, ~5 km from Mall Road</div></div></div>
    <div class="feat-desc">The highest peak in Mussoorie at 2,275 m — offering a breathtaking 360 panoramic view of the Himalayas. The vintage telescope here lets you see peaks up to 300 km away. Sunrise shots are absolutely stunning.</div>
    <div class="feat-tags"><span class="feat-tag"> Himalayan View</span><span class="feat-tag"> Best at Sunrise</span><span class="feat-tag"> Telescope</span></div>
    <div class="feat-actions"><button class="feat-btn btn-pink"> Directions</button><button class="feat-btn btn-ghost" onclick="toggleSaveBtn(this)"> Save</button><button class="feat-btn btn-ghost">Share</button></div>
  </div>

  <div class="cards-list" id="selfie-cards" style="padding-top:14px">

    <div class="selfie-card" data-tags="view ropeway" data-name="gun hill">
      <div class="sc-top"><div class="sc-emoji bg-sky"></div><div class="sc-info"><div class="sc-name">Gun Hill</div><div class="sc-tags"><span class="sc-tag tag-view">Valley View</span><span class="sc-tag tag-ropeway">Ropeway</span><span class="sc-tag tag-popular">Most Popular</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.6</span><span class="sc-reviews">(12,500+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Near Mall Road · ~1.5 km</div></div></div>
      <div class="sc-desc">Second highest peak in Mussoorie. Accessible by ropeway or a short uphill walk. Stunning Doon Valley and Himalayan views. The ropeway ride itself is a great photo opportunity.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Go in the morning for clear Himalayan views — clouds gather by afternoon.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="waterfall popular" data-name="kempty falls">
      <div class="sc-top"><div class="sc-emoji bg-blue"></div><div class="sc-info"><div class="sc-name">Kempty Falls</div><div class="sc-tags"><span class="sc-tag tag-popular">Most Visited</span><span class="sc-tag tag-family">Family Friendly</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.4</span><span class="sc-reviews">(22,000+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Yamuna Road · ~15 km</div></div></div>
      <div class="sc-desc">Mussoorie's most iconic 40 ft waterfall with a natural pool at the base. Great for photos by the water. Can get crowded in peak season.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Visit before 9 AM to avoid crowds and get clean shots.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="hidden vintage sunset" data-name="landour char dukan">
      <div class="sc-top"><div class="sc-emoji bg-gold"></div><div class="sc-info"><div class="sc-name">Landour & Char Dukan</div><div class="sc-tags"><span class="sc-tag tag-hidden">Hidden Gem</span><span class="sc-tag tag-sunset">Vintage Vibe</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.8</span><span class="sc-reviews">(5,600+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Landour Cantonment · ~4 km</div></div></div>
      <div class="sc-desc">Quieter, older part of Mussoorie with colonial-era buildings and cobblestone lanes. Home of author Ruskin Bond. Perfect for Instagram-worthy street photos.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> The old stone steps and misty morning lanes make for dreamy, one-of-a-kind shots.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="view hidden sunset" data-name="george everest house park estate">
      <div class="sc-top"><div class="sc-emoji bg-teal"></div><div class="sc-info"><div class="sc-name">George Everest House</div><div class="sc-tags"><span class="sc-tag tag-view">360 View</span><span class="sc-tag tag-hidden">Underrated</span><span class="sc-tag tag-sunset">Sunset Spot</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.7</span><span class="sc-reviews">(4,100+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Park Estate, Hathipaon · ~6 km</div></div></div>
      <div class="sc-desc">Historic estate of Sir George Everest. Dramatic views of both Doon Valley and Aglar River valley simultaneously. Very Instagrammable with old stone architecture.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Ruins + valley backdrop = perfect golden hour photo.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="hidden sunset" data-name="clouds end">
      <div class="sc-top"><div class="sc-emoji bg-purple"></div><div class="sc-info"><div class="sc-name">Cloud's End</div><div class="sc-tags"><span class="sc-tag tag-hidden">Hidden Gem</span><span class="sc-tag tag-sunset">Misty Views</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.6</span><span class="sc-reviews">(3,800+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Western end of Mussoorie · ~8 km</div></div></div>
      <div class="sc-desc">Where Mussoorie ends and dense oak forest begins. Known for misty, cloud-wrapped photos that look straight out of a movie.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Monsoon and early morning visits give that magical misty cloud effect.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="popular" data-name="mall road">
      <div class="sc-top"><div class="sc-emoji bg-pink"></div><div class="sc-info"><div class="sc-name">Mall Road</div><div class="sc-tags"><span class="sc-tag tag-popular">Most Visited</span><span class="sc-tag tag-family">Family Friendly</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.5</span><span class="sc-reviews">(30,000+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Main Mall Road · 0 km</div></div></div>
      <div class="sc-desc">The heart of Mussoorie — a bustling promenade with colonial buildings. Great for vibrant street photography and group photos.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Evening lights after 6 PM create a beautiful warm glow — best time for photos.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="view hidden" data-name="dalai hills">
      <div class="sc-top"><div class="sc-emoji bg-blue"></div><div class="sc-info"><div class="sc-name">Dalai Hills</div><div class="sc-tags"><span class="sc-tag tag-hidden">Underrated</span><span class="sc-tag tag-view">Valley View</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.7</span><span class="sc-reviews">(2,900+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Charleville · ~4 km</div></div></div>
      <div class="sc-desc">Large hilltop Buddha statue surrounded by prayer flags. The Buddha statue with mountain backdrop is a stunning photo opportunity.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Shoot the Buddha from below looking upward — sky and mountains in background look epic.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="hidden waterfall trek" data-name="bhatta falls">
      <div class="sc-top"><div class="sc-emoji bg-teal"></div><div class="sc-info"><div class="sc-name">Bhatta Falls</div><div class="sc-tags"><span class="sc-tag tag-hidden">Hidden Gem</span><span class="sc-tag tag-trek">Short Trek</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.5</span><span class="sc-reviews">(1,800+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Bhatta Village · ~7 km</div></div></div>
      <div class="sc-desc">Quieter alternative to Kempty Falls. Requires a short forest walk. Often have it to yourself — perfect for peaceful waterfall photos.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Use Live Photo on iPhone for that silky waterfall blur effect.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="selfie-card" data-tags="family popular paid" data-name="company garden">
      <div class="sc-top"><div class="sc-emoji bg-green"></div><div class="sc-info"><div class="sc-name">Company Garden</div><div class="sc-tags"><span class="sc-tag tag-family">Family Friendly</span><span class="sc-tag tag-popular">Popular</span><span class="sc-tag tag-paid">Entry Fee</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.3</span><span class="sc-reviews">(18,000+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Camel's Back Road · ~2 km</div></div></div>
      <div class="sc-desc">Botanical garden with colourful seasonal flowers, fountains, and manicured lawns. Very popular for family photos with a small lake and toy train.</div>
      <div class="sc-tip"><strong>Pro Tip:</strong> Visit April–June when flowers are in full bloom for vibrant, lively photos.</div>
      <div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-hidden': String.raw`
<div class="screen" id="screen-hidden">
  <div class="list-header" style="background:linear-gradient(135deg,#b7791f,#d97706,#f59e0b)">
    <div class="back-row"><button class="back-btn" onclick="goTo('home')">Back</button><span class="breadcrumb">Mussoorie / Hidden Gems</span></div>
    <div class="list-header-title"> Hidden Gems</div>
    <div class="list-header-sub">Secret spots only locals know about</div>
    <div class="list-header-emoji"></div>
  </div>
  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search hidden gems..." oninput="filterHidden(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip" id="hf-all"   style="background:#b7791f;color:#fff;border-color:#b7791f" onclick="setHiddenFilter(this,'all')">All (8)</div>
      <div class="filter-chip" onclick="setHiddenFilter(this,'waterfall')">Waterfall</div>
      <div class="filter-chip" onclick="setHiddenFilter(this,'nature')">Nature</div>
      <div class="filter-chip" onclick="setHiddenFilter(this,'village')">Village</div>
      <div class="filter-chip" onclick="setHiddenFilter(this,'culture')">Culture</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="hidden-count" style="color:#b7791f;font-weight:700">8</span> hidden gems</div>
  <div class="cards-list" id="hidden-cards">

    <!-- Jharipani Falls -->
    <div class="temple-card" data-htag="waterfall">
      <div class="card-top"><div class="card-emoji-box bg-blue"></div><div class="card-info">
        <div class="card-name2">Jharipani Falls</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">Waterfall · Hidden</div>
        <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(1,200 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> ~9 km from Mall Road</div>
      </div></div>
      <div class="card-desc2">A picturesque waterfall 9 km south of Mussoorie, tucked away from the tourist circuit. Requires a 1.5 km forest walk from the road — downhill going in, uphill on the way back. Completely uncrowded and serene.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Carry water and snacks. The uphill return walk takes about 30 minutes.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Mossy Falls -->
    <div class="temple-card" data-htag="waterfall">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info">
        <div class="card-name2">Mossy Falls</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Waterfall · Peaceful</div>
        <div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(800 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> ~7 km from Mussoorie</div>
      </div></div>
      <div class="card-desc2">One of Mussoorie's best kept secrets. A beautiful quiet waterfall hidden deep in the forest, perfect for those looking to escape the crowds entirely. Almost no tourists ever come here — it's a pure nature experience.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Ask locals in Barlowganj for the trail — it isn't signposted. Best visited in monsoon for maximum water flow.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Jabarkhet Nature Reserve -->
    <div class="temple-card" data-htag="nature">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info">
        <div class="card-name2">Jabarkhet Nature Reserve</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Eco-Tourism · Wildlife</div>
        <div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(650 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> On Mussoorie-Dehradun Road · ~5 km</div>
      </div></div>
      <div class="card-desc2">A privately managed eco-reserve with 100+ bird species and dense oak-rhododendron forest. One of the most biodiverse patches near Mussoorie. Guided nature walks available. Perfect for birdwatchers and nature photographers.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Entry fee applies (₹100–150). Early morning visits give the best birdwatching — carry binoculars.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Sainji Corn Village -->
    <div class="temple-card" data-htag="village">
      <div class="card-top"><div class="card-emoji-box bg-gold"></div><div class="card-info">
        <div class="card-name2">Sainji Corn Village</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">Village · Offbeat</div>
        <div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(400 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> ~15 km from Mussoorie via Dhanaulti Road</div>
      </div></div>
      <div class="card-desc2">An extraordinary village where thousands of golden corncobs hang from every home during harvest season (Oct–Nov), creating a magical visual spectacle. Almost completely unknown to tourists. One of the most unique photography spots in Uttarakhand.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Visit October–November for the full corn-hanging display. Buy fresh corn directly from villagers.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Benog Wildlife Sanctuary -->
    <div class="temple-card" data-htag="nature">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info">
        <div class="card-name2">Benog Wildlife Sanctuary</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Wildlife · Nature</div>
        <div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(2,100 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Benog Hill · ~11 km</div>
      </div></div>
      <div class="card-desc2">Home to Himalayan black bears, barking deer, leopards, and over 150 bird species. The sanctuary surrounds Jwala Devi Temple and offers forest trails through ancient oak and deodar trees. Far quieter than Kempty Falls on any given day.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Dawn and dusk are best for wildlife sightings. Don't carry food — it attracts animals.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Happy Valley -->
    <div class="temple-card" data-htag="culture">
      <div class="card-top"><div class="card-emoji-box bg-blue"></div><div class="card-info">
        <div class="card-name2">Happy Valley</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">Culture · Tibetan</div>
        <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(1,800 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Near Shedup Choepelling Temple · ~4 km</div>
      </div></div>
      <div class="card-desc2">Home to 5,000+ Tibetan refugees who settled here after 1959. A vibrant Tibetan community with authentic food, handicrafts, and cultural practices. The monastery, prayer flags, and butter tea stalls make it feel like a window into another world.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Try butter tea and thukpa at the small stalls here — most authentic Tibetan food in Mussoorie.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Pari Tibba -->
    <div class="temple-card" data-htag="nature">
      <div class="card-top"><div class="card-emoji-box bg-purple"></div><div class="card-info">
        <div class="card-name2">Pari Tibba (Fairy Hill)</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#f3e5f5;color:#7b1fa2">Viewpoint · Legend</div>
        <div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(900 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> ~5 km from Landour</div>
      </div></div>
      <div class="card-desc2">Known as Fairy Hill in English, Pari Tibba is shrouded in local legend about fairies. This lesser-known ridge offers panoramic Himalayan views rivalling Lal Tibba but with far fewer crowds. The sunset here is exceptionally beautiful.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Best reached on foot from Landour. Take a local guide for the first visit as the trail isn't clearly marked.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Sisters Bazaar -->
    <div class="temple-card" data-htag="culture village">
      <div class="card-top"><div class="card-emoji-box bg-pink"></div><div class="card-info">
        <div class="card-name2">Sisters Bazaar, Landour</div>
        <div style="display:inline-block;margin-top:4px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Colonial · Artisan</div>
        <div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(1,100 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Landour Cantonment · ~5 km</div>
      </div></div>
      <div class="card-desc2">A tiny, charming colonial-era bazaar in Landour famous for handmade artisanal chocolates, local mountain cheeses, homemade jams, and honey. The quaint shops here feel like stepping back into 1920s hill station life. Near Ruskin Bond's home.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Buy the walnut jam and apricot jam — made by local families, not mass produced. Genuine hill station flavours.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b7791f;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-treks': String.raw`
<div class="screen" id="screen-treks">
  <div class="list-header" style="background:linear-gradient(135deg,#1b4332,#2d6a4f,#52b788)">
    <div class="back-row"><button class="back-btn" onclick="goTo('home')">Back</button><span class="breadcrumb">Mussoorie / Treks</span></div>
    <div class="list-header-title"> Treks</div>
    <div class="list-header-sub">Trails for every level in & around Mussoorie</div>
    <div class="list-header-emoji"></div>
  </div>
  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search treks..." oninput="filterTreks(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip" id="tf-all" style="background:#1b4332;color:#fff;border-color:#1b4332" onclick="setTrekFilter(this,'all')">All (8)</div>
      <div class="filter-chip" onclick="setTrekFilter(this,'easy')"> Easy</div>
      <div class="filter-chip" onclick="setTrekFilter(this,'moderate')"> Moderate</div>
      <div class="filter-chip" onclick="setTrekFilter(this,'hard')"> Hard</div>
      <div class="filter-chip" onclick="setTrekFilter(this,'day')">Day Trek</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="trek-count" style="color:#1b4332;font-weight:700">8</span> treks</div>
  <div class="cards-list" id="trek-cards">

    <!-- Nag Tibba -->
    <div class="temple-card top-pick" data-diff="hard" data-duration="multi">
      <div class="top-pick-banner" style="background:#1b4332"> MOST POPULAR TREK NEAR MUSSOORIE</div>
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info">
        <div class="card-name2">Nag Tibba Trek</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#ffebee;color:#c62828"> Challenging</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">3–4 Days</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">3,022 m</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(5,400 trekkers)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Pantwari Village Base Camp · ~55 km</div>
      </div></div>
      <div class="card-desc2">The "Abode of the Serpent God" — the highest and most rewarding trek near Mussoorie. Stands at 3,022 m with a stunning 360 Himalayan panorama including Bandarpunch, Swargarohini, and Gangotri peaks. Requires camping and a local guide.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Best Season:</strong> October–November & March–April. Avoid monsoon. Hire a local guide from Pantwari village.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Lal Tibba Trek -->
    <div class="temple-card" data-diff="easy" data-duration="day">
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info">
        <div class="card-name2">Lal Tibba Trek</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32"> Easy</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">3–4 Hours</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">5–6 km</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(8,200 trekkers)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Starting from Landour · ~5 km</div>
      </div></div>
      <div class="card-desc2">Trek to the highest peak in Mussoorie at 2,275 m. The trail winds through Landour's quiet lanes and dense forest. At the top, a vintage telescope lets you spot Kedarnath and Badrinath on clear days. No guide needed.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Best Season:</strong> Year-round. Start early morning for clear Himalayan views before clouds gather.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Camel's Back Road -->
    <div class="temple-card" data-diff="easy" data-duration="day">
      <div class="card-top"><div class="card-emoji-box bg-sky"></div><div class="card-info">
        <div class="card-name2">Camel's Back Road Walk</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32"> Easy</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">45–60 Min</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">3 km</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(12,000 walkers)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Library Area to Camel's Back Rock · 0 km</div>
      </div></div>
      <div class="card-desc2">A flat, paved walking track along the Mussoorie ridge — perfect for families, senior visitors, and beginners. The road is named after a rock formation shaped like a camel's hump. Sunrise and sunset walks here are absolutely beautiful.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Best Time:</strong> Sunrise or sunset for the best Himalayan views and golden light.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- George Everest Heritage Trail -->
    <div class="temple-card" data-diff="easy" data-duration="day">
      <div class="card-top"><div class="card-emoji-box bg-teal"></div><div class="card-info">
        <div class="card-name2">George Everest Heritage Trail</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32"> Easy</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">45–90 Min</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">1–2 km</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(4,100 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Park Estate, Hathipaon · ~6 km</div>
      </div></div>
      <div class="card-desc2">Walk to the historic estate of Sir George Everest, the surveyor general after whom Mt. Everest is named. The trail offers simultaneous views of Doon Valley and the Aglar River valley. Perfect mix of history and nature.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Best Time:</strong> Golden hour (5–6 PM) for the most dramatic valley views.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Benog Hill Trek -->
    <div class="temple-card" data-diff="moderate" data-duration="day">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info">
        <div class="card-name2">Benog Hill Trek</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff9c4;color:#f9a825"> Moderate</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">4–5 Hours</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">2,100 m</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(3,200 trekkers)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Benog Wildlife Sanctuary · ~11 km</div>
      </div></div>
      <div class="card-desc2">Trek through the Benog Wildlife Sanctuary to reach Jwala Devi Temple at 2,100 m. Dense forest, wildlife sightings, and panoramic views make this one of the most rewarding day treks near Mussoorie. Good for first-time trekkers wanting a challenge.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Best Season:</strong> March–June & Sept–Nov. Carry warm layers — temperature drops sharply at the top.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Cloud's End Trek -->
    <div class="temple-card" data-diff="moderate" data-duration="day">
      <div class="card-top"><div class="card-emoji-box bg-purple"></div><div class="card-info">
        <div class="card-name2">Cloud's End Forest Trek</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff9c4;color:#f9a825"> Moderate</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">2–3 Hours</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">4–5 km</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(2,800 trekkers)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Western end of Mussoorie · ~8 km</div>
      </div></div>
      <div class="card-desc2">Trek through dense oak and cedar forest at the western edge of Mussoorie. Stunning valley views, misty trails, and abundant birdlife make this a favourite. The forest feels completely untouched — a stark contrast to the busy Mall Road.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Best Time:</strong> Monsoon for misty forest magic or October for crisp clear skies.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Jabarkhet Reserve Trail -->
    <div class="temple-card" data-diff="moderate" data-duration="day">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info">
        <div class="card-name2">Jabarkhet Reserve Forest Trail</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff9c4;color:#f9a825"> Moderate</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">2–4 Hours</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Guided Only</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(650 trekkers)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Mussoorie-Dehradun Road · ~5 km</div>
      </div></div>
      <div class="card-desc2">A managed eco-trail through one of the most biodiverse forest patches near Mussoorie. Guided nature walks available through the reserve with an expert naturalist. 100+ bird species and rare Himalayan flora make this a must for nature lovers.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Note:</strong> Entry fee applies. Advance booking recommended for guided walks on weekends.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Bhadraj Temple Trek -->
    <div class="temple-card" data-diff="moderate" data-duration="day">
      <div class="card-top"><div class="card-emoji-box bg-gold"></div><div class="card-info">
        <div class="card-name2">Bhadraj Temple Trek</div>
        <div style="display:flex;gap:5px;margin-top:4px;flex-wrap:wrap">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff9c4;color:#f9a825"> Moderate</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">3–4 Hours</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">6–7 km</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(3,000 trekkers)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Mussoorie Range · ~5 km</div>
      </div></div>
      <div class="card-desc2">Trek to the ridge-top temple dedicated to Lord Balarama. The trail offers panoramic views of the Yamuna Valley, Doon Valley, and distant Himalayan peaks. One of the best combined spiritual-and-nature trek experiences near Mussoorie.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Best Season:</strong> March–May & Sept–Nov. After rain, the trail gets slippery — carry proper shoes.</div>
      <div class="card-actions"><button class="action-btn" style="background:#1b4332;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Route Map</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-market': String.raw`
<div class="screen" id="screen-market">
  <div class="list-header" style="background:linear-gradient(135deg,#6b21a8,#7c3aed,#a855f7)">
    <div class="back-row"><button class="back-btn" onclick="goTo('home')">Back</button><span class="breadcrumb">Mussoorie / Local Market</span></div>
    <div class="list-header-title"> Local Market</div>
    <div class="list-header-sub">Best markets & what to buy in Mussoorie</div>
    <div class="list-header-emoji"></div>
  </div>

  <!-- What to Buy Banner -->
  <div style="background:linear-gradient(135deg,#6b21a8,#7c3aed);margin:0 0 0 0;padding:14px 20px 40px;position:relative">
    <div style="color:rgba(255,255,255,0.9);font-size:12px;font-weight:700;margin-bottom:10px;position:relative;z-index:2"> TOP THINGS TO BUY</div>
    <div style="display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;position:relative;z-index:2;padding-bottom:4px">
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:12px;padding:8px 12px;text-align:center">
        <div style="font-size:22px"></div><div style="color:#fff;font-size:10px;font-weight:600;margin-top:4px">Pashmina<br>Shawls</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:12px;padding:8px 12px;text-align:center">
        <div style="font-size:22px"></div><div style="color:#fff;font-size:10px;font-weight:600;margin-top:4px">Local<br>Jams</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:12px;padding:8px 12px;text-align:center">
        <div style="font-size:22px"></div><div style="color:#fff;font-size:10px;font-weight:600;margin-top:4px">Wooden<br>Crafts</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:12px;padding:8px 12px;text-align:center">
        <div style="font-size:22px"></div><div style="color:#fff;font-size:10px;font-weight:600;margin-top:4px">Artisan<br>Chocolates</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:12px;padding:8px 12px;text-align:center">
        <div style="font-size:22px"></div><div style="color:#fff;font-size:10px;font-weight:600;margin-top:4px">Tibetan<br>Crafts</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:12px;padding:8px 12px;text-align:center">
        <div style="font-size:22px"></div><div style="color:#fff;font-size:10px;font-weight:600;margin-top:4px">Mountain<br>Honey</div>
      </div>
    </div>
  </div>

  <div class="sticky-bar" style="margin-top:-20px">
    <div class="search-row"><span></span><input type="text" placeholder="Search markets..." oninput="filterMarket(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip" id="mf-all" style="background:#6b21a8;color:#fff;border-color:#6b21a8" onclick="setMarketFilter(this,'all')">All (7)</div>
      <div class="filter-chip" onclick="setMarketFilter(this,'bargain')">Bargain</div>
      <div class="filter-chip" onclick="setMarketFilter(this,'tibetan')">Tibetan</div>
      <div class="filter-chip" onclick="setMarketFilter(this,'artisan')">Artisan</div>
      <div class="filter-chip" onclick="setMarketFilter(this,'food')">Food & Local</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="market-count" style="color:#6b21a8;font-weight:700">7</span> markets</div>
  <div class="cards-list" id="market-cards">

    <!-- Tibetan Market -->
    <div class="temple-card top-pick" data-mtag="tibetan bargain">
      <div class="top-pick-banner" style="background:#6b21a8"> BEST FOR UNIQUE SOUVENIRS</div>
      <div class="card-top"><div class="card-emoji-box bg-blue"></div><div class="card-info">
        <div class="card-name2">Tibetan Market</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">Tibetan Crafts</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Bargain Here</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(9,800 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Near Mall Road · 0.5 km</div>
      </div></div>
      <div class="card-desc2">The go-to market for hand-woven carpets, Tibetan jewelry, prayer flags, prayer wheels, and singing bowls. Also has trendy clothing, fashionable bags, and footwear at very affordable prices. Bargaining is not just allowed — it's expected.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> What to Buy:</strong> Singing bowls (₹300–1,500), prayer flags (₹100–300), Tibetan jewelry, hand-woven shawls, and thangka paintings.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6b21a8;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Kulri Bazaar -->
    <div class="temple-card" data-mtag="bargain">
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info">
        <div class="card-name2">Kulri Bazaar</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff3e0;color:#e65100">Handicrafts</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Great Bargains</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(15,200 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Kulri, Mall Road East · 1 km</div>
      </div></div>
      <div class="card-desc2">A popular bazaar famous for fashionable apparel, local handicrafts, woolen shawls, and unique artifacts. Very popular with bargain shoppers. The evening crowd here is lively and great for street food too.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> What to Buy:</strong> Woolen caps and socks (₹50–150), local handicrafts, small trinkets, books, and Garhwali jewellery.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6b21a8;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Mall Road Shops -->
    <div class="temple-card" data-mtag="bargain">
      <div class="card-top"><div class="card-emoji-box bg-pink"></div><div class="card-info">
        <div class="card-name2">Mall Road Shops</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Main Hub</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Everything Here</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.4</span><span class="review-count">(35,000+ visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Main Mall Road · 0 km</div>
      </div></div>
      <div class="card-desc2">The main shopping strip in Mussoorie. Dozens of shops selling woolen clothes, shawls, wooden artifacts, souvenirs, and local food products. Everything is available here but prices are slightly higher — bargaining is common practice.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> What to Buy:</strong> Woolen shawls, wooden walking sticks, plum cake, local bakery rusks, and handmade candles.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6b21a8;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Library Bazaar -->
    <div class="temple-card" data-mtag="bargain food">
      <div class="card-top"><div class="card-emoji-box bg-teal"></div><div class="card-info">
        <div class="card-name2">Library Bazaar (Gandhi Chowk)</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e0f7fa;color:#006064">Street Shopping</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Street Food</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.4</span><span class="review-count">(11,000 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Gandhi Chowk, Mall Road West · 0.5 km</div>
      </div></div>
      <div class="card-desc2">Near the bustling west end of Mall Road, this bazaar has a wide range of local products on street-side stalls. Also great for street food — try bhutta (roasted corn), hot maggi, and local chai. Very lively in the evenings.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> What to Buy:</strong> Local snacks, spices, small souvenirs, and handmade toys. Very affordable compared to Mall Road shops.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6b21a8;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Landour Bazaar -->
    <div class="temple-card" data-mtag="artisan food">
      <div class="card-top"><div class="card-emoji-box bg-gold"></div><div class="card-info">
        <div class="card-name2">Landour Bazaar</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">Artisan</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Peaceful</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(4,200 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Landour Cantonment · ~4 km</div>
      </div></div>
      <div class="card-desc2">A quieter, colonial-era market perfect for peaceful shopping. Specialises in local produce, handmade jams, marmalades, bakery items, and handicrafts. The old-world atmosphere is as much a draw as the products themselves.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> What to Buy:</strong> Homemade apricot & walnut jam (₹150–250), fresh bread from the colonial-era bakery, and hand-woven wool products.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6b21a8;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Sisters Bazaar -->
    <div class="temple-card" data-mtag="artisan food">
      <div class="card-top"><div class="card-emoji-box bg-pink"></div><div class="card-info">
        <div class="card-name2">Sisters Bazaar, Landour</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Artisan Goods</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">Hidden Gem</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(1,800 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Near Ruskin Bond's Home · ~5 km</div>
      </div></div>
      <div class="card-desc2">A tiny, cozy spot offering handmade artisanal chocolates, local mountain cheeses, homemade honey, and fresh jams. The most unique shopping experience in Mussoorie — feels nothing like a tourist market. A must-visit for food lovers.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> What to Buy:</strong> Handmade chocolates (₹200–500), mountain cheese, wild honey (₹300–600), and walnut-based products.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6b21a8;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!-- Himalayan Weavers -->
    <div class="temple-card" data-mtag="artisan tibetan">
      <div class="card-top"><div class="card-emoji-box" style="background:linear-gradient(135deg,#f3e5f5,#e1bee7);width:90px;min-height:110px;display:flex;align-items:center;justify-content:center;font-size:40px;flex-shrink:0"></div><div class="card-info">
        <div class="card-name2">Himalayan Weavers</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#f3e5f5;color:#7b1fa2">Pashmina</span>
          <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">Premium Quality</span>
        </div>
        <div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(2,600 visitors)</span><span class="verified-badge"> Verified</span></div>
        <div class="card-location"> Mussoorie-Dhanaulti Road · ~6 km</div>
      </div></div>
      <div class="card-desc2">A specialty store for authentic woven products — pure Pashmina shawls, hand-woven scarves, stoles, and sweaters. Directly sourced from local weavers with no middlemen. The quality is notably higher than Mall Road offerings.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> What to Buy:</strong> Pure Pashmina shawls (₹1,500–8,000), hand-woven scarves (₹500–1,500), and woolen stoles.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6b21a8;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-food': String.raw`
<div class="screen" id="screen-food">
  <div class="list-header" style="background:linear-gradient(135deg,#b91c1c,#dc2626,#f97316)">
    <div class="back-row"><button class="back-btn" onclick="goTo('home')">Back</button><span class="breadcrumb">Mussoorie / Food</span></div>
    <div class="list-header-title"> Food Guide</div>
    <div class="list-header-sub">What to eat & where to eat in Mussoorie</div>
    <div class="list-header-emoji"></div>
  </div>

  <!-- Must Try Dishes Banner -->
  <div style="background:linear-gradient(135deg,#b91c1c,#dc2626);padding:14px 20px 44px;position:relative">
    <div style="color:rgba(255,255,255,0.9);font-size:12px;font-weight:700;margin-bottom:10px"> MUST TRY DISHES</div>
    <div style="display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px">
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:14px;padding:10px 14px;text-align:center;min-width:80px">
        <div style="font-size:26px"></div><div style="color:#fff;font-size:10px;font-weight:700;margin-top:5px">Chainsoo</div><div style="color:rgba(255,255,255,0.65);font-size:9px">Black gram dal</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:14px;padding:10px 14px;text-align:center;min-width:80px">
        <div style="font-size:26px"></div><div style="color:#fff;font-size:10px;font-weight:700;margin-top:5px">Kafuli</div><div style="color:rgba(255,255,255,0.65);font-size:9px">Leafy greens curry</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:14px;padding:10px 14px;text-align:center;min-width:80px">
        <div style="font-size:26px"></div><div style="color:#fff;font-size:10px;font-weight:700;margin-top:5px">Aloo Gutke</div><div style="color:rgba(255,255,255,0.65);font-size:9px">Spiced potatoes</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:14px;padding:10px 14px;text-align:center;min-width:80px">
        <div style="font-size:26px"></div><div style="color:#fff;font-size:10px;font-weight:700;margin-top:5px">Singori</div><div style="color:rgba(255,255,255,0.65);font-size:9px">Pahadi sweet</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:14px;padding:10px 14px;text-align:center;min-width:80px">
        <div style="font-size:26px"></div><div style="color:#fff;font-size:10px;font-weight:700;margin-top:5px">Momos</div><div style="color:rgba(255,255,255,0.65);font-size:9px">Tibetan dumplings</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:14px;padding:10px 14px;text-align:center;min-width:80px">
        <div style="font-size:26px"></div><div style="color:#fff;font-size:10px;font-weight:700;margin-top:5px">Thukpa</div><div style="color:rgba(255,255,255,0.65);font-size:9px">Tibetan noodle soup</div>
      </div>
      <div style="flex-shrink:0;background:rgba(255,255,255,0.15);border-radius:14px;padding:10px 14px;text-align:center;min-width:80px">
        <div style="font-size:26px"></div><div style="color:#fff;font-size:10px;font-weight:700;margin-top:5px">Omelette</div><div style="color:rgba(255,255,255,0.65);font-size:9px">Hill-station classic</div>
      </div>
    </div>
  </div>

  <div class="sticky-bar" style="margin-top:-20px">
    <div class="search-row"><span></span><input type="text" placeholder="Search food, restaurants..." oninput="filterFood(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip" id="ff-all" style="background:#b91c1c;color:#fff;border-color:#b91c1c" onclick="setFoodFilter(this,'all')">All (9)</div>
      <div class="filter-chip" onclick="setFoodFilter(this,'garhwali')">Garhwali</div>
      <div class="filter-chip" onclick="setFoodFilter(this,'tibetan')">Tibetan</div>
      <div class="filter-chip" onclick="setFoodFilter(this,'street')">Street Food</div>
      <div class="filter-chip" onclick="setFoodFilter(this,'cafe')">Cafes</div>
      <div class="filter-chip" onclick="setFoodFilter(this,'bakery')">Bakery</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="food-count" style="color:#b91c1c;font-weight:700">9</span> places</div>

  <div class="cards-list" id="food-cards">

    <!-- Garhwali Thali Section Label -->
    <div style="font-size:13px;font-weight:800;color:#b91c1c;margin-bottom:10px;padding:0 2px;display:flex;align-items:center;gap:6px">
       Garhwali & Local Food
    </div>

    <!-- Garhwali Thali -->
    <div class="temple-card top-pick" data-ftag="garhwali" style="border-color:#f97316">
      <div class="top-pick-banner" style="background:linear-gradient(90deg,#b91c1c,#f97316)"> MUST TRY — AUTHENTIC GARHWALI EXPERIENCE</div>
      <div class="card-top">
        <div class="card-emoji-box bg-orange"></div>
        <div class="card-info">
          <div class="card-name2">Garhwali Thali</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff3e0;color:#e65100">Garhwali</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Vegetarian</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">₹120–250</span>
          </div>
          <div class="card-rating-row"><span class="stars"> Must Try</span><span class="verified-badge"> Local Favourite</span></div>
          <div class="card-location"> Available at local dhabas across Mussoorie</div>
        </div>
      </div>
      <div class="card-desc2">
        The ultimate local eating experience. A full Garhwali thali includes <strong>Chainsoo</strong> (black gram dal slow-cooked with spices), <strong>Kafuli</strong> (creamy spinach & fenugreek curry), <strong>Aloo ke Gutke</strong> (dry spiced potatoes with Pahadi masala), and <strong>Phannu</strong> (lentil dish) — all served with fresh rice and rotis. Food that mountain people have eaten for centuries.
      </div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Where to Find:</strong> Ask locals for small dhabas near Landour, Kulri, or on the Dhanaulti road. Avoid tourist-facing restaurants for authentic Garhwali thali.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Find Nearby</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Singori -->
    <div class="temple-card" data-ftag="garhwali street">
      <div class="card-top">
        <div class="card-emoji-box bg-gold"></div>
        <div class="card-info">
          <div class="card-name2">Singori</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff3e0;color:#e65100">Pahadi Sweet</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">₹20–40</span>
          </div>
          <div class="card-rating-row"><span class="stars"> Unique to Hills</span><span class="verified-badge"> Local Favourite</span></div>
          <div class="card-location"> Local sweet shops & Mall Road</div>
        </div>
      </div>
      <div class="card-desc2">A traditional Pahadi sweet made from khoya (mawa) wrapped in a cone-shaped Maalu leaf. The leaf gives it a unique earthy aroma and flavour you simply cannot find outside the hills. Soft, creamy, and mildly sweet — unlike anything you've had before.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Local Tip:</strong> Buy it fresh from sweet shops near Library Bazaar. Avoid pre-packaged versions — the fresh leaf wrap is what makes it special.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Find Nearby</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Section: Tibetan & Street Food -->
    <div style="font-size:13px;font-weight:800;color:#b91c1c;margin:16px 2px 10px;display:flex;align-items:center;gap:6px">
       Tibetan & Street Food
    </div>

    <!-- Kalsang Restaurant -->
    <div class="temple-card" data-ftag="tibetan">
      <div class="card-top">
        <div class="card-emoji-box bg-blue"></div>
        <div class="card-info">
          <div class="card-name2">Kalsang Restaurant</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">Tibetan</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">₹80–250</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Popular</span>
          </div>
          <div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(2,800+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Near Mall Road, Mussoorie</div>
        </div>
      </div>
      <div class="card-desc2">One of the most beloved Tibetan restaurants in Mussoorie. Famous for its steamed momos, thukpa (noodle soup), and laphing (cold spicy noodles). Run by a Tibetan family — the food is completely authentic and the portions are generous.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Must Order:</strong> Veg/chicken momos (₹80–120), thukpa (₹120), and butter tea if you're feeling adventurous.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Papa Laphing -->
    <div class="temple-card" data-ftag="tibetan street">
      <div class="card-top">
        <div class="card-emoji-box bg-teal"></div>
        <div class="card-info">
          <div class="card-name2">Papa Laphing</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">Tibetan</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">₹30–80</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">Hidden Gem</span>
          </div>
          <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(1,200+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Near Mall Road, Mussoorie</div>
        </div>
      </div>
      <div class="card-desc2">A tiny stall famous specifically for laphing — cold, chewy noodles drenched in a spicy, tangy sauce. A street food experience completely unique to the Tibetan diaspora in hill stations. Extremely affordable and absolutely addictive.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Must Order:</strong> Laphing (₹30–50) — spicy version. Have it with a cup of hot chai from the stall next door.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Lovely Omelette Centre -->
    <div class="temple-card" data-ftag="street">
      <div class="card-top">
        <div class="card-emoji-box bg-gold"></div>
        <div class="card-info">
          <div class="card-name2">Lovely Omelette Centre</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Street Food</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">₹30–80</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">Iconic</span>
          </div>
          <div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(3,500+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mall Road, Mussoorie</div>
        </div>
      </div>
      <div class="card-desc2">A Mussoorie institution. This tiny stall on Mall Road has been serving hot, fluffy omelettes to travellers for decades. Simple, comforting, and absolutely hits the spot in the cold hill air. Often has a small queue — worth the wait.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Must Order:</strong> Double egg cheese omelette with toast (₹60–80). Have it with cutting chai from the adjacent tea stall.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Char Dukan -->
    <div class="temple-card" data-ftag="street cafe">
      <div class="card-top">
        <div class="card-emoji-box bg-orange"></div>
        <div class="card-info">
          <div class="card-name2">Char Dukan, Landour</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Street Food</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">Iconic</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">₹40–120</span>
          </div>
          <div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(5,100+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Landour Cantonment · ~4 km</div>
        </div>
      </div>
      <div class="card-desc2">Literally "four shops" — this tiny lane in Landour is one of the most charming eating spots in all of Mussoorie. Famous for steaming Maggi, omelettes, toast, and thick mountain chai. Ruskin Bond is known to frequent this area. Pure old-school Pahadi vibes.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Must Order:</strong> Maggi with extra butter (₹60), masala chai (₹20), and an egg roll. Sit on the wooden benches and enjoy the valley view.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Section: Bakeries & Cafes -->
    <div style="font-size:13px;font-weight:800;color:#b91c1c;margin:16px 2px 10px;display:flex;align-items:center;gap:6px">
       Bakeries & Cafes
    </div>

    <!-- Landour Bakehouse -->
    <div class="temple-card" data-ftag="bakery cafe">
      <div class="card-top">
        <div class="card-emoji-box bg-gold"></div>
        <div class="card-info">
          <div class="card-name2">Landour Bakehouse</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fff8e1;color:#f57f17">Bakery</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Colonial Era</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">₹80–300</span>
          </div>
          <div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(4,200+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Sisters Bazaar, Landour · ~5 km</div>
        </div>
      </div>
      <div class="card-desc2">A legendary colonial-era bakery in Sisters Bazaar, Landour. Famous for its carrot cake, almond cake, freshly baked croissants, pies, and rusks. The building itself is historic and the aroma alone is worth the trip. One of the most recommended spots in all of Mussoorie.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Must Order:</strong> Carrot cake (₹120), almond croissant (₹90), and plum cake. Carry extra — they sell out fast on weekends.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Little Llama Cafe -->
    <div class="temple-card" data-ftag="cafe">
      <div class="card-top">
        <div class="card-emoji-box bg-purple"></div>
        <div class="card-info">
          <div class="card-name2">Little Llama Cafe</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#f3e5f5;color:#7b1fa2">Café</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">₹150–400</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Trending</span>
          </div>
          <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(3,100+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mussoorie</div>
        </div>
      </div>
      <div class="card-desc2">A popular, cozy café drawing crowds for its hot chocolate, wood-fired pizzas, and fresh pasta. Great ambience with mountain views from the seating area. Perfect for a leisurely afternoon meal after a morning of exploring.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Must Order:</strong> Thick hot chocolate (₹180), truffle mushroom pizza (₹320), and the brownie with ice cream.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

    <!-- Cafe Hinge -->
    <div class="temple-card" data-ftag="cafe bakery">
      <div class="card-top">
        <div class="card-emoji-box bg-pink"></div>
        <div class="card-info">
          <div class="card-name2">Cafe Hinge</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#fce4ec;color:#c2185b">Café</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e3f2fd;color:#1565c0">₹150–350</span>
            <span style="font-size:10px;font-weight:600;padding:2px 8px;border-radius:5px;background:#e8f5e9;color:#2e7d32">Cozy</span>
          </div>
          <div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(1,900+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mussoorie</div>
        </div>
      </div>
      <div class="card-desc2">A charming café known for its baked treats, freshly brewed coffee, and a warm, intimate atmosphere. Great for breakfast or a mid-day break. The pastries are freshly made daily and the coffee is some of the best in Mussoorie.</div>
      <div class="sc-tip" style="margin:0 14px 10px"><strong> Must Order:</strong> Freshly baked cinnamon roll, cold brew coffee (₹160), and their signature baked sandwich.</div>
      <div class="card-actions">
        <button class="action-btn" style="background:#b91c1c;color:#fff;flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer"> Directions</button>
        <button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button>
        <button class="action-btn btn-share">Share</button>
      </div>
    </div>

  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-stay': String.raw`
<div class="screen" id="screen-stay">
  <div class="list-header stay-header">
    <div class="back-row">
      <button class="back-btn" onclick="goTo('home')">Back</button>
      <span class="breadcrumb">Mussoorie / Stay</span>
    </div>
    <div class="list-header-title"> Where to Stay</div>
    <div class="list-header-sub">Top rated hotels, homestays & hostels</div>
    <div class="list-header-emoji"></div>
  </div>

  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search hotels, hostels..." oninput="filterStay(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip stay-chip-active" onclick="setStayFilter(this,'all')">All (14)</div>
      <div class="filter-chip" onclick="setStayFilter(this,'hotel')"> Hotels</div>
      <div class="filter-chip" onclick="setStayFilter(this,'hostel')"> Hostels</div>
      <div class="filter-chip" onclick="setStayFilter(this,'homestay')"> Homestays</div>
      <div class="filter-chip" onclick="setStayFilter(this,'budget')"> Budget</div>
      <div class="filter-chip" onclick="setStayFilter(this,'luxury')"> Luxury</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="stay-count" style="color:#0f766e;font-weight:700">14</span> places</div>

  <div class="cards-list" id="stay-cards">

    <!--  HOTELS  -->
    <div style="font-size:13px;font-weight:700;color:#0f766e;margin-bottom:10px;display:flex;align-items:center;gap:6px"><span></span> Hotels</div>

    <div class="stay-card top-pick" data-stag="hotel luxury">
      <div class="top-pick-banner" style="background:#f59e0b"> MOST ICONIC HOTEL IN MUSSOORIE</div>
      <div class="card-top">
        <div class="card-emoji-box bg-purple"></div>
        <div class="card-info">
          <div class="card-name2">Welcomhotel by ITC — The Savoy</div>
          <span class="card-type stay-type-hotel">Heritage Hotel</span>
          <div class="price-badge luxury">₹8,000+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(296 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> The Mall Road · Central</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Restaurant</span><span class="amenity"> Pool</span><span class="amenity"> Spa</span><span class="amenity"> Free WiFi</span>
      </div>
      <div class="card-desc2">Mussoorie's most iconic heritage hotel since 1902. Colonial grandeur, mountain views, lush lawns and world-class service. The ultimate luxury stay in Mussoorie.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hotel luxury">
      <div class="card-top">
        <div class="card-emoji-box bg-gold"></div>
        <div class="card-info">
          <div class="card-name2">Brahmakamal</div>
          <span class="card-type stay-type-hotel">Boutique Hotel</span>
          <div class="price-badge luxury">₹12,000+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(85 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mussoorie · Mountain View</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Himalayan View</span><span class="amenity"> Breakfast</span><span class="amenity"> Free WiFi</span>
      </div>
      <div class="card-desc2">Highest rated hotel in Mussoorie. Small boutique property with stunning Himalayan views. Intimate, personal service and beautifully designed rooms.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hotel luxury">
      <div class="card-top">
        <div class="card-emoji-box bg-blue"></div>
        <div class="card-info">
          <div class="card-name2">The Claridges Nabha Residence</div>
          <span class="card-type stay-type-hotel">Heritage Hotel</span>
          <div class="price-badge luxury">₹6,500+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.4</span><span class="review-count">(167 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Nabha Estate · 1.5 km from Mall Road</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Restaurant</span><span class="amenity"> Garden</span><span class="amenity"> Free WiFi</span><span class="amenity"> Parking</span>
      </div>
      <div class="card-desc2">Heritage property with colonial charm and valley views. Beautiful lawns, fine dining, and old-world atmosphere. Great for couples and families seeking a classic hill-station feel.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hotel mid">
      <div class="card-top">
        <div class="card-emoji-box bg-teal"></div>
        <div class="card-info">
          <div class="card-name2">The Vintage Hill Village</div>
          <span class="card-type stay-type-hotel">Boutique Resort</span>
          <div class="price-badge mid">₹4,500+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(210 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Himalayan Boutique · Mountain Setting</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Valley View</span><span class="amenity"> Breakfast</span><span class="amenity"> WiFi</span><span class="amenity"> Bonfire</span>
      </div>
      <div class="card-desc2">Cozy boutique resort blending rustic charm with modern comfort. Stunning valley views, bonfire evenings and home-cooked Pahadi meals. A hidden gem for peaceful escapes.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hotel mid">
      <div class="card-top">
        <div class="card-emoji-box bg-orange"></div>
        <div class="card-info">
          <div class="card-name2">Hotel Wraveler Inn</div>
          <span class="card-type stay-type-hotel">3-Star Hotel</span>
          <div class="price-badge mid">₹3,500+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(180 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mussoorie · Central Location</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Breakfast</span><span class="amenity"> Free WiFi</span><span class="amenity"> Parking</span>
      </div>
      <div class="card-desc2">Well-rated mid-range hotel with excellent value. Clean, comfortable rooms and friendly staff. Great central location near Mall Road. Perfect for families on a moderate budget.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!--  HOMESTAYS  -->
    <div style="font-size:13px;font-weight:700;color:#0f766e;margin:16px 0 10px;display:flex;align-items:center;gap:6px"><span></span> Homestays</div>

    <div class="stay-card top-pick" data-stag="homestay luxury">
      <div class="top-pick-banner" style="background:#22c55e"> PERFECT RATED HOMESTAY</div>
      <div class="card-top">
        <div class="card-emoji-box bg-green"></div>
        <div class="card-info">
          <div class="card-name2">A Santorini Home by le Rêve</div>
          <span class="card-type stay-type-homestay">Premium Homestay</span>
          <div class="price-badge luxury">₹3,300+ / night</div>
          <div class="card-rating-row"><span class="stars"> 5.0</span><span class="review-count">(24 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> 5 min from Mall Road</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Valley View</span><span class="amenity"> Home Meals</span><span class="amenity"> WiFi</span><span class="amenity"> Garden</span>
      </div>
      <div class="card-desc2">Outstanding 5-star rated homestay just 5 minutes from Mall Road. Unique Mediterranean design with Himalayan mountain backdrop. Personal host, home-cooked food, complete peace and privacy.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="homestay luxury">
      <div class="card-top">
        <div class="card-emoji-box bg-pink"></div>
        <div class="card-info">
          <div class="card-name2">Ananta Prana Homestay</div>
          <span class="card-type stay-type-homestay">Boutique Homestay</span>
          <div class="price-badge luxury">₹4,500+ / night</div>
          <div class="card-rating-row"><span class="stars"> 5.0</span><span class="review-count">(32 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mussoorie · Quiet Hills</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Himalayan View</span><span class="amenity"> Breakfast</span><span class="amenity"> Yoga Space</span>
      </div>
      <div class="card-desc2">Perfect-rated peaceful retreat with Himalayan panoramas. Ideal for couples, solo travellers, and wellness seekers. Hosts arrange local treks, cooking experiences and bonfires.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="homestay mid">
      <div class="card-top">
        <div class="card-emoji-box bg-sky"></div>
        <div class="card-info">
          <div class="card-name2">Landour Vintage Homestay</div>
          <span class="card-type stay-type-homestay">Heritage Homestay</span>
          <div class="price-badge mid">₹2,200+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.0</span><span class="review-count">(60+ reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Landour Cantonment · ~4 km</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Colonial Building</span><span class="amenity"> Home Meals</span><span class="amenity"> WiFi</span>
      </div>
      <div class="card-desc2">Stay in a genuine British-era colonial home in the quieter Landour area. Near Ruskin Bond's home and Char Dukan. Authentic hill-station character, far from tourist crowds.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="homestay mid">
      <div class="card-top">
        <div class="card-emoji-box bg-gold"></div>
        <div class="card-info">
          <div class="card-name2">The Brigadiers Cottage</div>
          <span class="card-type stay-type-homestay">Cottage Homestay</span>
          <div class="price-badge mid">₹3,500+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.3</span><span class="review-count">(33 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Kempty Road · #1 Ranked Homestay</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Garden</span><span class="amenity"> Home Meals</span><span class="amenity"> Parking</span>
      </div>
      <div class="card-desc2">Top ranked homestay on Holidify. Former army officer's charming cottage near Kempty Falls road. Family-friendly, spacious and surrounded by nature.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <!--  HOSTELS  -->
    <div style="font-size:13px;font-weight:700;color:#0f766e;margin:16px 0 10px;display:flex;align-items:center;gap:6px"><span></span> Hostels — Backpackers & Solo</div>

    <div class="stay-card top-pick" data-stag="hostel budget">
      <div class="top-pick-banner" style="background:#ea580c"> BEST RATED HOSTEL</div>
      <div class="card-top">
        <div class="card-emoji-box bg-orange"></div>
        <div class="card-info">
          <div class="card-name2">Nama-Stay Mussoorie</div>
          <span class="card-type stay-type-hostel">Boutique Hostel</span>
          <div class="price-badge budget">₹822+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(17 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mussoorie · Central</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Free WiFi</span><span class="amenity"> Common Room</span><span class="amenity"> Café</span><span class="amenity"> Backpacker Friendly</span>
      </div>
      <div class="card-desc2">Highest-rated hostel in Mussoorie. Small and intimate with a great social vibe. Perfect for solo travellers and backpackers looking to meet people while exploring Mussoorie.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hostel budget">
      <div class="card-top">
        <div class="card-emoji-box bg-teal"></div>
        <div class="card-info">
          <div class="card-name2">Shalom Backpackers Mussoorie</div>
          <span class="card-type stay-type-hostel">Backpacker Hostel</span>
          <div class="price-badge budget">₹518+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(431 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Near Landour Clock Tower · ~3 km</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Free WiFi</span><span class="amenity"> Restaurant</span><span class="amenity"> 24hr Desk</span>
      </div>
      <div class="card-desc2">Most reviewed hostel in Mussoorie. Great community atmosphere, restaurant on-site, 11-min walk to Landour. Very popular with solo travellers. Book in advance for peak season.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hostel budget">
      <div class="card-top">
        <div class="card-emoji-box bg-blue"></div>
        <div class="card-info">
          <div class="card-name2">The Hosteller — Mall Road</div>
          <span class="card-type stay-type-hostel">Social Hostel</span>
          <div class="price-badge budget">₹446+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.4</span><span class="review-count">(122 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mall Road · 0.6 km from centre</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Free WiFi</span><span class="amenity"> Lounge</span><span class="amenity"> Games</span><span class="amenity"> Central</span>
      </div>
      <div class="card-desc2">Best rated for cleanliness and location. Right on Mall Road — walk everywhere. Perfect for first-time solo travellers. The Hosteller brand is known across India for quality and safety.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hostel budget">
      <div class="card-top">
        <div class="card-emoji-box bg-green"></div>
        <div class="card-info">
          <div class="card-name2">Zostel Plus Mussoorie</div>
          <span class="card-type stay-type-hostel">Premium Hostel</span>
          <div class="price-badge budget">₹896+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(246 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Near Kempty Falls · ~15 km</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> Free WiFi</span><span class="amenity"> Camp Vibe</span><span class="amenity"> Near Kempty</span>
      </div>
      <div class="card-desc2">Zostel's premium property near Kempty Falls. Great for nature lovers who want to stay away from the town buzz. Adventure activities nearby. The Zostel brand — trusted by Indian backpackers.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

    <div class="stay-card" data-stag="hostel budget">
      <div class="card-top">
        <div class="card-emoji-box bg-sky"></div>
        <div class="card-info">
          <div class="card-name2">The Social Stays Mussoorie</div>
          <span class="card-type stay-type-hostel">Budget Hostel</span>
          <div class="price-badge budget">₹288+ / night</div>
          <div class="card-rating-row"><span class="stars"> 4.2</span><span class="review-count">(51 reviews)</span><span class="verified-badge"> Verified</span></div>
          <div class="card-location"> Mussoorie · Budget Pick</div>
        </div>
      </div>
      <div class="amenity-row" style="padding:0 14px 10px">
        <span class="amenity"> WiFi</span><span class="amenity"> Dorm Beds</span><span class="amenity"> Cheapest</span>
      </div>
      <div class="card-desc2">Most affordable hostel in Mussoorie. Great for ultra-budget travellers — just ₹288/night for a dorm bed. Decent facilities, friendly staff. If you're counting every rupee, this is your pick.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>

  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-home': String.raw`
<div class="screen" id="screen-chakrata-home">
  <div class="hero ck-hero">
    <div class="hero-overlay"></div>
    <svg class="mountains" viewBox="0 0 420 80" xmlns="http://www.w3.org/2000/svg">
      <polygon points="0,80 60,30 120,60 180,20 260,55 320,25 380,45 420,30 420,80" fill="rgba(255,255,255,0.08)"/>
      <polygon points="0,80 80,45 150,70 220,35 300,65 370,38 420,55 420,80" fill="rgba(255,255,255,0.05)"/>
    </svg>
    <div class="hero-content">
      <div class="top-bar">
        <div class="app-logo">
          <div class="logo-icon"></div>
          <div><div class="app-name">Safar</div><div class="app-tagline">Travel like you know someone there.</div></div>
        </div>
        <button onclick="goTo('city')" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer"> Cities</button>
      </div>
      <div class="hero-title">Chakrata</div>
      <div class="hero-subtitle">What are you looking for in Chakrata today?</div>
      <div style="margin-top:8px"><span style="background:rgba(255,255,255,0.15);color:rgba(255,255,255,0.9);font-size:10px;font-weight:600;padding:3px 10px;border-radius:12px"> Chakrata · 2,118m · Jaunsar-Bawar Region</span></div>
    </div>
  </div>
  <div class="search-wrapper">
    <div class="search-box"><span></span><input type="search" placeholder="Search places, food, stays..." aria-label="Search Chakrata places, food, and stays" oninput="searchHome(this,'chakrata')"/><button type="button" class="filter-btn" onclick="searchHome(this.parentElement.querySelector('input'),'chakrata')">Search</button></div>
    <div class="home-search-results" hidden></div>
  </div>
  <div class="section">
    <div class="categories cards-scroll category-scroll">
      <div class="cat-item cat-food" onclick="goTo('chakrata-food')"><div class="cat-icon"></div><span class="cat-label">Food</span></div>
      <div class="cat-item cat-stay" onclick="goTo('chakrata-stay')"><div class="cat-icon"></div><span class="cat-label">Stay</span></div>
      <div class="cat-item cat-local" onclick="goTo('chakrata-market')"><div class="cat-icon"></div><span class="cat-label">Local Market</span></div>
      <div class="cat-item cat-visit" onclick="goTo('chakrata-visit')"><div class="cat-icon"></div><span class="cat-label">Must Visit</span></div>
    </div>
  </div>
  <div class="section" style="padding-top:18px">
    <div class="section-header"><span class="section-title">Explore by Mood</span></div>
    <div class="mood-scroll">
      <div class="mood-chip active" onclick="setMood(this,'all')"> All</div>
      <div class="mood-chip" onclick="setMood(this,'adventure')"> Adventure</div>
      <div class="mood-chip" onclick="setMood(this,'relaxing')"> Relaxing</div>
      <div class="mood-chip" onclick="setMood(this,'budget')"> Budget</div>
      <div class="mood-chip" onclick="setMood(this,'family')"> Family</div>
      <div class="mood-chip" onclick="setMood(this,'religious')"> Religious</div>
      <div class="mood-chip" onclick="setMood(this,'photography')"> Photography</div>
    </div>
  </div>
  <div class="section" id="chakrata-highlights" style="padding-top:18px">
    <div class="section-header"><span class="section-title">Must Visit</span></div>
    <div class="cards-scroll">
      <div class="place-card" data-moods="adventure family photography" onclick="goTo('chakrata-selfie')"><div class="card-img" style="background:linear-gradient(135deg,#bbf7d0,#86efac)"><span class="card-badge">Top Rated</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div><div class="card-body"><div class="card-name">Tiger Falls</div><div class="card-meta"><span class="card-rating"> 4.9</span><span class="card-dist"> 20 km</span></div><span class="card-tag">312ft Waterfall</span></div></div>
      <div class="place-card" data-moods="relaxing family photography" onclick="goTo('chakrata-selfie')"><div class="card-img" style="background:linear-gradient(135deg,#d1fae5,#a7f3d0)"><span class="card-badge">Sunset Spot</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div><div class="card-body"><div class="card-name">Chilmiri Neck</div><div class="card-meta"><span class="card-rating"> 4.7</span><span class="card-dist"> 2 km</span></div><span class="card-tag">View Point</span></div></div>
      <div class="place-card" data-moods="adventure photography" onclick="goTo('chakrata-treks')"><div class="card-img" style="background:linear-gradient(135deg,#bbf7d0,#6ee7b7)"><span class="card-badge">Top Trek</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div><div class="card-body"><div class="card-name">Moila Top</div><div class="card-meta"><span class="card-rating"> 4.8</span><span class="card-dist"> 8 km</span></div><span class="card-tag">Alpine Meadow</span></div></div>
      <div class="place-card" data-moods="religious family photography" onclick="goTo('chakrata-temples')"><div class="card-img" style="background:linear-gradient(135deg,#fce4ec,#f8bbd0)"><span class="card-badge">Ancient</span><button class="card-save" onclick="event.stopPropagation();toggleCardSave(this)"></button></div><div class="card-body"><div class="card-name">Lakhamandal</div><div class="card-meta"><span class="card-rating"> 4.9</span><span class="card-dist"> 60 km</span></div><span class="card-tag">100+ Shiva Idols</span></div></div>
    </div>
  </div>
  <div class="section" style="padding-top:18px">
    <div class="gem-card" data-moods="adventure photography" onclick="goTo('chakrata-hidden')"><div class="gem-emoji"></div><div class="gem-info"><div class="gem-name">Bairat Khai Viewpoint</div><div class="gem-desc">Offbeat Himalayan panorama — almost no tourists ever come here.</div><div class="gem-meta"><span class="gem-rating"> 4.8</span><span class="gem-verified"> Verified Local</span></div></div><span class="gem-arrow">Open</span></div>
    <div class="gem-card" data-moods="adventure photography" onclick="goTo('chakrata-hidden')"><div class="gem-emoji"></div><div class="gem-info"><div class="gem-name">Kimona Falls</div><div class="gem-desc">Secret waterfall deep in Chakrata's forest — only locals know this.</div><div class="gem-meta"><span class="gem-rating"> 4.7</span><span class="gem-verified"> Verified Local</span></div></div><span class="gem-arrow">Open</span></div>
    <div class="gem-card" data-moods="relaxing budget family photography" onclick="goTo('chakrata-hidden')"><div class="gem-emoji" style="background:#e8f5e9"></div><div class="gem-info"><div class="gem-name">Kanasar Ancient Deodar Grove</div><div class="gem-desc">Centuries-old deodar trees in spiritual silence — magical at dawn.</div><div class="gem-meta"><span class="gem-rating"> 4.9</span><span class="gem-verified"> Verified Local</span></div></div><span class="gem-arrow">Open</span></div>
  </div>
  <div class="ask-local-banner" onclick="goTo('community')" style="background:linear-gradient(135deg,#1b4332,#2d6a4f)">
    <div class="banner-icon"></div>
    <div><div class="banner-title">Ask a Local</div><div class="banner-sub">Get real answers from people who live in Chakrata</div></div>
    <button class="banner-arrow">Open</button>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-temples': String.raw`
<div class="screen" id="screen-chakrata-temples">
  <div class="list-header temple-header">
    <div class="back-row"><button class="back-btn" onclick="goTo('chakrata-home')">Back</button><span class="breadcrumb">Chakrata / Temples</span></div>
    <div class="list-header-title"> Temples</div>
    <div class="list-header-sub">Ancient shrines & sacred places near Chakrata</div>
    <div class="list-header-emoji"></div>
  </div>
  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search temples..." oninput="filterCkTemples(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip temple-chip-active" onclick="setCkTempleFilter(this,'all')">All (5)</div>
      <div class="filter-chip" onclick="setCkTempleFilter(this,'shiva')">Shiva</div>
      <div class="filter-chip" onclick="setCkTempleFilter(this,'devi')">Devi</div>
      <div class="filter-chip" onclick="setCkTempleFilter(this,'top')">Top Rated</div>
      <div class="filter-chip" onclick="setCkTempleFilter(this,'nearby')">Nearby</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="ck-temple-count" style="color:#7b2d8b;font-weight:700">5</span> temples</div>
  <div class="cards-list" id="ck-temple-cards">
    <div class="temple-card top-pick" data-cktype="shiva" data-ckdist="60">
      <div class="top-pick-banner"> MAHABHARATA CONNECTION — MUST VISIT</div>
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info"><div class="card-name2">Lakhamandal Temple</div><span class="card-type hindu">Shiva Temple</span><div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(2,100+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Lakhamandal Village · ~60 km</div></div></div>
      <div class="card-desc2">Ancient cluster of 100+ Shiva idols dating back to the Mahabharata era. The Pandavas are believed to have lived here during their exile. Stone carvings, ancient sculptures, and an iconic riverside location — one of Uttarakhand's most significant archaeological temple sites.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-cktype="devi" data-ckdist="50">
      <div class="card-top"><div class="card-emoji-box bg-purple"></div><div class="card-info"><div class="card-name2">Mahasu Devta Temple</div><span class="card-type hindu">Tribal Deity Temple</span><div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(850+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Near Tons River · ~50 km</div></div></div>
      <div class="card-desc2">The most sacred deity of the Jaunsar-Bawar tribal region. The temple sits beside the Tons River with unique tribal architecture and rituals unlike anywhere else in India. The entire Jaunsari community worships Mahasu Devta as their primary deity.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-cktype="shiva" data-ckdist="2">
      <div class="card-top"><div class="card-emoji-box bg-gold"></div><div class="card-info"><div class="card-name2">Chinta Haran Mahadev</div><span class="card-type hindu">Shiva Temple</span><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(420+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata Town · ~2 km</div></div></div>
      <div class="card-desc2">One of the oldest Shiva temples in the region, right in Chakrata. "Chinta Haran" means remover of worries — devotees visit before big treks and journeys for blessings. Perfect for a quick morning visit before exploring.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-cktype="devi" data-ckdist="90">
      <div class="card-top"><div class="card-emoji-box bg-crimson"></div><div class="card-info"><div class="card-name2">Hanol Temple</div><span class="card-type hindu">Mahasu Devta Shrine</span><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(600+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Hanol Village · ~90 km</div></div></div>
      <div class="card-desc2">The main grand shrine of Mahasu Devta on the banks of the Tons River. Distinctive Himalayan temple architecture and grand festivals. One of the most important pilgrimage sites in the entire Jaunsar-Bawar region.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-cktype="devi" data-ckdist="20">
      <div class="card-top"><div class="card-emoji-box bg-pink"></div><div class="card-info"><div class="card-name2">Bisoi Devi Temple</div><span class="card-type hindu">Devi Temple</span><div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(180+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Bisoi Village · ~20 km</div></div></div>
      <div class="card-desc2">Hilltop goddess temple with beautiful valley views across the Jaunsar region. A scenic drive followed by a short uphill walk. Quiet and peaceful — a favourite among local devotees and less visited by tourists.</div>
      <div class="card-actions"><button class="action-btn btn-temple"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-treks': String.raw`
<div class="screen" id="screen-chakrata-treks">
  <div class="list-header" style="background:linear-gradient(135deg,#064e3b 0%,#065f46 50%,#047857 100%)">
    <div class="back-row"><button class="back-btn" onclick="goTo('chakrata-home')">Back</button><span class="breadcrumb">Chakrata / Treks</span></div>
    <div class="list-header-title"> Treks</div>
    <div class="list-header-sub">Best trails around Chakrata</div>
    <div class="list-header-emoji"></div>
  </div>
  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search treks..." oninput="filterCkTreks(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip" style="background:#064e3b;color:#fff;border-color:#064e3b" onclick="setCkTrekFilter(this,'all')">All (5)</div>
      <div class="filter-chip" onclick="setCkTrekFilter(this,'easy')">Easy</div>
      <div class="filter-chip" onclick="setCkTrekFilter(this,'moderate')">Moderate</div>
      <div class="filter-chip" onclick="setCkTrekFilter(this,'day')">Day Trek</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="ck-trek-count" style="color:#064e3b;font-weight:700">5</span> treks</div>
  <div class="cards-list" id="ck-trek-cards">
    <div class="temple-card top-pick" data-ckdiff="easy" data-ckdur="day">
      <div class="top-pick-banner" style="background:#047857"> MOST POPULAR TREK IN CHAKRATA</div>
      <div class="card-top"><div class="card-emoji-box" style="background:linear-gradient(135deg,#bbf7d0,#6ee7b7)"></div><div class="card-info"><div class="card-name2">Tiger Falls Trek</div><span class="card-type" style="background:#ecfdf5;color:#065f46">Easy Trek</span><div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(5,200+ visitors)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> ~20 km from Chakrata · 2.5 km trail</div></div></div>
      <div class="card-desc2">Trek to one of India's highest direct waterfalls at 312 feet — a dramatic free-fall into a natural pool. The forest trail from the road is easy and beautiful. Swim in the natural pool in summer. The waterfall view from the base is breathtaking and very photogenic.</div>
      <div class="card-actions"><button class="action-btn" style="background:#047857;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckdiff="moderate" data-ckdur="day">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info"><div class="card-name2">Moila Top Trek</div><span class="card-type" style="background:#fff3e0;color:#e65100">Moderate Trek</span><div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(1,800+ visitors)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> ~8 km from Chakrata · Summit 2,750m</div></div></div>
      <div class="card-desc2">Chakrata's signature high-altitude trek to an alpine meadow at 2,750m. Trail winds through forest into open meadows with 360 Himalayan panoramas. Best in May for wildflowers or October for clear skies.</div>
      <div class="card-actions"><button class="action-btn" style="background:#047857;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckdiff="moderate" data-ckdur="day">
      <div class="card-top"><div class="card-emoji-box bg-sky"></div><div class="card-info"><div class="card-name2">Budher Caves Trek</div><span class="card-type" style="background:#fff3e0;color:#e65100">Moderate Trek</span><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(900+ visitors)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Koti-Kanasar · ~35 km · Full Day</div></div></div>
      <div class="card-desc2">Trek to natural limestone caves hidden in dense oak and deodar forest — an adventure unlike most Himalayan treks. 3-4 hour forest trail with cave exploration at the end. Start from Koti-Kanasar base. Carry a torch inside the caves.</div>
      <div class="card-actions"><button class="action-btn" style="background:#047857;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckdiff="easy" data-ckdur="day">
      <div class="card-top"><div class="card-emoji-box" style="background:linear-gradient(135deg,#d1fae5,#a7f3d0)"></div><div class="card-info"><div class="card-name2">Deoban "God's Forest" Walk</div><span class="card-type" style="background:#ecfdf5;color:#065f46">Easy Walk</span><div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(1,200+ visitors)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> ~13 km from Chakrata · 3 hrs</div></div></div>
      <div class="card-desc2">Walk through "God's Forest" — a high-altitude deodar and oak forest named for its sacred atmosphere. Perfect for birdwatching (200+ Himalayan species). Sunrise views from the top clearing are exceptional.</div>
      <div class="card-actions"><button class="action-btn" style="background:#047857;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckdiff="moderate" data-ckdur="day">
      <div class="card-top"><div class="card-emoji-box bg-teal"></div><div class="card-info"><div class="card-name2">Thana Danda Peak Trek</div><span class="card-type" style="background:#fff3e0;color:#e65100">Moderate Trek</span><div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(450+ visitors)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Near Chakrata · Half Day</div></div></div>
      <div class="card-desc2">Offbeat summit trek with stunning unobstructed Himalayan panoramas. Far less visited than Tiger Falls — you'll often have the summit views entirely to yourself. Ideal for photographers and adventure seekers wanting a quieter experience.</div>
      <div class="card-actions"><button class="action-btn" style="background:#047857;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-selfie': String.raw`
<div class="screen" id="screen-chakrata-selfie">
  <div class="list-header selfie-header">
    <div class="back-row"><button class="back-btn" onclick="goTo('chakrata-home')">Back</button><span class="breadcrumb">Chakrata / Selfie Points</span></div>
    <div class="list-header-title"> Selfie Points</div>
    <div class="list-header-sub">Best photo spots around Chakrata</div>
    <div class="list-header-emoji"></div>
  </div>
  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search selfie spots..." oninput="filterCkSelfie(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip selfie-chip-active" onclick="setCkSelfieFilter(this,'all')">All (8)</div>
      <div class="filter-chip" onclick="setCkSelfieFilter(this,'waterfall')">Waterfalls</div>
      <div class="filter-chip" onclick="setCkSelfieFilter(this,'view')">Valley View</div>
      <div class="filter-chip" onclick="setCkSelfieFilter(this,'sunset')">Sunset</div>
      <div class="filter-chip" onclick="setCkSelfieFilter(this,'hidden')">Offbeat</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="ck-selfie-count" style="color:#d63384;font-weight:700">8</span> spots</div>
  <div class="featured-card" data-cktags="waterfall view" data-ckname="tiger falls">
    <div class="feat-top"><div class="feat-emoji" style="background:linear-gradient(135deg,#064e3b,#059669)"></div><div class="feat-info"><div class="feat-badge"> #1 PHOTO SPOT IN CHAKRATA</div><div class="feat-name">Tiger Falls</div><div><span class="feat-rating"> 4.9</span><span class="feat-reviews"> · (5,200+ visitors)</span></div><div class="feat-loc"> ~20 km from Chakrata · Short Trek</div></div></div>
    <div class="feat-desc">India's highest direct waterfall at 312 feet — a single dramatic free-fall into a pristine pool in dense forest. The water mist, the roar, and the green forest backdrop make for absolutely stunning dramatic photos unlike any other.</div>
    <div class="feat-tags"><span class="feat-tag"> 312ft Drop</span><span class="feat-tag"> Forest Trek</span><span class="feat-tag"> Natural Pool</span><span class="feat-tag"> Dramatic Shots</span></div>
    <div class="feat-actions"><button class="feat-btn btn-pink"> Directions</button><button class="feat-btn btn-ghost" onclick="toggleSaveBtn(this)"> Save</button><button class="feat-btn btn-ghost">Share</button></div>
  </div>
  <div class="cards-list" id="ck-selfie-cards" style="padding-top:14px">
    <div class="selfie-card" data-cktags="sunset view" data-ckname="chilmiri neck"><div class="sc-top"><div class="sc-emoji" style="background:linear-gradient(135deg,#d1fae5,#a7f3d0)"></div><div class="sc-info"><div class="sc-name">Chilmiri Neck</div><div class="sc-tags"><span class="sc-tag tag-sunset">Sunset Spot</span><span class="sc-tag tag-view">Valley View</span><span class="sc-tag tag-popular">Mini Switzerland</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.7</span><span class="sc-reviews">(2,400+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Chakrata Town · ~2 km</div></div></div><div class="sc-desc">The iconic sunset viewpoint of Chakrata — panoramic Himalayan range views and famous sunsets that glow orange and pink. Called "Mini Switzerland of India" for its rolling meadow landscape.</div><div class="sc-tip"><strong>Pro Tip:</strong> Arrive 30 mins before sunset. The golden sky over Himalayan peaks is extraordinary.</div><div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div></div>
    <div class="selfie-card" data-cktags="hidden view" data-ckname="bairat khai"><div class="sc-top"><div class="sc-emoji bg-gold"></div><div class="sc-info"><div class="sc-name">Bairat Khai Viewpoint</div><div class="sc-tags"><span class="sc-tag tag-hidden">Offbeat Gem</span><span class="sc-tag tag-view">360 Himalayan</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.8</span><span class="sc-reviews">(380+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Near Chakrata · Short Drive</div></div></div><div class="sc-desc">Uttarakhand's best-kept secret viewpoint. Unobstructed panorama of snow-capped Himalayan peaks and deep forest valleys below. Almost no tourists come here — you'll have the view entirely to yourself.</div><div class="sc-tip"><strong>Pro Tip:</strong> Morning shots with mist in the valleys + peaks above = magical layered landscape photo.</div><div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div></div>
    <div class="selfie-card" data-cktags="view" data-ckname="deoban"><div class="sc-top"><div class="sc-emoji bg-green"></div><div class="sc-info"><div class="sc-name">Deoban "God's Forest"</div><div class="sc-tags"><span class="sc-tag tag-hidden">Nature Photography</span><span class="sc-tag tag-view">Sunrise Views</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.7</span><span class="sc-reviews">(1,100+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> ~13 km from Chakrata</div></div></div><div class="sc-desc">Ethereal high-altitude deodar forest with misty mornings and dramatic sunrise light filtering through ancient trees. A bird photographer's paradise with 200+ Himalayan species. The forest cathedral effect is stunning.</div><div class="sc-tip"><strong>Pro Tip:</strong> Be here at 6 AM for golden morning light through the deodar canopy — unlike anything else.</div><div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div></div>
    <div class="selfie-card" data-cktags="view" data-ckname="kanasar meadows"><div class="sc-top"><div class="sc-emoji bg-teal"></div><div class="sc-info"><div class="sc-name">Kanasar Meadows</div><div class="sc-tags"><span class="sc-tag tag-view">1,900m Meadow</span><span class="sc-tag tag-popular">Camping Spot</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.7</span><span class="sc-reviews">(900+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> ~25 km from Chakrata</div></div></div><div class="sc-desc">Sprawling alpine meadow at 1,900m surrounded by deodar forest. In April-May vibrant wildflowers carpet the entire meadow. Perfect for wide-angle landscape and camping shots.</div><div class="sc-tip"><strong>Pro Tip:</strong> April-May for wildflowers. October for clear Himalayan peaks and golden grass.</div><div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div></div>
    <div class="selfie-card" data-cktags="hidden waterfall" data-ckname="kimona falls"><div class="sc-top"><div class="sc-emoji bg-sky"></div><div class="sc-info"><div class="sc-name">Kimona Falls</div><div class="sc-tags"><span class="sc-tag tag-hidden">Hidden Gem</span><span class="sc-tag tag-free">Forest Hike</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.5</span><span class="sc-reviews">(280+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Near Chakrata · Short Hike</div></div></div><div class="sc-desc">A secret waterfall hidden in Chakrata's dense forest — only locals know about this. Rocky terrain, lush greenery, and the pristine fall make for stunning photography far from tourist crowds.</div><div class="sc-tip"><strong>Pro Tip:</strong> Use slow shutter for silky water effect. Bring waterproof shoes — the approach is wet.</div><div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div></div>
    <div class="selfie-card" data-cktags="view" data-ckname="moila top"><div class="sc-top"><div class="sc-emoji bg-blue"></div><div class="sc-info"><div class="sc-name">Moila Top — 2,750m</div><div class="sc-tags"><span class="sc-tag tag-view">Alpine Meadow</span><span class="sc-tag tag-popular">360 Himalaya</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.8</span><span class="sc-reviews">(1,800+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> ~8 km from Chakrata</div></div></div><div class="sc-desc">The high-altitude meadow offers unmatched 360 views of the entire Himalayan range. Wide open meadow sky shots are unlike any other viewpoint in the region.</div><div class="sc-tip"><strong>Pro Tip:</strong> Afternoon clouds rolling in from valleys create dramatic moody landscape shots.</div><div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div></div>
    <div class="selfie-card" data-cktags="view" data-ckname="lokhandi snow point"><div class="sc-top"><div class="sc-emoji bg-purple"></div><div class="sc-info"><div class="sc-name">Lokhandi Snow Point</div><div class="sc-tags"><span class="sc-tag tag-popular">Winter Snowfall</span><span class="sc-tag tag-view">Himalayan View</span></div><div class="sc-rating-row"><span class="sc-stars"> 4.6</span><span class="sc-reviews">(720+)</span><span class="sc-verified"> Verified</span></div><div class="sc-loc"> Near Chakrata · Seasonal</div></div></div><div class="sc-desc">Go-to snow spot near Chakrata in winter months (Dec-Feb). Snow-covered landscape with Himalayan views — perfect for first-snow photos. Much less crowded than Mussoorie or Shimla snow points.</div><div class="sc-tip"><strong>Pro Tip:</strong> After fresh snowfall — snow-covered trees with blue sky = iconic winter shots.</div><div class="sc-actions"><button class="action-btn btn-selfie-primary"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div></div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-food': String.raw`
<div class="screen" id="screen-chakrata-food">
  <div class="list-header" style="background:linear-gradient(135deg,#b91c1c 0%,#dc2626 60%,#f87171 100%)">
    <div class="back-row"><button class="back-btn" onclick="goTo('chakrata-home')">Back</button><span class="breadcrumb">Chakrata / Food</span></div>
    <div class="list-header-title"> Food Guide</div>
    <div class="list-header-sub">What to eat & where in Chakrata</div>
    <div class="list-header-emoji"></div>
  </div>
  <div style="padding:12px 16px;margin-top:-20px;background:#fff3f3;border-radius:20px 20px 0 0">
    <div style="font-size:13px;font-weight:700;color:#b91c1c;margin-bottom:10px"> MUST TRY — JAUNSARI DISHES</div>
    <div style="display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px">
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Siddu</div><div style="font-size:10px;color:#888">Steamed bread</div></div>
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Marsha Roti</div><div style="font-size:10px;color:#888">Buckwheat</div></div>
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Chha Gosht</div><div style="font-size:10px;color:#888">Lamb in yogurt</div></div>
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Rhododendron</div><div style="font-size:10px;color:#888">Local juice</div></div>
    </div>
  </div>
  <div class="sticky-bar" style="margin-top:0;border-radius:0">
    <div class="search-row"><span></span><input type="text" placeholder="Search food, cafes..." oninput="filterCkFood(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip" style="background:#b91c1c;color:#fff;border-color:#b91c1c" onclick="setCkFoodFilter(this,'all')">All (6)</div>
      <div class="filter-chip" onclick="setCkFoodFilter(this,'pahadi')">Pahadi</div>
      <div class="filter-chip" onclick="setCkFoodFilter(this,'cafe')">Cafe</div>
      <div class="filter-chip" onclick="setCkFoodFilter(this,'street')">Street Food</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="ck-food-count" style="color:#b91c1c;font-weight:700">6</span> places</div>
  <div class="cards-list" id="ck-food-cards">
    <div class="temple-card top-pick" data-ckftag="pahadi cafe">
      <div class="top-pick-banner" style="background:#f59e0b"> BEST RATED RESTAURANT IN CHAKRATA</div>
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info"><div class="card-name2">Must Pahadi Cafe & Restro</div><span class="card-type" style="background:#fff3e0;color:#e65100">Pahadi Cafe</span><div class="card-rating-row"><span class="stars"> 5.0</span><span class="review-count">(340+ reviews)</span><span class="verified-badge"> Local Fav</span></div><div class="card-location"> Chowk Bazar, Near Sadar Bazar</div></div></div>
      <div class="card-desc2">Perfectly rated — the best food in Chakrata. Authentic Pahadi cuisine in a cozy mountain setting. Try their Siddu, local thali, and Pahadi chai. Price ₹200–500. Great value for quality and quantity.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b91c1c;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckftag="street pahadi">
      <div class="card-top"><div class="card-emoji-box bg-sky"></div><div class="card-info"><div class="card-name2">Chandana's Special Momos</div><span class="card-type" style="background:#e3f2fd;color:#1565c0">Street Food</span><div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(180+ reviews)</span><span class="verified-badge"> Local Fav</span></div><div class="card-location"> Main Market, Chakrata</div></div></div>
      <div class="card-desc2">Reviewers call it a "must-eat place." Best momos in Chakrata — freshly made, generously filled, with spicy red chutney. Very affordable at ₹50–150. Always has a queue — worth the wait!</div>
      <div class="card-actions"><button class="action-btn" style="background:#b91c1c;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckftag="cafe">
      <div class="card-top"><div class="card-emoji-box bg-teal"></div><div class="card-info"><div class="card-name2">Old Town Cafe & Restaurant</div><span class="card-type" style="background:#e0f7fa;color:#006064">Mountain Cafe</span><div class="card-rating-row"><span class="stars"> 4.3</span><span class="review-count">(120+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Near The Hosteller Chakrata</div></div></div>
      <div class="card-desc2">Scenic cafe with relaxed mountain vibe. Popular with backpackers and solo travellers. Good coffee, snacks, and simple meals. ₹200–400. Great spot to meet fellow travellers.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b91c1c;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckftag="pahadi">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info"><div class="card-name2">Devna Hotel Restaurant</div><span class="card-type" style="background:#e8f5e9;color:#2e7d32">Home Cooked</span><div class="card-rating-row"><span class="stars"> 4.2</span><span class="review-count">(90+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata Town Centre</div></div></div>
      <div class="card-desc2">Home-cooked Pahadi meals — rajma chawal, paneer naan, and local dal. Wholesome food that hits the spot after a day of trekking. Very affordable and filling. The kind of meal you'll remember.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b91c1c;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckftag="pahadi">
      <div class="card-top"><div class="card-emoji-box bg-purple"></div><div class="card-info"><div class="card-name2">Anandpuri Restaurant</div><span class="card-type" style="background:#f3e5f5;color:#7b1fa2">Fine Dining</span><div class="card-rating-row"><span class="stars"> 4.3</span><span class="review-count">(75+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata Town</div></div></div>
      <div class="card-desc2">Chakrata's best fine dining — lavish breakfast, lunch, and dinner spread. Known for quality and variety. Great for families and groups wanting a sit-down meal. Well-presented with attentive service.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b91c1c;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckftag="cafe">
      <div class="card-top"><div class="card-emoji-box" style="background:linear-gradient(135deg,#bbf7d0,#6ee7b7)"></div><div class="card-info"><div class="card-name2">Tiger Fall Aquatic Camps Restaurant</div><span class="card-type" style="background:#e8f5e9;color:#2e7d32">Scenic Cafe</span><div class="card-rating-row"><span class="stars"> 4.0</span><span class="review-count">(60+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Near Tiger Falls · ~20 km</div></div></div>
      <div class="card-desc2">Picturesque restaurant right near Tiger Falls serving simple meals and fast food. Best option for lunch on your Tiger Falls trek day. ₹200–400. Forest surroundings make the meal experience special.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b91c1c;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-stay': String.raw`
<div class="screen" id="screen-chakrata-stay">
  <div class="list-header stay-header">
    <div class="back-row"><button class="back-btn" onclick="goTo('chakrata-home')">Back</button><span class="breadcrumb">Chakrata / Stay</span></div>
    <div class="list-header-title"> Where to Stay</div>
    <div class="list-header-sub">Top rated hotels, resorts & homestays</div>
    <div class="list-header-emoji"></div>
  </div>
  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search hotels, homestays..." oninput="filterCkStay(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip stay-chip-active" onclick="setCkStayFilter(this,'all')">All (8)</div>
      <div class="filter-chip" onclick="setCkStayFilter(this,'hotel')"> Hotels</div>
      <div class="filter-chip" onclick="setCkStayFilter(this,'homestay')"> Homestays</div>
      <div class="filter-chip" onclick="setCkStayFilter(this,'budget')"> Budget</div>
      <div class="filter-chip" onclick="setCkStayFilter(this,'luxury')"> Luxury</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="ck-stay-count" style="color:#0f766e;font-weight:700">8</span> places</div>
  <div class="cards-list" id="ck-stay-cards">
    <div style="font-size:13px;font-weight:700;color:#0f766e;margin-bottom:10px;display:flex;align-items:center;gap:6px"><span></span> Hotels & Resorts</div>
    <div class="stay-card top-pick" data-ckstag="hotel luxury">
      <div class="top-pick-banner" style="background:#047857"> BEST RATED HOTEL IN CHAKRATA</div>
      <div class="card-top"><div class="card-emoji-box bg-teal"></div><div class="card-info"><div class="card-name2">The Hosteller Chakrata</div><span class="card-type stay-type-hotel">Boutique Hotel + Hostel</span><div class="price-badge mid">₹3,000+ / night</div><div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(165 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata Town · Central</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Free WiFi</span><span class="amenity"> Common Room</span><span class="amenity"> Cafe</span><span class="amenity"> Backpacker Friendly</span></div>
      <div class="card-desc2">Highest rated property in Chakrata — The Hosteller brand, trusted across India. Perfect mix of hotel comfort and hostel social vibe. Great for solo travellers, couples, and groups. Dorm beds also available from ₹600.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="stay-card" data-ckstag="hotel luxury">
      <div class="card-top"><div class="card-emoji-box bg-blue"></div><div class="card-info"><div class="card-name2">Tree House Tiger Fall Eco Resort</div><span class="card-type stay-type-hotel">Luxury Eco Resort</span><div class="price-badge luxury">₹12,000+ / night</div><div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(10 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Near Tiger Falls · Forest Setting</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Forest Location</span><span class="amenity"> Eco Stay</span><span class="amenity"> Meals Included</span></div>
      <div class="card-desc2">Unique luxury treehouse experience right near Tiger Falls. Wake up surrounded by forest canopy — a one-of-a-kind Chakrata stay. Perfect for honeymoons and special occasions. Very limited rooms — book early.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="stay-card" data-ckstag="hotel mid">
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info"><div class="card-name2">Oxygen Resort Chakrata</div><span class="card-type stay-type-hotel">Mountain Resort</span><div class="price-badge mid">₹5,000+ / night</div><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(11 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata · Valley View</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Valley View</span><span class="amenity"> Restaurant</span><span class="amenity"> WiFi</span></div>
      <div class="card-desc2">Well-rated resort with stunning valley views. Clean, modern rooms with mountain atmosphere. Great restaurant serving Pahadi and Indian food. Perfect for families wanting comfort in nature.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div style="font-size:13px;font-weight:700;color:#0f766e;margin:16px 0 10px;display:flex;align-items:center;gap:6px"><span></span> Homestays</div>
    <div class="stay-card top-pick" data-ckstag="homestay luxury">
      <div class="top-pick-banner" style="background:#22c55e"> PERFECT RATED HOMESTAY</div>
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info"><div class="card-name2">Mohana House Home Stay</div><span class="card-type stay-type-homestay">Boutique Homestay</span><div class="price-badge luxury">₹3,990+ / night</div><div class="card-rating-row"><span class="stars"> 5.0</span><span class="review-count">(4 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Mohana Village · Quiet Hills</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Mountain View</span><span class="amenity"> Home Meals</span><span class="amenity"> WiFi</span><span class="amenity"> Nature</span></div>
      <div class="card-desc2">Perfect-rated boutique homestay in the Mohana village area. Warm personal hosting, home-cooked meals, and genuine Jaunsari hospitality. A completely authentic Himalayan village stay experience.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="stay-card" data-ckstag="homestay mid">
      <div class="card-top"><div class="card-emoji-box bg-sky"></div><div class="card-info"><div class="card-name2">Pinaceae Resort</div><span class="card-type stay-type-homestay">Nature Homestay</span><div class="price-badge mid">₹2,500+ / night</div><div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(144 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata · Forest Setting</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Pine Forest</span><span class="amenity"> Meals</span><span class="amenity"> Bonfire</span></div>
      <div class="card-desc2">Highly rated nature homestay surrounded by pine forest. Bonfire evenings, nature walks, and peaceful mountain atmosphere. One of the best value stays in Chakrata with excellent reviews.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="stay-card" data-ckstag="homestay mid">
      <div class="card-top"><div class="card-emoji-box" style="background:linear-gradient(135deg,#d1fae5,#a7f3d0)"></div><div class="card-info"><div class="card-name2">Sunlight HomeStay Mohana</div><span class="card-type stay-type-homestay">Village Homestay</span><div class="price-badge mid">₹2,000+ / night</div><div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(54 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Mohana Village · ~5 km</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Sunrise View</span><span class="amenity"> Home Meals</span><span class="amenity"> WiFi</span></div>
      <div class="card-desc2">Highly rated village homestay with sunrise views of the Himalayas. Authentic rural Jaunsari experience — wake up to mountain views, eat home-cooked meals, and explore the village on foot.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="stay-card" data-ckstag="homestay budget">
      <div class="card-top"><div class="card-emoji-box bg-gold"></div><div class="card-info"><div class="card-name2">Kanasar Homestay</div><span class="card-type stay-type-homestay">Meadow Homestay</span><div class="price-badge budget">₹1,600+ / night</div><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(99 reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Kanasar Meadows · ~25 km</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Meadow Views</span><span class="amenity"> Meals</span><span class="amenity"> Deodar Forest</span></div>
      <div class="card-desc2">Budget-friendly homestay right in the Kanasar meadow area — wake up to flower meadows and deodar forest. Best base for exploring Kanasar and nearby Budher Caves. Very affordable at ₹1,600/night.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="stay-card" data-ckstag="homestay budget">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info"><div class="card-name2">Panchvati Eco Homestay</div><span class="card-type stay-type-homestay">Eco Homestay</span><div class="price-badge budget">₹1,500+ / night</div><div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(60+ reviews)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata · Eco Friendly</div></div></div>
      <div class="amenity-row" style="padding:0 14px 10px"><span class="amenity"> Eco Stay</span><span class="amenity"> Organic Food</span><span class="amenity"> Trek Base</span></div>
      <div class="card-desc2">Eco-friendly homestay with organic home-grown food. A sustainable travel choice — the host family uses rainwater harvesting and solar energy. Great base for trekkers heading to Moila Top and Tiger Falls.</div>
      <div class="card-actions"><button class="action-btn btn-stay-primary"> Location</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-hidden': String.raw`
<div class="screen" id="screen-chakrata-hidden">
  <div class="list-header" style="background:linear-gradient(135deg,#78350f 0%,#92400e 50%,#b45309 100%)">
    <div class="back-row"><button class="back-btn" onclick="goTo('chakrata-home')">Back</button><span class="breadcrumb">Chakrata / Hidden Gems</span></div>
    <div class="list-header-title"> Hidden Gems</div>
    <div class="list-header-sub">Secret spots only locals know in Chakrata</div>
    <div class="list-header-emoji"></div>
  </div>
  <div class="sticky-bar">
    <div class="search-row"><span></span><input type="text" placeholder="Search hidden gems..." oninput="filterCkHidden(this.value)"/></div>
    <div class="filter-row">
      <div class="filter-chip" style="background:#78350f;color:#fff;border-color:#78350f" onclick="setCkHiddenFilter(this,'all')">All (5)</div>
      <div class="filter-chip" onclick="setCkHiddenFilter(this,'viewpoint')">Viewpoints</div>
      <div class="filter-chip" onclick="setCkHiddenFilter(this,'waterfall')">Waterfalls</div>
      <div class="filter-chip" onclick="setCkHiddenFilter(this,'nature')">Nature</div>
      <div class="filter-chip" onclick="setCkHiddenFilter(this,'culture')">Culture</div>
    </div>
  </div>
  <div class="count-bar">Showing <span id="ck-hidden-count" style="color:#78350f;font-weight:700">5</span> hidden gems</div>
  <div class="cards-list" id="ck-hidden-cards">
    <div class="temple-card top-pick" data-ckhtag="viewpoint">
      <div class="top-pick-banner" style="background:#b45309"> UTTARAKHAND'S BEST KEPT SECRET</div>
      <div class="card-top"><div class="card-emoji-box bg-gold"></div><div class="card-info"><div class="card-name2">Bairat Khai Viewpoint</div><span class="card-type" style="background:#fff8e1;color:#f57f17">Offbeat Viewpoint</span><div class="card-rating-row"><span class="stars"> 4.8</span><span class="review-count">(380+ visitors)</span><span class="verified-badge"> Verified Local</span></div><div class="card-location"> Near Chakrata · Short Drive + Walk</div></div></div>
      <div class="card-desc2">Uttarakhand's most underrated viewpoint — unobstructed 180 panorama of snow-capped Himalayan peaks and deep forest valleys. Almost zero tourists come here. No entry fee, no crowds, no noise. Just you, the mountains, and silence. This is what Chakrata is all about.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b45309;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckhtag="waterfall">
      <div class="card-top"><div class="card-emoji-box bg-sky"></div><div class="card-info"><div class="card-name2">Kimona Falls</div><span class="card-type" style="background:#e3f2fd;color:#1565c0">Hidden Waterfall</span><div class="card-rating-row"><span class="stars"> 4.7</span><span class="review-count">(280+ visitors)</span><span class="verified-badge"> Verified Local</span></div><div class="card-location"> Near Chakrata · Forest Hike Required</div></div></div>
      <div class="card-desc2">A pristine waterfall hidden deep in Chakrata's forest — only locals know about this one. Rocky approach, lush green canopy overhead, and the fall cascading into a natural pool. The kind of place that feels like a secret gift.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b45309;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckhtag="waterfall">
      <div class="card-top"><div class="card-emoji-box bg-blue"></div><div class="card-info"><div class="card-name2">Moigad Fall</div><span class="card-type" style="background:#e3f2fd;color:#1565c0">Secret Waterfall</span><div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(190+ visitors)</span><span class="verified-badge"> Verified Local</span></div><div class="card-location"> Dense Forest Near Chakrata</div></div></div>
      <div class="card-desc2">Hidden in dense forest, Moigad Fall is known only to locals and very few travellers. Pristine beauty and tranquil surroundings — no crowd, no noise. The trek to reach it through the forest is half the experience.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b45309;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckhtag="nature">
      <div class="card-top"><div class="card-emoji-box bg-green"></div><div class="card-info"><div class="card-name2">Kanasar Ancient Deodar Grove</div><span class="card-type" style="background:#e8f5e9;color:#2e7d32">Sacred Forest</span><div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(320+ visitors)</span><span class="verified-badge"> Verified Local</span></div><div class="card-location"> Kanasar · ~25 km</div></div></div>
      <div class="card-desc2">Ancient grove of towering deodar trees — some centuries old — in Kanasar. The silence, the scale, and the filtered morning light through the canopy creates an almost spiritual atmosphere. Called by locals "the place where the forest speaks."</div>
      <div class="card-actions"><button class="action-btn" style="background:#b45309;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckhtag="culture">
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info"><div class="card-name2">Jaunsari Village Homestay Experience</div><span class="card-type" style="background:#fff3e0;color:#e65100">Cultural Hidden Gem</span><div class="card-rating-row"><span class="stars"> 4.9</span><span class="review-count">(Local Secret)</span><span class="verified-badge"> Verified Local</span></div><div class="card-location"> Jaunsar-Bawar Villages · Various</div></div></div>
      <div class="card-desc2">The most unique experience in Chakrata: spend a night in a traditional Jaunsari tribal village. Eat authentic Chha Gosht and Marsha Roti, watch folk music and dance, hear stories of the Pandavas. Something 99% of tourists never get to experience. Ask your homestay host to arrange this.</div>
      <div class="card-actions"><button class="action-btn" style="background:#b45309;color:#fff">Ask Host</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
    'screen-chakrata-market': String.raw`
<div class="screen" id="screen-chakrata-market">
  <div class="list-header" style="background:linear-gradient(135deg,#4c1d95 0%,#6d28d9 50%,#8b5cf6 100%)">
    <div class="back-row"><button class="back-btn" onclick="goTo('chakrata-home')">Back</button><span class="breadcrumb">Chakrata / Local Market</span></div>
    <div class="list-header-title"> Local Market</div>
    <div class="list-header-sub">What to buy & where in Chakrata</div>
    <div class="list-header-emoji"></div>
  </div>
  <div style="padding:12px 16px;margin-top:-20px;background:#faf5ff;border-radius:20px 20px 0 0">
    <div style="font-size:13px;font-weight:700;color:#6d28d9;margin-bottom:10px"> LOCAL PRODUCTS TO BUY</div>
    <div style="display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px">
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Pahadi Honey</div><div style="font-size:10px;color:#888">Pure & raw</div></div>
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Jaunsari Shawls</div><div style="font-size:10px;color:#888">Handwoven</div></div>
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Rhododendron</div><div style="font-size:10px;color:#888">Juice & squash</div></div>
      <div style="flex-shrink:0;text-align:center;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,0.07);min-width:78px"><div style="font-size:26px"></div><div style="font-size:11px;font-weight:700;margin-top:4px">Handicrafts</div><div style="font-size:10px;color:#888">Tribal art</div></div>
    </div>
  </div>
  <div class="sticky-bar" style="margin-top:0;border-radius:0">
    <div class="search-row"><span></span><input type="text" placeholder="Search markets..." oninput="filterCkMarket(this.value)"/></div>
  </div>
  <div class="count-bar">Showing <span id="ck-market-count" style="color:#6d28d9;font-weight:700">3</span> markets</div>
  <div class="cards-list" id="ck-market-cards">
    <div class="temple-card top-pick" data-ckmtag="market">
      <div class="top-pick-banner" style="background:#6d28d9"> MAIN MARKET — START HERE</div>
      <div class="card-top"><div class="card-emoji-box bg-purple"></div><div class="card-info"><div class="card-name2">Chowk Bazar (Main Market)</div><span class="card-type" style="background:#f3e5f5;color:#7b1fa2">Main Market</span><div class="card-rating-row"><span class="stars"> 4.5</span><span class="review-count">(Local Hub)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Chakrata Town Centre</div></div></div>
      <div class="card-desc2">The main market of Chakrata — where locals shop and tourists explore. Vendors selling woolens, local produce, spices, handicrafts, and street food. The Must Pahadi Cafe is right here. Best visited in the morning when vendors are most active.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6d28d9;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckmtag="market">
      <div class="card-top"><div class="card-emoji-box bg-blue"></div><div class="card-info"><div class="card-name2">Sadar Bazaar</div><span class="card-type" style="background:#f3e5f5;color:#7b1fa2">Everyday Market</span><div class="card-rating-row"><span class="stars"> 4.3</span><span class="review-count">(Chakrata Locals)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Near Chowk Bazar</div></div></div>
      <div class="card-desc2">An everyday market where local vendors sell fresh produce, clothing, and goods. Has some good artefact shops where you can find traditional Jaunsari souvenirs and handicrafts. Walk from Chowk Bazar.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6d28d9;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div class="temple-card" data-ckmtag="market">
      <div class="card-top"><div class="card-emoji-box bg-orange"></div><div class="card-info"><div class="card-name2">Lakh Mandal Market</div><span class="card-type" style="background:#f3e5f5;color:#7b1fa2">Temple Market</span><div class="card-rating-row"><span class="stars"> 4.6</span><span class="review-count">(Pilgrims)</span><span class="verified-badge"> Verified</span></div><div class="card-location"> Near Lakhamandal Temple · ~60 km</div></div></div>
      <div class="card-desc2">Small market near the Lakhamandal Temple with traditional souvenirs, prasad, and handicrafts. Opens a world of unique temple-town shopping — pick up Shiva-related items, local honey, and traditional Jaunsari textiles as souvenirs.</div>
      <div class="card-actions"><button class="action-btn" style="background:#6d28d9;color:#fff"> Directions</button><button class="action-btn btn-save-card" onclick="toggleSaveBtn(this)"> Save</button><button class="action-btn btn-share">Share</button></div>
    </div>
    <div style="background:linear-gradient(135deg,#1b4332,#2d6a4f);border-radius:16px;padding:16px;margin-top:4px">
      <div style="color:#fff;font-size:14px;font-weight:700;margin-bottom:8px"> Shopping Tip for Chakrata</div>
      <div style="color:rgba(255,255,255,0.8);font-size:12px;line-height:1.6">Chakrata is not a shopping town — the real charm is its non-commercial nature. The best things to buy are from villagers directly: raw Pahadi honey (₹200-400/jar), handwoven Jaunsari shawls, and local rhododendron juice. Ask your homestay host — they'll connect you with the right people.</div>
    </div>
  </div>
  <div class="nav-spacer"></div>
</div>
`,
  };

  function renderCityScreenTemplates() {
    document.querySelectorAll('[data-city-screen-template]').forEach(placeholder => {
      const markup = CITY_SCREEN_TEMPLATES[placeholder.id];
      if (!markup) {
        console.error(`No template is configured for city screen: ${placeholder.id}`);
        return;
      }

      const template = document.createElement('template');
      template.innerHTML = markup.trim();
      const screen = template.content.firstElementChild;
      if (!screen || screen.id !== placeholder.id || template.content.childElementCount !== 1) {
        console.error(`Invalid template for city screen: ${placeholder.id}`);
        return;
      }
      placeholder.replaceWith(screen);
    });
  }

  let STATE_CITIES = {
    Uttarakhand: [
      { id: 'mussoorie', label: 'Mussoorie' },
      { id: 'chakrata', label: 'Chakrata' }
    ],
    'Uttar Pradesh': [
      { id: 'banaras', label: 'Varanasi (Banaras)' }
    ]
  };
  let selectedCity = '5555';

  function citySlug(cityId = selectedCity) {
    return (CITY_CONTEXT[cityId] && CITY_CONTEXT[cityId].slug) || String(cityId);
  }

  function isMussoorieCity(cityId = selectedCity) {
    const slug = citySlug(cityId).toLowerCase();
    const label = ((CITY_CONTEXT[cityId] && CITY_CONTEXT[cityId].label) || '').toLowerCase();
    return slug === 'mussoorie' || label === 'mussoorie' || cityId === 'mussoorie';
  }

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
      empty.className = 'community-empty-state';
      empty.textContent = 'No questions posted for this city yet. Be the first to ask.';
      container.appendChild(empty);
      return;
    }

    questions.forEach(item => {
      const card = document.createElement('div');
      card.className = 'community-question-card';
      const title = document.createElement('div');
      title.className = 'community-question-text';
      title.textContent = item.question;
      const meta = document.createElement('div');
      meta.className = 'community-question-meta';
      const postedDate = new Date(item.createdAt);
      meta.textContent = Number.isNaN(postedDate.getTime())
        ? `Posted by you · ${CITY_CONTEXT[selectedCity].label}`
        : `Posted by you · ${postedDate.toLocaleString()}`;
      const status = document.createElement('div');
      status.className = 'community-question-status';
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

  function updateLandingCities() {
    const stateSelect = document.getElementById('landing-state-select');
    const citySelect = document.getElementById('landing-city-select');
    if (!stateSelect || !citySelect) {
      console.error('The landing destination selectors are not available.');
      return;
    }

    const cities = STATE_CITIES[stateSelect.value] || [];
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = stateSelect.value ? 'Choose a city' : 'Choose a state first';
    citySelect.replaceChildren(placeholder);
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city.id;
      option.textContent = city.label;
      citySelect.appendChild(option);
    });
    citySelect.disabled = cities.length === 0;
  }

  function syncLandingDestination(cityId) {
    const state = Object.keys(STATE_CITIES).find(stateName =>
      STATE_CITIES[stateName].some(city => city.id === cityId)
    );
    if (!state) {
      console.error(`No state is configured for destination: ${cityId}`);
      return;
    }

    const stateSelect = document.getElementById('landing-state-select');
    const citySelect = document.getElementById('landing-city-select');
    if (!stateSelect || !citySelect) {
      console.error('The landing destination selectors are not available.');
      return;
    }
    stateSelect.value = state;
    updateLandingCities();
    citySelect.value = cityId;
  }

  function submitLandingDestination(event) {
    event.preventDefault();
    const citySelect = document.getElementById('landing-city-select');
    const status = document.getElementById('landing-destination-status');
    if (!citySelect) {
      console.error('The landing city selector is not available.');
      return;
    }
    if (!Object.prototype.hasOwnProperty.call(CITY_CONTEXT, citySelect.value)) {
      if (status) status.textContent = 'Choose a state and city to continue.';
      return;
    }
    if (status) status.textContent = '';
    selectCity(citySelect.value);
  }

  const PROFILE_STORAGE_KEY = 'safar-profile-session-v2';
  const EXPLORE_STORAGE_KEY = 'safar-explore-mode-v1';
  const OTP_TTL_MS = 5 * 60 * 1000;
  let pendingOtpLogin = null;

  // Returns the logged-in traveller saved for this browser tab, or null when nobody is logged in.
  function getSessionProfile() {
    try {
      const saved = sessionStorage.getItem(PROFILE_STORAGE_KEY);
      const profile = saved ? JSON.parse(saved) : null;
      if (profile && typeof profile.name === 'string' && typeof profile.mobile === 'string' &&
          /^[6-9][0-9]{9}$/.test(profile.mobile)) {
        return profile;
      }
    } catch (error) {
      console.error('Could not read the session profile.', error);
    }
    return null;
  }

  function isExploreMode() {
    try {
      return sessionStorage.getItem(EXPLORE_STORAGE_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function setExploreMode(enabled) {
    try {
      if (enabled) sessionStorage.setItem(EXPLORE_STORAGE_KEY, '1');
      else sessionStorage.removeItem(EXPLORE_STORAGE_KEY);
    } catch (error) {
      console.error('Could not update explore mode.', error);
    }
  }

  function canUseApp() {
    return !!getSessionProfile() || isExploreMode();
  }

  function getFirstName(profile) {
    return profile ? profile.name.trim().split(/\s+/)[0] : '';
  }

  function generateOtpCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  function maskMobile(mobile) {
    return `******${mobile.slice(-4)}`;
  }

  function showLoginStep(step) {
    const details = document.getElementById('wl-step-details');
    const otpStep = document.getElementById('wl-step-otp');
    const title = document.getElementById('wl-form-title');
    const sub = document.getElementById('wl-panel-sub');
    if (!details || !otpStep) return;

    const showOtp = step === 'otp';
    details.hidden = showOtp;
    otpStep.hidden = !showOtp;
    if (title) title.textContent = showOtp ? 'Verify OTP' : 'Start your journey';
    if (sub) {
      sub.textContent = showOtp
        ? 'Enter the 6-digit code to finish signing in.'
        : 'Sign in with your name and mobile, or explore as a guest.';
    }
  }

  function clearLoginFormState() {
    const form = document.getElementById('wl-login-form');
    if (form) {
      form.reset();
      form.querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
    }
    const phoneBox = document.querySelector('#wl-login-form .wl-phone');
    if (phoneBox) phoneBox.dataset.invalid = 'false';
    ['wl-form-status', 'wl-otp-status'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
    const demo = document.getElementById('wl-demo-otp');
    if (demo) demo.hidden = true;
    const demoCode = document.getElementById('wl-demo-otp-code');
    if (demoCode) demoCode.textContent = '';
    const sent = document.getElementById('wl-otp-sent');
    if (sent) sent.textContent = '';
    const submit = document.getElementById('wl-submit');
    if (submit) {
      submit.disabled = false;
      submit.textContent = 'Send OTP';
    }
    const verify = document.getElementById('wl-verify');
    if (verify) {
      verify.disabled = false;
      verify.textContent = 'Verify & continue';
    }
    pendingOtpLogin = null;
    showLoginStep('details');
  }

  function issueOtp(name, mobile) {
    const code = generateOtpCode();
    pendingOtpLogin = {
      name,
      mobile,
      code,
      expiresAt: Date.now() + OTP_TTL_MS
    };

    const sent = document.getElementById('wl-otp-sent');
    if (sent) sent.textContent = `OTP sent to +91 ${maskMobile(mobile)}`;

    const demo = document.getElementById('wl-demo-otp');
    const demoCode = document.getElementById('wl-demo-otp-code');
    if (demo && demoCode) {
      demoCode.textContent = code;
      demo.hidden = false;
    }

    const otpStatus = document.getElementById('wl-otp-status');
    if (otpStatus) otpStatus.textContent = '';
    const otpInput = document.getElementById('wl-otp');
    if (otpInput) {
      otpInput.value = '';
      otpInput.removeAttribute('aria-invalid');
    }
    showLoginStep('otp');
    if (otpInput) otpInput.focus();
  }

  function validateLoginDetails() {
    const nameInput = document.getElementById('wl-name');
    const mobileInput = document.getElementById('wl-mobile');
    const status = document.getElementById('wl-form-status');
    if (!nameInput || !mobileInput || !status) return null;

    const name = nameInput.value.trim().replace(/\s+/g, ' ');
    const mobile = mobileInput.value.trim();
    const checks = [
      { input: nameInput, ok: name.length >= 2, message: 'Enter your name so we can say hello.' },
      { input: mobileInput, ok: /^[6-9][0-9]{9}$/.test(mobile), message: 'Enter a 10-digit mobile number that starts with 6, 7, 8 or 9.' }
    ];

    checks.forEach(check => {
      if (check.ok) check.input.removeAttribute('aria-invalid');
      else check.input.setAttribute('aria-invalid', 'true');
    });
    const phoneBox = mobileInput.closest('.wl-phone');
    if (phoneBox) phoneBox.dataset.invalid = checks[1].ok ? 'false' : 'true';

    const firstProblem = checks.find(check => !check.ok);
    if (firstProblem) {
      status.textContent = firstProblem.message;
      firstProblem.input.focus();
      return null;
    }

    status.textContent = '';
    return { name, mobile };
  }

  //  LOGIN (welcome page) — name + mobile, then OTP 
  function submitLogin(event) {
    event.preventDefault();
    const otpStep = document.getElementById('wl-step-otp');
    if (otpStep && !otpStep.hidden) {
      verifyOtpLogin();
      return;
    }

    const details = validateLoginDetails();
    if (!details) return;

    const button = document.getElementById('wl-submit');
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending OTP…';
    }
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      issueOtp(details.name, details.mobile);
      if (button) {
        button.disabled = false;
        button.textContent = 'Send OTP';
      }
    }, reduceMotion ? 0 : 450);
  }

  function verifyOtpLogin() {
    const otpInput = document.getElementById('wl-otp');
    const status = document.getElementById('wl-otp-status');
    const button = document.getElementById('wl-verify');
    if (!otpInput || !status) return;

    if (!pendingOtpLogin) {
      status.textContent = 'Request a new OTP to continue.';
      showLoginStep('details');
      return;
    }

    if (Date.now() > pendingOtpLogin.expiresAt) {
      status.textContent = 'OTP expired. Tap Resend OTP for a new code.';
      otpInput.setAttribute('aria-invalid', 'true');
      return;
    }

    const otp = otpInput.value.trim();
    if (!/^[0-9]{6}$/.test(otp)) {
      status.textContent = 'Enter the 6-digit OTP.';
      otpInput.setAttribute('aria-invalid', 'true');
      otpInput.focus();
      return;
    }

    if (otp !== pendingOtpLogin.code) {
      status.textContent = 'Incorrect OTP. Check the demo code and try again.';
      otpInput.setAttribute('aria-invalid', 'true');
      otpInput.focus();
      return;
    }

    otpInput.removeAttribute('aria-invalid');
    const profile = {
      name: pendingOtpLogin.name,
      mobile: pendingOtpLogin.mobile,
      verified: true
    };

    try {
      sessionStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      setExploreMode(false);
    } catch (error) {
      console.error('Could not save the session profile.', error);
      status.textContent = 'We could not save your details in this browser. Allow site storage and try again.';
      return;
    }

    status.textContent = '';
    if (button) {
      button.disabled = true;
      button.textContent = `Welcome, ${getFirstName(profile)}!`;
    }
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      clearLoginFormState();
      goTo('city');
    }, reduceMotion ? 0 : 700);
  }

  function resendOtp() {
    if (!pendingOtpLogin) {
      showLoginStep('details');
      return;
    }
    const status = document.getElementById('wl-otp-status');
    issueOtp(pendingOtpLogin.name, pendingOtpLogin.mobile);
    if (status) status.textContent = 'A new demo OTP is ready.';
  }

  function backToLoginDetails() {
    pendingOtpLogin = null;
    const otpStatus = document.getElementById('wl-otp-status');
    if (otpStatus) otpStatus.textContent = '';
    const demo = document.getElementById('wl-demo-otp');
    if (demo) demo.hidden = true;
    showLoginStep('details');
    const nameInput = document.getElementById('wl-name');
    if (nameInput) nameInput.focus();
  }

  function enterExploreMode() {
    setExploreMode(true);
    clearLoginFormState();
    goTo('city');
  }

  function handleLandingAuth() {
    if (getSessionProfile()) logOut();
    else {
      clearLoginFormState();
      goTo('welcome');
    }
  }

  function logOut() {
    try {
      sessionStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch (error) {
      console.error('Could not clear the session profile.', error);
    }
    setExploreMode(false);
    clearLoginFormState();
    goTo('welcome');
  }

  //  CHOOSE-CITY PAGE + PROFILE PAGE (personalised from the logged-in profile) 
  function renderCityGreeting() {
    const profile = getSessionProfile();
    const first = getFirstName(profile);
    const heading = document.getElementById('landing-heading');
    const chip = document.getElementById('landing-user');
    const modeChip = document.getElementById('landing-mode-chip');
    const authBtn = document.getElementById('landing-auth-btn');

    if (heading) {
      heading.textContent = first
        ? `Where to next, ${first}?`
        : 'Where would you like to go?';
    }
    if (chip) chip.textContent = first ? `Hi, ${first}` : (isExploreMode() ? 'Exploring as guest' : '');
    if (modeChip) modeChip.hidden = !(!profile && isExploreMode());
    if (authBtn) {
      authBtn.textContent = profile ? 'Log out' : 'Log in';
      authBtn.setAttribute('aria-label', profile ? 'Log out' : 'Log in');
    }
  }

  function renderProfile() {
    const profile = getSessionProfile();
    const title = document.getElementById('profile-welcome-title');
    const copy = document.getElementById('profile-welcome-copy');
    const subtitle = document.getElementById('profile-subtitle');
    const details = document.getElementById('profile-welcome-details');
    const avatar = document.getElementById('profile-avatar');
    const primaryBtn = document.getElementById('profile-primary-btn');
    const authBtn = document.getElementById('profile-auth-btn');
    if (!title || !details || !avatar || !primaryBtn || !authBtn) return;

    if (profile) {
      const first = getFirstName(profile);
      title.textContent = `Hi, ${first}`;
      if (copy) copy.textContent = 'Your mobile is verified for this browser tab. Ready for your next trip?';
      if (subtitle) subtitle.textContent = 'Signed-in details stay in this browser tab only.';
      avatar.textContent = first.charAt(0).toUpperCase();
      const lines = [
        profile.name,
        `+91 ${profile.mobile}`,
        'Mobile verified with OTP'
      ].map(text => {
        const line = document.createElement('div');
        line.textContent = text;
        return line;
      });
      details.replaceChildren(...lines);
      primaryBtn.textContent = 'Choose another city';
      primaryBtn.onclick = () => goTo('city');
      authBtn.textContent = 'Log out';
      authBtn.onclick = () => logOut();
      authBtn.hidden = false;
      return;
    }

    title.textContent = 'Exploring as a guest';
    if (copy) copy.textContent = 'You can browse cities and plans without an account. Sign in with OTP anytime to personalise Safar.';
    if (subtitle) subtitle.textContent = 'Explore mode is on — login is optional.';
    avatar.textContent = 'E';
    details.replaceChildren();
    primaryBtn.textContent = 'Log in with OTP';
    primaryBtn.onclick = () => {
      clearLoginFormState();
      goTo('welcome');
    };
    authBtn.textContent = 'Keep exploring';
    authBtn.onclick = () => goTo('city');
    authBtn.hidden = false;
  }

  //  NAVIGATION 
  function goTo(screen) {
    // Welcome is always allowed. Other screens need login or Explore mode.
    if (screen !== 'welcome' && !canUseApp()) screen = 'welcome';
    let target = document.getElementById('screen-' + screen);
    if (!target) return;
    // Legacy category routes (e.g. 5555-temples) redirect to parent screens.
    if (target.dataset.redirectTo) {
      const redirectScreen = target.dataset.redirectTo;
      const redirectFilter = target.dataset.redirectFilter || 'all';
      const redirected = document.getElementById('screen-' + redirectScreen);
      if (redirected) {
        screen = redirectScreen;
        target = redirected;
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        target.classList.add('active');
        if (redirectFilter && redirectFilter !== 'all' && typeof window.setContentFilter === 'function') {
          const chip = [...target.querySelectorAll('.filter-chip')].find(btn =>
            (btn.getAttribute('onclick') || '').includes(`'${redirectFilter}'`) ||
            (btn.getAttribute('onclick') || '').includes(`"${redirectFilter}"`)
          );
          if (chip) {
            const parts = redirectScreen.split('-');
            const cityId = parts[0];
            const categoryType = parts.slice(1).join('-');
            window.setContentFilter(chip, cityId, categoryType, redirectFilter);
          }
        }
        document.title = 'Safar';
        window.scrollTo(0, 0);
        updateNav(screen);
        return;
      }
    }
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    target.classList.add('active');
    if (screen === 'map' || screen === 'community') updateSharedCityContent();
    if (screen === 'profile') renderProfile();
    if (screen === 'city') renderCityGreeting();
    document.title = 'Safar';
    window.scrollTo(0,0);
    updateNav(screen);
  }

  function updateNav(screen) {
    const map = {
      home:'explore', temples:'explore', selfie:'explore', hidden:'explore', treks:'explore', market:'explore', food:'explore', stay:'explore',
      plan:'plan', community:'community', map:'map', profile:'profile', city:'explore', welcome:'explore',
      'chakrata-home':'explore', 'chakrata-temples':'explore', 'chakrata-treks':'explore', 'chakrata-selfie':'explore', 'chakrata-food':'explore', 'chakrata-stay':'explore', 'chakrata-hidden':'explore', 'chakrata-market':'explore',
      'chakrata-visit':'explore', 'mussoorie-visit':'explore',
      'banaras-home':'explore', 'banaras-visit':'explore', 'banaras-ghats':'explore', 'banaras-temples':'explore', 'banaras-walks':'explore', 'banaras-food':'explore', 'banaras-market':'explore', 'banaras-stay':'explore', 'banaras-treks':'explore', 'banaras-hidden':'explore', 'banaras-selfie':'explore'
    };
    let active = map[screen];
    if (!active) {
      if (/-home$/.test(screen) || Object.prototype.hasOwnProperty.call(CITY_CONTEXT, String(screen).split('-')[0])) {
        active = ['plan', 'map', 'community', 'profile', 'welcome', 'city'].includes(screen) ? screen : 'explore';
      }
      if (!active && (screen.includes('-') || Object.keys(CITY_CONTEXT).some(id => screen === id || screen.startsWith(id + '-')))) {
        active = 'explore';
      }
      active = active || 'explore';
    }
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

  //  CITY SELECT 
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
    syncLandingDestination(city);
    const planSelect = document.getElementById('plan-city-select');
    if (planSelect) planSelect.value = city;
    const planBreadcrumb = document.getElementById('plan-city-breadcrumb');
    const resultCity = document.getElementById('plan-result-city');
    if (planBreadcrumb) planBreadcrumb.textContent = CITY_CONTEXT[city].label;
    if (resultCity) resultCity.textContent = CITY_CONTEXT[city].label;
    updateSharedCityContent();
    return true;
  }

  function cityHomeRoute(city) {
    if (CONTENT_MODE || document.getElementById(`screen-${city}-home`)) return `${city}-home`;
    if (city === 'chakrata') return 'chakrata-home';
    if (city === 'banaras') return 'banaras-home';
    return 'home';
  }

  function goToSelectedCity() {
    goTo(cityHomeRoute(selectedCity));
  }

  function selectCity(city) {
    if (!setSelectedCity(city)) return;
    resetPlan();
    goTo(cityHomeRoute(city));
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
      filters:[['all','All Ghats'],['landmark','Landmarks'],['cremation','Cremation']],
      items:BANARAS_GHATS.map(name => {
        const cremation = BANARAS_CREMATION_GHATS.has(name);
        const landmark = BANARAS_LANDMARK_GHATS.has(name);
        return {
          name,
          icon:cremation ? '' : '',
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
      ]
    }
  ];

  function renderBanarasScreens() {
    const home = document.getElementById('screen-banaras-home');
    if (!home) return;
    const categoryTiles = ['food', 'stay', 'market', 'visit'].map(categoryId => {
      const category = BANARAS_CATEGORIES.find(item => item.id === categoryId);
      return `<div class="cat-item cat-${category.id}" onclick="goTo('banaras-${category.id}')"><div class="cat-icon">${category.icon}</div><span class="cat-label">${category.title}</span></div>`;
    }).join('');
    const highlights = BANARAS_CATEGORIES.find(category => category.id === 'visit').items
      .map(place => `<div class="place-card" data-moods="${place.moods}" onclick="goTo('banaras-visit')"><div class="card-img bg-orange">${place.icon}<span class="card-badge">Explore</span></div><div class="card-body"><div class="card-name">${place.name}</div><div class="card-meta"><span class="card-rating">${place.rating}</span></div><span class="card-tag">${place.type}</span></div></div>`)
      .join('');
    const moodFilters = `<div class="section" style="padding-top:18px"><div class="section-header"><span class="section-title">Explore by Mood</span></div><div class="mood-scroll">
      <div class="mood-chip active" onclick="setMood(this,'all')"> All</div>
      <div class="mood-chip" onclick="setMood(this,'adventure')"> Adventure</div>
      <div class="mood-chip" onclick="setMood(this,'relaxing')"> Relaxing</div>
      <div class="mood-chip" onclick="setMood(this,'budget')"> Budget</div>
      <div class="mood-chip" onclick="setMood(this,'family')"> Family</div>
      <div class="mood-chip" onclick="setMood(this,'religious')"> Religious</div>
      <div class="mood-chip" onclick="setMood(this,'photography')"> Photography</div>
    </div></div>`;
    home.innerHTML = `
      <div class="hero" style="background:linear-gradient(135deg,#7c2d12,#c2410c,#f59e0b)">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="top-bar">
            <div class="app-logo"><div class="logo-icon"></div><div><div class="app-name">Safar</div><div class="app-tagline">Travel like you know someone there.</div></div></div>
            <button onclick="goTo('city')" style="background:rgba(255,255,255,0.15);color:#fff;border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer"> Cities</button>
          </div>
          <div class="hero-title">Banaras-Kashi-Varanasi</div>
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
      </div><div class="nav-spacer"></div>`;

    BANARAS_CATEGORIES.forEach(category => {
      const screen = document.createElement('div');
      screen.className = 'screen';
      screen.id = `screen-banaras-${category.id}`;
      const filters = category.filters.map(([type, label], index) =>
        `<button type="button" class="filter-chip" ${index === 0 ? 'style="background:#9a3412;color:#fff;border-color:#9a3412"' : ''} onclick="setBanarasFilter(this,'${category.id}','${type}')">${label}</button>`
      ).join('');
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
        <div class="count-bar">Showing <span id="banaras-${category.id}-count" style="color:#9a3412;font-weight:700">${category.items.length}</span> places</div>
        <div class="cards-list" id="banaras-${category.id}-cards">${cards}</div><div class="nav-spacer"></div>`;
      document.body.insertBefore(screen, document.getElementById('screen-chakrata-home'));
    });
  }

  const banarasFilters = Object.create(null);

  const MUST_VISIT_CATEGORIES = [
    { id: 'selfie', label: 'Selfie Spots' },
    { id: 'hidden', label: 'Hidden Gems' },
    { id: 'treks', label: 'Treks' },
    { id: 'temples', label: 'Temples' }
  ];
  const MUST_VISIT_CITY_GUIDES = {
    mussoorie: {
      label: 'Mussoorie',
      backRoute: 'home',
      sourceUrl: 'https://uttarakhandtourism.gov.in/destination/mussoorie',
      sourceLabel: 'Official Mussoorie tourism guide',
      sources: {
        selfie: ['#screen-selfie > .featured-card', '#selfie-cards .selfie-card'],
        hidden: ['#hidden-cards .temple-card'],
        treks: ['#trek-cards .temple-card'],
        temples: ['#temple-cards .temple-card']
      }
    },
    chakrata: {
      label: 'Chakrata',
      backRoute: 'chakrata-home',
      sourceUrl: 'https://uttarakhandtourism.gov.in/destination/chakrata',
      sourceLabel: 'Official Chakrata tourism guide',
      sources: {
        selfie: ['#screen-chakrata-selfie .featured-card', '#ck-selfie-cards .selfie-card'],
        hidden: ['#ck-hidden-cards .temple-card'],
        treks: ['#ck-trek-cards .temple-card'],
        temples: ['#ck-temple-cards .temple-card']
      }
    }
  };
  const mustVisitFilters = Object.create(null);

  function renderMustVisitScreens() {
    Object.entries(MUST_VISIT_CITY_GUIDES).forEach(([city, guide]) => {
      const screen = document.getElementById(`screen-${city}-visit`);
      if (!screen) {
        console.error(`The Must Visit screen is not available for ${guide.label}.`);
        return;
      }

      const filterButtons = MUST_VISIT_CATEGORIES.map(category =>
        `<button type="button" class="filter-chip"
          data-filter="${category.id}" aria-pressed="false"
          onclick="setMustVisitFilter(this,'${city}','${category.id}')">${category.label}</button>`
      ).join('');
      screen.innerHTML = `
        <div class="list-header must-visit-header">
          <div class="back-row">
            <button type="button" class="back-btn" onclick="goTo('${guide.backRoute}')">Back</button>
            <span class="breadcrumb">${guide.label} / Must Visit</span>
          </div>
          <div class="list-header-title">Must Visit</div>
          <div class="list-header-sub">Viewpoints, nature trails, waterfalls and places of worship</div>
        </div>
        <div class="sticky-bar">
          <div class="search-row"><span aria-hidden="true"></span>
            <input type="search" placeholder="Search must visit..." aria-label="Search ${guide.label} must-visit places"
              oninput="filterMustVisit('${city}',this.value)"/>
          </div>
          <div class="filter-row" role="group" aria-label="Filter ${guide.label} must-visit places">
            <button type="button" class="filter-chip must-visit-chip-active" data-filter="all" aria-pressed="true"
              onclick="setMustVisitFilter(this,'${city}','all')">All</button>
            ${filterButtons}
          </div>
        </div>
        <div class="count-bar">Showing <span id="${city}-must-visit-count">0</span> places</div>
        <p class="must-visit-source-note">Explore recommendations from the existing destination guides. Some places are outside town; check route access, weather and local guidance before travelling.
          <a href="${guide.sourceUrl}" target="_blank" rel="noopener noreferrer">${guide.sourceLabel} ↗</a>
        </p>
        <div class="cards-list" id="${city}-must-visit-cards"></div>
        <div class="nav-spacer"></div>`;

      const cards = screen.querySelector(`#${city}-must-visit-cards`);
      MUST_VISIT_CATEGORIES.forEach(category => {
        guide.sources[category.id].forEach(selector => {
          document.querySelectorAll(selector).forEach(sourceCard => {
            const card = sourceCard.cloneNode(true);
            card.classList.add('must-visit-place-card');
            card.dataset.mustVisitCategory = category.id;
            cards.appendChild(card);
          });
        });
      });

      mustVisitFilters[city] = 'all';
      filterMustVisit(city);
    });
  }

  function setMustVisitFilter(button, city, filter) {
    const filterRow = button.closest('.filter-row');
    if (!filterRow || !Object.prototype.hasOwnProperty.call(MUST_VISIT_CITY_GUIDES, city)) return;
    filterRow.querySelectorAll('.filter-chip').forEach(chip => {
      const isActive = chip === button;
      chip.classList.toggle('must-visit-chip-active', isActive);
      chip.setAttribute('aria-pressed', String(isActive));
    });
    mustVisitFilters[city] = filter;
    filterMustVisit(city);
  }

  function filterMustVisit(city, query) {
    const screen = document.getElementById(`screen-${city}-visit`);
    if (!screen) return;
    const input = screen.querySelector('.search-row input');
    const search = (query === undefined ? input.value : query).trim().toLowerCase();
    const filter = mustVisitFilters[city] || 'all';
    let visible = 0;

    screen.querySelectorAll('.must-visit-place-card').forEach(card => {
      const matchesCategory = filter === 'all' || card.dataset.mustVisitCategory === filter;
      const matchesSearch = !search || card.textContent.toLowerCase().includes(search);
      card.style.display = matchesCategory && matchesSearch ? '' : 'none';
      if (matchesCategory && matchesSearch) visible++;
    });
    screen.querySelector(`#${city}-must-visit-count`).textContent = visible;
  }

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

  //  HOME 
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

  function homeSearchScreensFor(city) {
    if (CONTENT_MODE) {
      return Array.from(document.querySelectorAll(`[id^="screen-${city}-"]`))
        .map(screen => screen.id)
        .filter(id => id !== `screen-${city}-home`);
    }
    return HOME_SEARCH_SCREEN_IDS[city] || [];
  }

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
    homeSearchScreensFor(city).forEach(screenId => {
      const screen = document.getElementById(screenId);
      if (!screen) return;
      const breadcrumb = screen.querySelector('.breadcrumb');
      const category = breadcrumb ? breadcrumb.textContent.split('/').pop().trim() : 'Places';
      screen.querySelectorAll('.temple-card, .selfie-card, .stay-card, .featured-card').forEach(card => {
        if (!card.textContent.toLowerCase().includes(query)) return;
        const name = getCardName(card);
        matches.push({ screenId, route: screenId.replace(/screen-/, ''), category, name });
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
    const isSaved = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', String(!isSaved));
    btn.textContent = isSaved ? 'Save' : 'Saved';
    btn.style.background = isSaved ? 'rgba(255,255,255,0.9)' : '#ffe4e6';
    btn.style.color = isSaved ? '#1a1a2e' : '#e11d48';
  }

  //  TEMPLES 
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

  //  SELFIE 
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

  // 
  // ITINERARY BUILDER
  // 
  let selectedDays = 0, selectedStyle = '';
  let activeItineraryDays = [];
  let PLAN_CITY_LABELS = {
    mussoorie: 'Mussoorie',
    chakrata: 'Chakrata',
    banaras: 'Banaras'
  };
  let PLAN_CATEGORY_ORDER = {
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
    document.querySelectorAll('.day-btn').forEach(b => { b.style.border='2px solid #e3e9ee'; b.style.background='#fff'; b.querySelector('div:last-child').style.color='#7b8791'; });
    el.style.border='2px solid #23b284'; el.style.background='#eaf7f1';
    selectedDays = days; checkReady();
  }
  function selectStyle(el, style) {
    document.querySelectorAll('.style-btn').forEach(b => { b.style.border='2px solid #e3e9ee'; b.style.background='#fff'; });
    el.style.border='2px solid #23b284'; el.style.background='#eaf7f1';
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
    document.querySelectorAll('.day-btn').forEach(b=>{b.style.border='2px solid #e3e9ee';b.style.background='#fff';});
    document.querySelectorAll('.style-btn').forEach(b=>{b.style.border='2px solid #e3e9ee';b.style.background='#fff';});
    document.getElementById('gen-btn').style.opacity='0.4'; document.getElementById('gen-btn').style.pointerEvents='none';
  }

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
      ]
    }
  };

  // Build Day 2 by rotating through remaining highlights
  const day2Base = {
    adventure: [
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
    ]
  };

  const day3Extras = {
    adventure: { time:'Full Day', icon:'', title:'Nag Tibba Base Camp Trek', type:'Trek', rating:' 4.9', dur:'Full Day', dist:'55 km', desc:'The best trek near Mussoorie. Drive to Pantwari village (base camp) and trek through pristine forest to 3,022 m with 360 Himalayan views. Requires a local guide. Plan this as your final day highlight.', food:' Pack food from Mussoorie. Local guide arranges lunch at base camp.', selfie:' Summit views — Bandarpunch, Swargarohini, Gangotri peaks visible', nearby:[{name:'Dhanaulti',tag:'Pass through on way back · Pine forest eco park worth a quick stop'}] },
    family:    { time:'Full Day', icon:'', title:'Maa Surkanda Devi + Dhanaulti Day Trip', type:'Temple + Nature', rating:' 4.8', dur:'Full Day', dist:'24–26 km', desc:'Perfect third-day family day trip. Ropeway at Maa Surkanda Devi, then Dhanaulti Eco Park for a pine forest walk. Kids love both. Very different experience from Mussoorie town.', food:' Dhanaulti has good local food dhabas with Garhwali thali', selfie:' Kids in pine forest + ropeway shots = great family memories', nearby:[{name:'Sainji Corn Village',tag:'Optional · Oct–Nov only · 15 km · Extraordinary corn harvest village'}] },
    spiritual: { time:'Full Day', icon:'', title:'Maa Surkanda Devi + Dhanaulti Temples', type:'Pilgrimage', rating:' 4.8', dur:'Full Day', dist:'24 km', desc:'Complete your spiritual journey at the highest and most revered temple in the area. Surkanda Devi at 2,900 m — a Shakti Peetha that devotees travel hundreds of kilometres to visit.', food:' Prasad and temple langar available at the complex', selfie:' Shakti Peetha on a hilltop with Himalayan range behind — powerful', nearby:[{name:'Chamba Temple',tag:'Optional · 20 km further · Another important temple on this spiritual circuit'}] },
    explorer:  { time:'Full Day', icon:'', title:'Jabarkhet Reserve + Nag Tibba Day Hike', type:'Full Nature Day', rating:' 4.9', dur:'Full Day', dist:'55 km', desc:'Ultimate explorer day. Morning guided nature walk at Jabarkhet, then drive to Pantwari for a challenging Nag Tibba day hike (not full trek). The deepest into nature you can go from Mussoorie in one day.', food:' Pack food — this is a full wilderness day. Reward yourself with a big Garhwali thali dinner.', selfie:' Himalayan panorama from Nag Tibba — the shot of a lifetime', nearby:[{name:'Mossy Falls',tag:'Optional on way back · 7 km · End the day at a secret waterfall'}] }
  };

  const PLAN_STYLE_LABELS = {
    adventure: 'Adventure',
    family: 'Family',
    spiritual: 'Spiritual',
    explorer: 'Explorer'
  };

  function collectCityPlanStops() {
    const categoryIds = (PLAN_CATEGORY_ORDER[selectedCity] || PLAN_CATEGORY_ORDER.banaras || {})[selectedStyle] || ['visit', 'food', 'temples'];
    const stops = [];
    const seen = new Set();
    const categories = [];
    const addStop = (source, categoryTitle) => {
      const title = source.name;
      const key = title.trim().toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      stops.push({
        time: '',
        icon: source.icon || '',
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

    const scrapeScreen = (screenId, categoryId) => {
      const screen = document.getElementById(screenId);
      if (!screen) return;
      const title = screen.querySelector('.list-header-title')?.textContent.trim() || categoryId;
      const items = [];
      screen.querySelectorAll('.temple-card, .featured-card, .selfie-card').forEach(card => {
        const name = card.querySelector('.card-name2, .sc-name, .feat-name, .card-name')?.textContent.trim()
          || card.getAttribute('data-name');
        if (!name) return;
        items.push({
          name,
          icon: card.querySelector('.card-emoji-box, .sc-emoji, .feat-emoji, .card-img')?.textContent.trim(),
          type: card.querySelector('.card-type, .sc-tag, .card-tag')?.textContent.trim(),
          rating: card.querySelector('.stars, .sc-stars, .feat-rating, .card-rating, .verified-badge')?.textContent.trim(),
          desc: card.querySelector('.card-desc2, .sc-desc, .feat-desc')?.textContent.trim()
        });
      });
      categories.push({ title, items });
    };

    if (CONTENT_MODE) {
      categoryIds.forEach(categoryId => scrapeScreen(`screen-${selectedCity}-${categoryId}`, categoryId));
    } else if (selectedCity === 'banaras') {
      categoryIds.forEach(categoryId => {
        const category = BANARAS_CATEGORIES.find(item => item.id === categoryId);
        if (category) categories.push({ title: category.title, items: category.items });
      });
    } else {
      categoryIds.forEach(categoryId => scrapeScreen(`screen-chakrata-${categoryId}`, categoryId));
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
      <div class="plan-chip plan-chip-purple">${isMussoorieCity() ? 'Nearby Gems Included' : 'City Highlights'}</div>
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
            ${stop.nearby && stop.nearby.length ? stop.nearby.map((nearby, nearbyIndex) => 
              `<div style="border-top:1px dashed #e0e0e0;padding:9px 14px;display:flex;justify-content:space-between;align-items:center;background:#f9f9f9">
                <div>
                  <div style="font-size:11px;font-weight:700;color:#22c55e"> Also Nearby</div>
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
        icon: '',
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
    document.getElementById('plan-sub').textContent = isMussoorieCity()
      ? `${PLAN_STYLE_LABELS[selectedStyle]} style · Top-rated spots · Nearby hidden gems`
      : `${PLAN_STYLE_LABELS[selectedStyle]} style · Curated ${PLAN_CITY_LABELS[selectedCity]} places`;

    const days = isMussoorieCity()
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

  //  FOOD 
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

  //  HIDDEN GEMS 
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

  //  TREKS 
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

  //  MARKET 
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

  //  STAY 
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

  //  CHAKRATA TEMPLES 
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

  //  CHAKRATA TREKS 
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

  //  CHAKRATA SELFIE 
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

  //  CHAKRATA FOOD 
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

  //  CHAKRATA STAY 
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

  //  CHAKRATA HIDDEN 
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

  //  CHAKRATA MARKET 
  function filterCkMarket(q){
    q=(q||'').toLowerCase();let v=0;
    document.querySelectorAll('#ck-market-cards .temple-card').forEach(card=>{
      const show=!q||card.textContent.toLowerCase().includes(q);
      card.style.display=show?'block':'none';if(show)v++;
    });document.getElementById('ck-market-count').textContent=v;
  }

  //  SHARED SAVE 
  function toggleSaveBtn(btn) {
    const isSaved = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', String(!isSaved));
    btn.textContent = isSaved ? 'Save' : 'Saved';
    btn.style.cssText = isSaved
      ? 'background:#f4f6fb;color:#555;border:1.5px solid #e0e0e0;flex:1;padding:8px 0;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px'
      : 'background:#ffe4e6;color:#e11d48;border-color:#fecdd3;flex:1;padding:8px 0;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px';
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
    const message = `Check out ${name} in ${destination.city} on Safar:\n${mapsUrl}`;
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

  window.startSafarApp = function startSafarApp(bundle) {
    CONTENT_MODE = false;
    const applied = window.SAFAR_APPLIED;
    if (applied && applied.contentMode) {
      CITY_CONTEXT = applied.CITY_CONTEXT;
      STATE_CITIES = applied.STATE_CITIES;
      PLAN_CITY_LABELS = { ...PLAN_CITY_LABELS, ...applied.PLAN_CITY_LABELS };
      PLAN_CATEGORY_ORDER = { ...PLAN_CATEGORY_ORDER, ...applied.PLAN_CATEGORY_ORDER };
      CONTENT_MODE = true;
      if (!selectedCity || !CITY_CONTEXT[selectedCity]) {
        selectedCity = Object.keys(CITY_CONTEXT)[0] || '5555';
      }
      finishSafarBoot(true);
      return;
    }
    bootLegacyCityScreens();
    finishSafarBoot(false);
  };

  function bootLegacyCityScreens() {
    renderCityScreenTemplates();
    renderBanarasScreens();
    renderMustVisitScreens();
  }

  function finishSafarBoot(fromContent) {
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
    photosLink.textContent = ' Photos';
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
    const cityPageSymbol = document.querySelector('#screen-city .landing-brand-icon');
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
      const screenId = icon.closest('.screen')?.id || '';
      const existingImg = icon.querySelector('img');
      if (existingImg && existingImg.getAttribute('src')) {
        return;
      }
      const mustVisitPhoto = label === 'Must Visit' && (screenId === 'screen-home' || screenId.endsWith('-home'))
        ? (screenId.includes('5556') || screenId === 'screen-chakrata-home'
          ? { src: 'assets/places/hero-chakrata.webp', alt: 'Tiger Falls in Chakrata' }
          : screenId.includes('5557') || screenId === 'screen-banaras-home'
            ? { src: 'assets/places/hero-banaras.webp', alt: 'Varanasi landmark' }
            : { src: 'assets/places/hero-mussoorie.webp', alt: 'Mountain panorama near Mussoorie' })
        : null;
      const photo = mustVisitPhoto || CATEGORY_PHOTOS[label];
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

  document.querySelectorAll('[id$="-food-cards"] .temple-card, #food-cards .temple-card, #ck-food-cards .temple-card, #banaras-food-cards .temple-card').forEach(card => {
    const list = card.closest('[id$="-food-cards"], #food-cards, #ck-food-cards, #banaras-food-cards');
    const name = card.querySelector('.card-name2');
    if (!list || !name) return;

    const city = list.id === 'ck-food-cards' ? 'chakrata'
      : list.id === 'banaras-food-cards' ? 'banaras'
      : list.id === 'food-cards' ? 'mussoorie'
      : list.id.replace(/-food-cards$/, '');
    const foodId = name.textContent.trim().toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'place';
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
        <button class="food-rating-button" type="button" data-value="bad" aria-pressed="false"> Bad</button>
        <button class="food-rating-button" type="button" data-value="good" aria-pressed="false"> Good</button>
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

  });

  if (!fromContent) {
    applyPlacePhotos();
  }
  // Always restore logos / mood chips / category tile images (content homes use numeric screen ids).
  restoreInterfaceSymbols();

  const planSelect = document.getElementById('plan-city-select');
  if (planSelect && CONTENT_MODE) {
    planSelect.innerHTML = Object.keys(CITY_CONTEXT).map(id =>
      `<option value="${id}">${CITY_CONTEXT[id].label}</option>`
    ).join('');
    planSelect.value = selectedCity;
  }

  const landingState = document.getElementById('landing-state-select');
  if (landingState && CONTENT_MODE) {
    const current = landingState.value;
    landingState.innerHTML = '<option value="">Select a state</option>' +
      Object.keys(STATE_CITIES).map(name => `<option value="${name}">${name}</option>`).join('');
    if (current && STATE_CITIES[current]) landingState.value = current;
  }

  //  FIRST SCREEN: resume login or explore mode, otherwise welcome 
  goTo(canUseApp() ? 'city' : 'welcome');
  }

  // Auto-boot only when loaded without the public content module (legacy fallback)
  if (!window.SAFAR_CONTENT && !window.SAFAR_APPLIED) {
    window.startSafarApp(null);
  }
