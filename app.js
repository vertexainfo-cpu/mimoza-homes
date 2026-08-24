const listings = [
  {
    id: 'MH-101',
    title: 'Fethiye’de panoramik manzaralı 4+1 özel villa',
    price: 18750000,
    formattedPrice: '18.750.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    region: 'fethiye',
    regionLabel: 'Fethiye',
    category: 'villa',
    categoryLabel: 'Villa',
    rooms: '4+1',
    sqm: '260 m²',
    floor: 'Müstakil',
    image: 'https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Premium Portföy',
    description: 'Marina etkisi, açık yaşam alanları ve yüksek yaşam kalitesi beklentisine hitap eden, özel kullanımlı seçkin bir villa portföyü.',
    highlights: ['Özel havuz', 'Bahçe', 'Deniz ve doğa etkisi', 'Yüksek mahremiyet'],
    nearby: ['Merkeze 8 dk', 'Marina hattına 12 dk', 'Plajlara kolay erişim', 'Özel okul ve sosyal yaşam aksı']
  },
  {
    id: 'MH-102',
    title: 'Seydikemer’de yatırım odaklı imarlı arsa',
    price: 5240000,
    formattedPrice: '5.240.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    region: 'seydikemer',
    regionLabel: 'Seydikemer',
    category: 'arsa',
    categoryLabel: 'Arsa',
    rooms: 'Uygulanmaz',
    sqm: '1.180 m²',
    floor: 'Arsa',
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Yatırım Fırsatı',
    description: 'Büyüme hattındaki Seydikemer için uzun vadeli düşünülmüş, gelişim potansiyeli taşıyan dengeli metrekareli arsa alternatifi.',
    highlights: ['İmarlı', 'Kolay ulaşım', 'Gelişim bölgesi', 'Yatırım odaklı'],
    nearby: ['Ana yola yakın', 'Gelişen konut aksı', 'Doğa ile iç içe', 'Yeni yapılaşma çevresi']
  },
  {
    id: 'MH-103',
    title: 'Ortaca’da kiralık modern 2+1 daire',
    price: 26500,
    formattedPrice: '26.500 TL',
    type: 'kiralik',
    typeLabel: 'Kiralık',
    region: 'ortaca',
    regionLabel: 'Ortaca',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '2+1',
    sqm: '98 m²',
    floor: '2. Kat',
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Hızlı Dönüş',
    description: 'Düzenli yaşam arayan kullanıcı profiline hitap eden, modern detaylara sahip, merkez bağlantısı güçlü kiralık daire seçeneği.',
    highlights: ['Bakımlı iç plan', 'Taşınmaya hazır', 'Merkezi konum', 'Aile kullanımı'],
    nearby: ['Merkeze 5 dk', 'Günlük yaşam noktaları', 'Ulaşım hatlarına yakın', 'Sosyal yaşam alanları']
  },
  {
    id: 'MH-104',
    title: 'Kaş’ta kısa dönem kiralamaya uygun 3+1 taş ev',
    price: 12600000,
    formattedPrice: '12.600.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    region: 'kas',
    regionLabel: 'Kaş',
    category: 'villa',
    categoryLabel: 'Villa',
    rooms: '3+1',
    sqm: '180 m²',
    floor: 'Müstakil',
    image: 'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Kısa Dönem Potansiyel',
    description: 'Kaş’ın butik ve nitelikli yaşam çizgisine uygun, hem kullanım hem de kısa dönem kiralama hedefi taşıyan özel portföy.',
    highlights: ['Taş mimari', 'Turizm potansiyeli', 'Özel bahçe', 'Yüksek kira getirisi potansiyeli'],
    nearby: ['Merkeze 6 dk', 'Marina ve sahil aksı', 'Kafe ve restoran hattı', 'Doğa manzarası']
  },
  {
    id: 'MH-105',
    title: 'Fethiye’de ticari kullanım için görünür cadde dükkanı',
    price: 8450000,
    formattedPrice: '8.450.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    region: 'fethiye',
    regionLabel: 'Fethiye',
    category: 'ticari',
    categoryLabel: 'Ticari',
    rooms: 'Açık Plan',
    sqm: '135 m²',
    floor: 'Cadde Üzeri',
    image: 'https://images.pexels.com/photos/260931/pexels-photo-260931.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Ticari Portföy',
    description: 'Yaya hareketi, görünür cephe ve marka konumlandırması açısından avantaj sağlayan premium ticari mülk.',
    highlights: ['Cadde cephesi', 'Güçlü görünürlük', 'Kurumsal kullanıma uygun', 'Yatırım değeri'],
    nearby: ['Merkez aksı', 'Yoğun yaya trafiği', 'Kurumsal komşuluk', 'Kolay ulaşım']
  },
  {
    id: 'MH-106',
    title: 'Seydikemer’de bahçeli 3+1 yaşam evi',
    price: 6940000,
    formattedPrice: '6.940.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    region: 'seydikemer',
    regionLabel: 'Seydikemer',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '3+1',
    sqm: '155 m²',
    floor: 'Bahçe Katı',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Aile Yaşamı',
    description: 'Sakin yaşam beklentisine cevap veren, bahçe kullanımı ve ferah planıyla öne çıkan seçkin yaşam evi.',
    highlights: ['Bahçe kullanımı', 'Ferah iç plan', 'Aile odaklı', 'Doğaya yakın'],
    nearby: ['Merkeze erişim', 'Pazar ve market hattı', 'Açık hava yaşamı', 'Düşük yoğunluklu çevre']
  }
];

const projects = [
  {
    id: 'P-1',
    status: 'devam',
    statusLabel: 'Devam Eden Proje',
    title: 'Mimoza Coast Villas',
    location: 'Fethiye / Muğla',
    delivery: '2027 Q2',
    image: 'https://images.pexels.com/photos/8134828/pexels-photo-8134828.jpeg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Deniz etkili yaşam konseptiyle tasarlanan, sınırlı sayıda özel villadan oluşan premium yaşam projesi.',
    metrics: [['Ünite', '18 Villa'], ['Konsept', 'Özel Havuzlu']]
  },
  {
    id: 'P-2',
    status: 'devam',
    statusLabel: 'Devam Eden Proje',
    title: 'Mimoza Valley Residences',
    location: 'Seydikemer / Muğla',
    delivery: '2026 Q4',
    image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Doğa ile iç içe, aile kullanımı odaklı yeni nesil yaşam projesi.',
    metrics: [['Ünite', '42 Daire'], ['Konsept', 'Site Yaşamı']]
  },
  {
    id: 'P-3',
    status: 'tamam',
    statusLabel: 'Tamamlanan Proje',
    title: 'Blue Harbour Suites',
    location: 'Kaş / Antalya',
    delivery: 'Teslim Edildi',
    image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Kısa dönem kiralama ve yaşam amaçlı tercih edilen butik ölçekli suites projesi.',
    metrics: [['Ünite', '12 Suit'], ['Konsept', 'Butik Proje']]
  },
  {
    id: 'P-4',
    status: 'tamam',
    statusLabel: 'Tamamlanan Proje',
    title: 'Ortaca Urban Select',
    location: 'Ortaca / Muğla',
    delivery: 'Teslim Edildi',
    image: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Merkez bağlantısı güçlü, gündelik yaşama odaklanan çağdaş konut projesi.',
    metrics: [['Ünite', '28 Daire'], ['Konsept', 'Şehir Yaşamı']]
  }
];

const regionData = {
  fethiye: {
    label: 'FETHİYE',
    title: 'Yaşam kalitesi, marina etkisi ve güçlü villa talebiyle öne çıkan bölge.',
    text: 'Fethiye; yerli ve yabancı alıcı profili, tatil yaşamı ile kalıcı yaşamı bir araya getiren yapısı ve nitelikli villa/rezidans talebiyle premium bir pazardır.',
    image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Villa talebi', 'Marina etkisi', 'Yabancı alıcı ilgisi']
  },
  seydikemer: {
    label: 'SEYDİKEMER',
    title: 'Büyüme potansiyeli ve sakin yaşam dengesini bir arada taşıyan yatırım hattı.',
    text: 'Seydikemer daha geniş metrekare, doğa ile iç içe kullanım ve orta-uzun vadeli değer artışı arayan kullanıcılar için dikkat çekici bir bölgedir.',
    image: 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Gelişim alanı', 'Daha geniş metrekare', 'Aile yaşamı']
  },
  ortaca: {
    label: 'ORTACA',
    title: 'Merkez yaşamı ile erişim kolaylığını buluşturan dengeli konut pazarı.',
    text: 'Ortaca; günlük yaşam erişimi, aile kullanımı ve kiralama dengesini aynı potada sunan, sakin ama ihtiyaç odaklı bir pazar yapısına sahiptir.',
    image: 'https://images.pexels.com/photos/221457/pexels-photo-221457.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Merkezi erişim', 'Kiralama dengesi', 'Düzenli yaşam']
  },
  kas: {
    label: 'KAŞ',
    title: 'Butik yaşam çizgisi ve kısa dönem getiri potansiyeliyle seçkin kıyı pazarı.',
    text: 'Kaş bölgesi, benzersiz doğal dokusu, butik yaşam anlayışı ve yüksek gelir profiline hitap eden özel mülkleriyle farklılaşan bir pazardır.',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Butik yaşam', 'Turizm etkisi', 'Premium müşteri profili']
  }
};

const state = {
  favorites: new Set(JSON.parse(localStorage.getItem('mimoza-favorites') || '[]')),
  valuationStep: 1,
  projectFilter: 'all'
};

const listingGrid = document.getElementById('listingGrid');
const modalListingGrid = document.getElementById('modalListingGrid');
const resultCount = document.getElementById('resultCount');
const listingDetail = document.getElementById('listingDetail');
const projectsGrid = document.getElementById('projectsGrid');

function saveFavorites() {
  localStorage.setItem('mimoza-favorites', JSON.stringify([...state.favorites]));
}

function cardTemplate(item) {
  const active = state.favorites.has(item.id) ? 'active' : '';
  return `
    <article class="listing-card reveal visible" data-id="${item.id}">
      <div class="card-media">
        <img src="${item.image}" alt="${item.title}">
        <div class="card-badges">
          <span class="badge">${item.typeLabel}</span>
          <button type="button" class="fav-btn ${active}" data-favorite="${item.id}" aria-label="Favoriye ekle">♥</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-top">
          <div>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-location">${item.regionLabel} · ${item.stage}</div>
          </div>
          <div class="card-price">${item.formattedPrice}</div>
        </div>
        <div class="card-meta">
          <div><span>Kategori</span><strong>${item.categoryLabel}</strong></div>
          <div><span>Alan</span><strong>${item.sqm}</strong></div>
          <div><span>Plan / Kat</span><strong>${item.rooms}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-outline" data-detail="${item.id}">Detay</button>
          <a class="btn btn-solid" href="https://wa.me/905327388253?text=${encodeURIComponent(`Merhaba, ${item.id} numaralı "${item.title}" ilanı hakkında bilgi almak istiyorum.`)}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </article>
  `;
}

function renderListingGrid(data) {
  listingGrid.innerHTML = data.map(cardTemplate).join('');
}

function renderModalGrid(data) {
  resultCount.textContent = `${data.length} sonuç`;
  modalListingGrid.innerHTML = data.length
    ? data.map(cardTemplate).join('')
    : `<div class="listing-card reveal visible" style="grid-column:1/-1;padding:24px;"><h3 class="card-title">Sonuç bulunamadı.</h3><p class="detail-description">Filtreleri değiştirerek yeniden deneyebilirsiniz.</p></div>`;
}

function applyFilters(filters = {}) {
  return listings.filter((item) => {
    if (filters.type && filters.type !== 'all' && item.type !== filters.type) return false;
    if (filters.region && filters.region !== 'all' && item.region !== filters.region) return false;
    if (filters.category && filters.category !== 'all' && item.category !== filters.category) return false;
    if (filters.price && Number(filters.price) < item.price) return false;
    return true;
  });
}

function projectTemplate(item) {
  return `
    <article class="project-card reveal visible">
      <img src="${item.image}" alt="${item.title}">
      <div class="project-body">
        <span class="project-status">${item.statusLabel}</span>
        <h3 class="project-title">${item.title}</h3>
        <p class="project-desc">${item.description}</p>
        <div class="project-meta">
          <div><span>Lokasyon</span><strong>${item.location}</strong></div>
          <div><span>Durum</span><strong>${item.delivery}</strong></div>
          <div><span>Ünite</span><strong>${item.metrics[0][1]}</strong></div>
          <div><span>Konsept</span><strong>${item.metrics[1][1]}</strong></div>
        </div>
      </div>
    </article>
  `;
}

function renderProjects(filter = 'all') {
  const data = filter === 'all' ? projects : projects.filter((item) => item.status === filter);
  projectsGrid.innerHTML = data.map(projectTemplate).join('');
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModals() {
  document.querySelectorAll('.modal.open').forEach((modal) => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
  document.body.style.overflow = '';
}

function showDetail(id) {
  const item = listings.find((entry) => entry.id === id);
  if (!item) return;
  const active = state.favorites.has(item.id) ? 'active' : '';
  listingDetail.innerHTML = `
    <article class="listing-detail-card">
      <div class="listing-gallery"><img src="${item.image}" alt="${item.title}"></div>
      <div class="detail-side">
        <div>
          <span class="badge">${item.typeLabel}</span>
          <h2>${item.title}</h2>
          <div class="detail-price">${item.formattedPrice}</div>
          <p class="detail-description">${item.description}</p>
        </div>
        <div class="detail-meta">
          <div><span>Bölge</span><strong>${item.regionLabel}</strong></div>
          <div><span>Durum</span><strong>${item.stage}</strong></div>
          <div><span>Kategori</span><strong>${item.categoryLabel}</strong></div>
          <div><span>Oda / Kat</span><strong>${item.rooms} · ${item.floor}</strong></div>
          <div><span>Brüt Alan</span><strong>${item.sqm}</strong></div>
          <div><span>İlan No</span><strong>${item.id}</strong></div>
        </div>
        <div class="detail-meta">
          ${item.highlights.map((tag) => `<div><span>Öne Çıkan</span><strong>${tag}</strong></div>`).join('')}
        </div>
        <div class="detail-meta">
          ${item.nearby.map((tag) => `<div><span>Yakın Çevre</span><strong>${tag}</strong></div>`).join('')}
        </div>
        <div class="detail-contact">
          <a href="tel:+905327388253"><small>CEP TELEFONU</small><strong>0 (532) 738 82 53</strong></a>
          <button type="button"><small>BROKER</small><strong>İlknur Akıllı</strong></button>
        </div>
        <div class="detail-actions">
          <button type="button" class="btn btn-outline ${active}" data-favorite="${item.id}">Favoriye Ekle</button>
          <a class="btn btn-solid" href="https://wa.me/905327388253?text=${encodeURIComponent(`Merhaba, ${item.id} numaralı "${item.title}" ilanı hakkında detaylı bilgi almak istiyorum.`)}" target="_blank" rel="noopener">WhatsApp'tan Bilgi Al</a>
        </div>
      </div>
    </article>
  `;
  openModal('listingModal');
}

function updateRegion(regionKey) {
  const region = regionData[regionKey];
  if (!region) return;
  document.getElementById('regionImage').src = region.image;
  document.getElementById('regionImage').alt = `${region.label} bölgesi`;
  document.getElementById('regionLabel').textContent = region.label;
  document.getElementById('regionTitle').textContent = region.title;
  document.getElementById('regionText').textContent = region.text;
  document.getElementById('regionTags').innerHTML = region.tags.map((tag) => `<span>${tag}</span>`).join('');

  document.querySelectorAll('.region-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.region === regionKey);
  });
}

function readFilterValues() {
  return {
    type: document.getElementById('filterType').value,
    region: document.getElementById('filterRegion').value,
    category: document.getElementById('filterCategory').value,
    price: document.getElementById('filterPrice').value,
  };
}

function attachGlobalEvents() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-open], [data-close], [data-detail], [data-favorite], [data-region], [data-project-filter]');
    if (!target) return;

    if (target.dataset.open) {
      if (target.dataset.open === 'search') {
        renderModalGrid(listings);
        openModal('searchModal');
      }
      if (target.dataset.open === 'valuation') openModal('valuationModal');
    }

    if (target.dataset.close !== undefined) closeModals();

    if (target.dataset.detail) showDetail(target.dataset.detail);

    if (target.dataset.favorite) {
      const id = target.dataset.favorite;
      if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      saveFavorites();
      renderListingGrid(listings);
      if (document.getElementById('searchModal').classList.contains('open')) renderModalGrid(applyFilters(readFilterValues()));
      if (document.getElementById('listingModal').classList.contains('open')) showDetail(id);
    }

    if (target.dataset.region) updateRegion(target.dataset.region);

    if (target.dataset.projectFilter) {
      state.projectFilter = target.dataset.projectFilter;
      document.querySelectorAll('.project-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.projectFilter === state.projectFilter));
      renderProjects(state.projectFilter);
    }
  });

  document.querySelectorAll('.modal-backdrop').forEach((node) => node.addEventListener('click', closeModals));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModals(); });
}

function setupSearch() {
  const ids = ['filterType', 'filterRegion', 'filterCategory', 'filterPrice'];
  ids.forEach((id) => {
    document.getElementById(id).addEventListener('change', () => renderModalGrid(applyFilters(readFilterValues())));
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    ids.forEach((id) => document.getElementById(id).value = id === 'filterPrice' ? '999999999' : 'all');
    renderModalGrid(listings);
  });

  document.getElementById('quickSearchBtn').addEventListener('click', () => {
    const filters = {
      type: document.getElementById('quickType').value,
      region: document.getElementById('quickRegion').value,
      category: document.getElementById('quickCategory').value,
      price: '999999999'
    };
    document.getElementById('filterType').value = filters.type;
    document.getElementById('filterRegion').value = filters.region;
    document.getElementById('filterCategory').value = filters.category;
    document.getElementById('filterPrice').value = '999999999';
    renderModalGrid(applyFilters(filters));
    openModal('searchModal');
  });
}

function setupForms() {
  document.getElementById('contactForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const message = `Merhaba Mimoza Homes,%0A%0AAd Soyad: ${data.name}%0ATelefon: ${data.phone}%0AKonu: ${data.topic}%0A%0ABenimle iletişime geçebilir misiniz?`;
    window.open(`https://wa.me/905327388253?text=${message}`, '_blank');
  });

  const form = document.getElementById('valuationForm');
  const steps = [...form.querySelectorAll('.form-step')];
  const dots = [...document.querySelectorAll('.step-indicator span')];

  function goToStep(step) {
    state.valuationStep = step;
    steps.forEach((item, index) => item.classList.toggle('active', index === step - 1));
    dots.forEach((dot, index) => dot.classList.toggle('active', index <= step - 1));
  }

  form.querySelectorAll('.next-step').forEach((button) => {
    button.addEventListener('click', () => {
      const current = steps[state.valuationStep - 1];
      const requiredFields = [...current.querySelectorAll('[required]')];
      if (!requiredFields.every((field) => field.reportValidity())) return;
      goToStep(Math.min(3, state.valuationStep + 1));
    });
  });

  form.querySelectorAll('.prev-step').forEach((button) => {
    button.addEventListener('click', () => goToStep(Math.max(1, state.valuationStep - 1)));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const message = [
      'Merhaba Mimoza Homes,',
      '',
      'Ücretsiz değerleme talebi bırakmak istiyorum.',
      `Bölge: ${data.region}`,
      `Gayrimenkul Tipi: ${data.property}`,
      `İşlem Türü: ${data.goal}`,
      `Brüt m²: ${data.sqm}`,
      `Oda Sayısı: ${data.rooms}`,
      `Fiyat Beklentisi: ${data.expectation || '-'}`,
      `Ad Soyad: ${data.name}`,
      `Telefon: ${data.phone}`,
      `Not: ${data.note || '-'}`,
    ].join('\n');
    window.open(`https://wa.me/905327388253?text=${encodeURIComponent(message)}`, '_blank');
    closeModals();
    form.reset();
    goToStep(1);
  });
}

function setupMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  mobileMenu.querySelectorAll('a, button').forEach((node) => {
    node.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function setupProgress() {
  const progress = document.getElementById('pageProgress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${ratio}%`;
  };
  onScroll();
  document.addEventListener('scroll', onScroll, { passive: true });
}

renderListingGrid(listings);
renderModalGrid(listings);
renderProjects();
updateRegion('fethiye');
setupSearch();
setupForms();
setupMenu();
setupReveal();
setupProgress();
attachGlobalEvents();
