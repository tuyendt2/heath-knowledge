{
  const D = HK.d;
  const CATS = HK.cats;
  const catOf = id => CATS.find(c => c.id === id) || { n: '', col: '#64748b' };
  const byId = id => D.find(x => x.id === id);
  const view = document.getElementById('view');
  const qInput = document.getElementById('q');

  // ---------- Tiện ích ----------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const ul = arr => arr && arr.length ? `<ul class="b">${arr.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
  const AGE = { t: 'Trẻ em', l: 'Người lớn', tl: 'Trẻ em và người lớn' };
  const icon = {
    alert: '<svg viewBox="0 0 24 24"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M3 11 12 4l9 7v9H3z"/><path d="M10 20v-6h4v6"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>'
  };

  // Chỉ mục tìm kiếm (không dấu)
  const index = D.map(d => ({
    d,
    head: fold(`${d.n} ${d.en || ''}`),
    body: fold(`${d.s} ${(d.sy || []).join(' ')} ${(d.ca || []).join(' ')}`)
  }));

  // ---------- Trạng thái ----------
  const store = {
    get(k, def) { try { const v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch { return def; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* bộ nhớ không dùng được */ } }
  };
  let state = { q: '', age: 'all', w: '', drug: 'para', conc: 'p120', scroll: 0 };
  let favs = store.get('hk-favs', []);

  // ---------- Danh sách bệnh ----------
  // Bài nhạy cảm (cả chuyên khoa có nc, hoặc từng bài có nc) không hiện trong
  // danh sách chung và kết quả tìm kiếm chung; chỉ hiện khi mở đúng chuyên khoa.
  const isPrivate = d => Boolean(d.nc || catOf(d.c).nc);

  // Trả về { list, hidden }: hidden là các bài nhạy cảm phù hợp nhưng bị ẩn.
  function filtered(cat) {
    const all = matches(cat);
    if (cat) return { list: all, hidden: [] };
    return { list: all.filter(d => !isPrivate(d)), hidden: all.filter(isPrivate) };
  }

  function matches(cat) {
    const q = fold(state.q.trim());
    let rows = index;
    if (cat) rows = rows.filter(r => r.d.c === cat);
    rows = rows.filter(r => ageOk(r.d));
    if (!q) return rows.map(r => r.d);
    const words = q.split(/\s+/);
    return rows
      .map(r => {
        let score = 0;
        for (const w of words) {
          if (r.head.includes(w)) score += 3;
          else if (r.body.includes(w)) score += 1;
          else return null;
        }
        if (r.head.includes(q)) score += 5;
        return { d: r.d, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map(r => r.d);
  }

  const itemHtml = d => {
    const c = catOf(d.c);
    return `<li class="item" style="--c:${c.col}"><a href="#d-${d.id}">
      <b>${esc(d.n)}</b><p>${esc(d.s)}</p>
      <span class="meta"><span class="pill">${esc(c.n)}</span><span class="pill">${AGE[d.a]}</span></span></a></li>`;
  };

  let exportRows = [];
  function setExport(list) {
    exportRows = list.map(d => ({
      'Bệnh': d.n, 'Chuyên khoa': catOf(d.c).n, 'Đối tượng': AGE[d.a], 'Tóm tắt': d.s,
      'Cần đi viện ngay': (d.er || []).join(' | '), 'Liên kết': '#d-' + d.id
    }));
  }
  addEventListener('claude:export', e => e.detail?.setRows?.('#list', exportRows));

  const AGE_CHIP = { all: 'Tất cả', t: 'Trẻ em', l: 'Người lớn' };
  const ageOk = d => state.age === 'all' || d.a.includes(state.age);

  // Số bài sẽ hiện nếu chọn nhóm tuổi v, với cùng chuyên khoa và từ khoá đang có.
  function countFor(v, cat) {
    const keep = state.age;
    state.age = v;
    const n = filtered(cat).list.length;
    state.age = keep;
    return n;
  }

  function renderHome(cat) {
    // Mở một chuyên khoa không có bài cho nhóm tuổi đang lọc: bỏ lọc tuổi thay vì hiện trang trống.
    if (cat && state.age !== 'all' && !state.q.trim() && !countFor(state.age, cat)) state.age = 'all';
    const { list, hidden } = filtered(cat);
    setExport(list);
    const c = cat ? catOf(cat) : null;
    const favList = favs.map(byId).filter(Boolean);
    const searching = state.q.trim().length > 0;
    const ageChip = v => {
      const n = countFor(v, cat);
      return `<button class="chip" data-age="${v}" aria-pressed="${state.age === v}"${n || state.age === v ? '' : ' disabled'}>${AGE_CHIP[v]} <span class="n">${n}</span></button>`;
    };
    const ageLabel = state.age === 'all' ? '' : ` · ${AGE_CHIP[state.age]}`;
    const title = searching ? `Kết quả cho “${esc(state.q.trim())}”` : (c ? esc(c.n) : 'Tất cả bệnh') + ageLabel;

    view.innerHTML = `
      ${!searching && !cat ? `<a class="sos-strip" href="#khan-cap"><div><b>Dấu hiệu cần đi viện ngay</b><br><span>Danh sách cảnh báo cho trẻ em và người lớn, số điện thoại khẩn cấp</span></div><strong>115</strong></a>` : ''}
      ${cat ? `<a class="back" href="#tra-cuu">${icon.back}Tất cả chuyên khoa</a>` : ''}
      <div class="chips" role="group" aria-label="Đối tượng">
        ${ageChip('all')}${ageChip('t')}${ageChip('l')}
      </div>
      ${!searching && !cat ? `<div class="sec-title"><h3>Chuyên khoa</h3><span>${D.filter(ageOk).length} bài${ageLabel}</span></div>
      <div class="cats">${CATS.map(k => {
        // Chuyên khoa không có bài cho nhóm tuổi đang chọn thì ẩn hẳn.
        const n = D.filter(d => d.c === k.id && ageOk(d)).length;
        return n ? `<a class="cat" style="--c:${k.col}" href="#k-${k.id}">${esc(k.n)}<small>${n} bài</small></a>` : '';
      }).join('')}</div>` : ''}
      ${!searching && !cat && favList.length ? `<div class="sec-title"><h3>Đã lưu</h3><span>${favList.length} bài</span></div><ul class="list">${favList.map(itemHtml).join('')}</ul>` : ''}
      <div class="sec-title"><h3>${title}</h3><span>${list.length} bài</span></div>
      ${list.length ? `<ul class="list" id="list">${list.map(itemHtml).join('')}</ul>` : `<p class="empty" id="list">${searching ? 'Không tìm thấy bài phù hợp. Thử từ khoá ngắn hơn, ví dụ “ho”, “sốt”, “ngứa”.' : `Mục này chưa có bài cho nhóm ${AGE_CHIP[state.age].toLowerCase()}.`}</p>`}
      ${hiddenHint(hidden, searching)}
    `;
  }

  // Chỉ báo số bài nhạy cảm bị ẩn theo từng chuyên khoa, không nêu tên bài.
  function hiddenHint(hidden, searching) {
    if (!hidden.length) return '';
    const groups = CATS.map(k => [k, hidden.filter(d => d.c === k.id).length]).filter(g => g[1]);
    return `<div class="hint">
      <p>${searching ? `Có ${hidden.length} bài nhạy cảm phù hợp` : `${hidden.length} bài nhạy cảm`} được ẩn khỏi danh sách chung. Mở chuyên khoa để xem:</p>
      <div class="rel">${groups.map(([k, n]) => `<a href="#k-${k.id}">${esc(k.n)} (${n})</a>`).join('')}</div>
    </div>`;
  }

  // ---------- Chi tiết bệnh ----------
  function renderDisease(id) {
    const d = byId(id);
    if (!d) return renderHome();
    const c = catOf(d.c);
    const isFav = favs.includes(d.id);
    const secs = [
      ['sy', 'Triệu chứng', ul(d.sy)],
      ['ca', 'Nguyên nhân và yếu tố nguy cơ', ul(d.ca)],
      ['me', 'Cơ chế bệnh sinh', d.me ? `<p class="prose">${esc(d.me)}</p>` : '', 'Vì sao lại có những triệu chứng này'],
      ['dx', 'Chẩn đoán và phân biệt', ul(d.dx)],
      ['ho', 'Chăm sóc tại nhà', ul(d.ho)],
      ['md', 'Thuốc và lưu ý khi dùng thuốc', ul(d.md), 'Chỉ dùng thuốc kê đơn theo chỉ định của bác sĩ'],
      ['pv', 'Phòng ngừa', ul(d.pv)],
      ['nu', 'Dinh dưỡng', ul(d.nu)]
    ].filter(s => s[2]);
    const rel = D.filter(x => x.c === d.c && x.id !== d.id);

    view.innerHTML = `
      <a class="back" href="#k-${d.c}">${icon.back}${esc(c.n)}</a>
      <section class="d-head" style="--c:${c.col}">
        <button class="fav" data-fav="${d.id}" aria-pressed="${isFav}">${icon.star}${isFav ? 'Đã lưu' : 'Lưu'}</button>
        <span class="meta"><span class="pill">${esc(c.n)}</span><span class="pill">${AGE[d.a]}</span></span>
        <h2>${esc(d.n)}</h2>
        ${d.en ? `<p class="aka">${esc(d.en)}</p>` : ''}
        <p class="sum">${esc(d.s)}</p>
      </section>
      <nav class="toc scroll" aria-label="Mục trong bài">
        ${d.er && d.er.length ? '<a href="#s-er">Đi viện ngay</a>' : ''}
        ${secs.map(s => `<a href="#s-${s[0]}">${s[1].split(' và ')[0]}</a>`).join('')}
      </nav>
      <div style="--c:${c.col}">
        ${d.er && d.er.length ? `<section class="box er" id="s-er"><h3>${icon.alert}Cần đi viện ngay hoặc gọi 115 khi</h3>${ul(d.er)}</section>` : ''}
        ${d.dr && d.dr.length ? `<section class="box dr" id="s-dr"><h3>${icon.clock}Nên đi khám sớm (trong 24–48 giờ) khi</h3>${ul(d.dr)}</section>` : ''}
        ${secs.map(s => `<section class="sec${s[0] === 'ho' ? ' box ok' : ''}" id="s-${s[0]}"><h3>${s[0] === 'ho' ? icon.home : ''}${s[1]}${s[3] ? `<small>${s[3]}</small>` : ''}</h3>${s[2]}</section>`).join('')}
      </div>
      ${rel.length ? `<div class="sec-title"><h3>Cùng chuyên khoa</h3></div><div class="rel">${rel.map(x => `<a href="#d-${x.id}">${esc(x.n)}</a>`).join('')}</div>` : ''}
    `;
    setExport([d]);
  }

  // ---------- Dinh dưỡng ----------
  function renderNutrition() {
    view.innerHTML = `
      <h2>Dinh dưỡng theo tuổi và theo mùa</h2>
      <p class="lead">Nhu cầu thay đổi theo từng giai đoạn của đời người và theo thời tiết. Chọn nhóm tuổi hoặc mùa để xem nhanh.</p>
      <nav class="scroll" aria-label="Nhóm tuổi">${HK.nutAge.map(a => `<a class="chip" href="#dinh-duong" data-jump="${a.id}">${esc(a.n)}</a>`).join('')}</nav>
      <div class="sec-title"><h3>Theo lứa tuổi</h3></div>
      <div class="ages">${HK.nutAge.map(a => `
        <article class="card" id="${a.id}">
          <h3>${esc(a.n)}</h3><p class="sub">${esc(a.sub)}</p>
          <p class="need">${esc(a.need)}</p>
          <h4>Điểm chính</h4>${ul(a.key)}
          ${a.avoid.length ? `<h4>Cần tránh</h4>${ul(a.avoid)}` : ''}
          ${a.mom.length ? `<h4>Với mẹ</h4>${ul(a.mom)}` : ''}
        </article>`).join('')}
      </div>
      <div class="sec-title"><h3>Theo mùa ở Việt Nam</h3></div>
      ${HK.nutSeason.map(s => `
        <article class="season" style="--c:${s.col}" id="${s.id}">
          <h3>${esc(s.n)}</h3><p class="when">${esc(s.m)}</p>
          <p class="wx">${esc(s.wx)}</p>
          <div class="cols">
            <div><h4>Bệnh hay gặp</h4><div class="tags">${s.risk.map(r => `<span>${esc(r)}</span>`).join('')}</div></div>
            <div><h4>Chăm sóc</h4>${ul(s.care)}</div>
            <div><h4>Ăn uống</h4>${ul(s.food)}</div>
          </div>
        </article>`).join('')}
    `;
    exportRows = [];
  }

  // ---------- Sơ cứu ----------
  function renderAid() {
    view.innerHTML = `
      <h2>Sơ cứu ban đầu</h2>
      <p class="lead">Các bước làm ngay trong những phút đầu. Mục màu đỏ là tình huống đe doạ tính mạng: gọi <b>115</b> song song với sơ cứu.</p>
      ${HK.aid.map((a, i) => `<details class="aid${a.urgent ? ' urgent' : ''}" id="${a.id}"${i < 2 ? ' open' : ''}><summary>${esc(a.n)}</summary><ol>${a.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details>`).join('')}
    `;
    exportRows = [];
  }

  // ---------- Thuốc, liều, vắc xin ----------
  const CONC = {
    para: [
      ['p120', 'Siro 120 mg/5 ml', 120 / 5, 'ml'],
      ['p160', 'Siro 160 mg/5 ml', 160 / 5, 'ml'],
      ['p250', 'Siro 250 mg/5 ml', 250 / 5, 'ml'],
      ['p80', 'Gói bột 80 mg', 80, 'gói'],
      ['p150', 'Gói bột 150 mg', 150, 'gói'],
      ['p250g', 'Gói bột 250 mg', 250, 'gói'],
      ['p500', 'Viên 500 mg', 500, 'viên']
    ],
    ibu: [
      ['i100', 'Siro 100 mg/5 ml', 100 / 5, 'ml'],
      ['i200', 'Siro 200 mg/5 ml', 200 / 5, 'ml'],
      ['i200v', 'Viên 200 mg', 200, 'viên']
    ]
  };
  const fmt = n => (Math.round(n * 10) / 10).toLocaleString('vi-VN');

  function doseHtml() {
    const w = parseFloat(String(state.w).replace(',', '.'));
    const list = CONC[state.drug];
    const conc = list.find(x => x[0] === state.conc) || list[0];
    if (!(w > 0 && w <= 150)) return '<p>Nhập cân nặng (kg) để xem liều.</p>';
    const para = state.drug === 'para';
    const lo = Math.min(w * (para ? 10 : 5), para ? 1000 : 400);
    const hi = Math.min(w * (para ? 15 : 10), para ? 1000 : 400);
    const dayMax = Math.min(w * (para ? 60 : 30), para ? 4000 : 1200);
    const per = conc[2];
    const unit = conc[3];
    const amt = `${fmt(lo / per)}–${fmt(hi / per)} ${unit}`;
    const wholeUnit = unit !== 'ml';
    return `
      <div class="big">${fmt(lo)}–${fmt(hi)} mg <small>mỗi lần</small></div>
      <div>Tương đương <b>${amt}</b> ${esc(conc[1].toLowerCase())}${wholeUnit ? ' (chọn mức gần nhất không vượt quá liều cao, hoặc chọn dạng siro để chia liều chính xác)' : ''}</div>
      <ul>
        <li>${para ? 'Cách nhau ít nhất 4–6 giờ, không quá 4–5 lần trong 24 giờ.' : 'Cách nhau 6–8 giờ, uống sau ăn.'}</li>
        <li>Tổng tối đa trong 24 giờ: <b>${fmt(dayMax)} mg</b>${para ? ' (kể cả viên đặt hậu môn và thuốc cảm có chứa paracetamol)' : ''}.</li>
        ${para ? '' : '<li class="warn">Chỉ dùng cho trẻ trên 6 tháng. Không dùng khi nghi sốt xuất huyết, thuỷ đậu, mất nước, nôn nhiều.</li>'}
        ${w < 5 ? '<li class="warn">Trẻ dưới 5 kg hoặc dưới 3 tháng tuổi bị sốt cần đi khám trước khi dùng thuốc.</li>' : ''}
        <li>Dùng xi lanh hoặc cốc đong đi kèm hộp thuốc, không dùng thìa ăn.</li>
      </ul>`;
  }

  function renderMeds() {
    const m = HK.meds;
    const opts = CONC[state.drug].map(x => `<option value="${x[0]}"${x[0] === state.conc ? ' selected' : ''}>${x[1]}</option>`).join('');
    view.innerHTML = `
      <h2>Tủ thuốc gia đình và tiêm chủng</h2>
      <section class="calc" aria-labelledby="calc-h">
        <h3 id="calc-h">Tính liều hạ sốt theo cân nặng</h3>
        <p>Đối chiếu với nồng độ in trên hộp thuốc của bạn. Kết quả để tham khảo, không thay thế chỉ định của bác sĩ, dược sĩ.</p>
        <div class="row">
          <label for="w">Cân nặng (kg)<input id="w" type="text" inputmode="decimal" placeholder="Ví dụ 12" value="${esc(state.w)}"></label>
          <label for="drug">Thuốc<select id="drug"><option value="para"${state.drug === 'para' ? ' selected' : ''}>Paracetamol</option><option value="ibu"${state.drug === 'ibu' ? ' selected' : ''}>Ibuprofen</option></select></label>
          <label for="conc">Dạng và nồng độ<select id="conc">${opts}</select></label>
        </div>
        <div class="out" id="dose" aria-live="polite">${doseHtml()}</div>
      </section>

      <p class="lead">${esc(m.intro)}</p>
      <div class="sec-title"><h3>Nên có trong nhà</h3></div>
      ${m.list.map(x => `<article class="med"><h3>${esc(x.n)}</h3><p>${esc(x.u)}</p>${x.d ? `<p><b>Liều, cách dùng:</b> ${esc(x.d)}</p>` : ''}${x.w ? `<p class="w"><b>Lưu ý:</b> ${esc(x.w)}</p>` : ''}</article>`).join('')}
      <section class="box er"><h3>${icon.alert}Không tự ý dùng</h3>${ul(m.never)}</section>

      <div class="sec-title" id="tiem-chung"><h3>Lịch tiêm chủng</h3><span>TCMR: miễn phí · DV: dịch vụ</span></div>
      <p class="lead">${esc(HK.vax.intro)}</p>
      <div class="vax">${HK.vax.rows.map(r => `<div><b>${esc(r.t)}</b><span>${esc(r.v)}<em>${esc(r.s)}</em></span></div>`).join('')}</div>
      <section class="box dr"><h3>${icon.clock}Sau khi tiêm</h3>${ul(HK.vax.after)}</section>
    `;
    exportRows = [];
  }

  // ---------- Khẩn cấp ----------
  function renderSos() {
    view.innerHTML = `
      <h2>Khi nào cần đi viện ngay</h2>
      <p class="lead">Gặp một trong các dấu hiệu dưới đây: gọi cấp cứu hoặc đưa đến cơ sở y tế gần nhất, không chờ đợi.</p>
      <div class="phones">${HK.phones.map(p => `<a href="tel:${p.v}"><b>${p.v}</b><span>${esc(p.n)}</span></a>`).join('')}</div>
      <div class="cols">
        <section class="box er"><h3>${icon.alert}Trẻ em</h3>${ul(HK.redFlags.tre)}</section>
        <section class="box er"><h3>${icon.alert}Người lớn</h3>${ul(HK.redFlags.lon)}</section>
      </div>
      <section class="box dr"><h3>${icon.clock}Khi gọi 115, hãy nói rõ</h3>${ul([
        'Địa chỉ cụ thể, điểm mốc dễ nhận biết, số điện thoại liên lạc.',
        'Tuổi, giới, tình trạng hiện tại: tỉnh hay mê, còn thở không, chảy máu không.',
        'Chuyện gì đã xảy ra và từ lúc nào.',
        'Bệnh nền, thuốc đang dùng, dị ứng (chuẩn bị sẵn giấy tờ, đơn thuốc khi đi viện).'
      ])}</section>
      <div class="sec-title"><h3>Sơ cứu nhanh</h3></div>
      <div class="rel">${HK.aid.filter(a => a.urgent).map(a => `<a href="#so-cuu" data-jump="${a.id}">${esc(a.n)}</a>`).join('')}</div>
    `;
    exportRows = [];
  }

  // ---------- Điều hướng theo hash ----------
  const tabs = [...document.querySelectorAll('.tabs a')];
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    let tab = 'tra-cuu';
    if (h.startsWith('d-')) renderDisease(h.slice(2));
    else if (h.startsWith('k-')) renderHome(h.slice(2));
    else if (h === 'dinh-duong') { tab = h; renderNutrition(); }
    else if (h === 'so-cuu') { tab = h; renderAid(); }
    else if (h === 'thuoc') { tab = h; renderMeds(); }
    else if (h === 'khan-cap') { tab = h; renderSos(); }
    else renderHome();
    for (const a of tabs) a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    if (pendingJump) {
      const el = document.getElementById(pendingJump);
      pendingJump = null;
      if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView(); return; }
    }
    scrollTo(0, 0);
  }
  let pendingJump = null;

  // ---------- Sự kiện ----------
  let qTimer;
  qInput.addEventListener('input', () => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => {
      state.q = qInput.value;
      const h = location.hash.slice(1);
      if (h.startsWith('k-')) return renderHome(h.slice(2));
      if (h && h !== 'tra-cuu') { location.hash = 'tra-cuu'; return; }
      renderHome();
    }, 120);
  });
  qInput.addEventListener('keydown', e => { if (e.key === 'Enter') qInput.blur(); });

  view.addEventListener('click', e => {
    const age = e.target.closest('[data-age]');
    if (age) {
      state.age = age.dataset.age;
      const h = location.hash.slice(1);
      renderHome(h.startsWith('k-') ? h.slice(2) : undefined);
      return;
    }
    const fav = e.target.closest('[data-fav]');
    if (fav) {
      const id = fav.dataset.fav;
      favs = favs.includes(id) ? favs.filter(x => x !== id) : [id, ...favs];
      store.set('hk-favs', favs);
      const on = favs.includes(id);
      fav.setAttribute('aria-pressed', on);
      fav.innerHTML = `${icon.star}${on ? 'Đã lưu' : 'Lưu'}`;
      return;
    }
    const jump = e.target.closest('[data-jump]');
    if (jump) {
      const target = jump.dataset.jump;
      const here = document.getElementById(target);
      if (here) {
        e.preventDefault();
        if (here.tagName === 'DETAILS') here.open = true;
        here.scrollIntoView();
      } else pendingJump = target;
      return;
    }
    const sec = e.target.closest('.toc a');
    if (sec) {
      e.preventDefault();
      document.getElementById(sec.getAttribute('href').slice(1))?.scrollIntoView();
    }
  });

  view.addEventListener('input', e => {
    if (e.target.id === 'w') { state.w = e.target.value; store.set('hk-w', state.w); }
    else return;
    document.getElementById('dose').innerHTML = doseHtml();
  });
  view.addEventListener('change', e => {
    if (e.target.id === 'drug') {
      state.drug = e.target.value;
      state.conc = CONC[state.drug][0][0];
      renderMeds();
      document.getElementById('drug').focus();
    } else if (e.target.id === 'conc') {
      state.conc = e.target.value;
      document.getElementById('dose').innerHTML = doseHtml();
    }
  });

  addEventListener('hashchange', route);

  // ---------- Khởi động (giữ trạng thái khi trang được cập nhật) ----------
  function start(saved) {
    state = { ...state, w: store.get('hk-w', ''), ...(saved && typeof saved === 'object' ? saved : {}) };
    qInput.value = state.q || '';
    route();
  }
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ q: state.q, age: state.age, w: state.w, drug: state.drug, conc: state.conc }));
  hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
