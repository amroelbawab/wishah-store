const PRODUCTS = [
  {id:'parka', name:'جاكيت مبطّن بقبعة', cat:'جاكيتات', price:449, mat:'نايلون مقاوم للماء · حشوة دافئة', img:'parka-HDK3YMZZ.jpg', badge:'الأكثر طلبًا', alt:'جاكيت مبطّن زيتي بقبعة من الأمام'},
  {id:'overcoat', name:'معطف صوف طويل', cat:'جاكيتات', price:629, mat:'صوف ٧٠٪ · قصّة مستقيمة', img:'overcoat-HV6OV47C.jpg', badge:'جديد', alt:'معطف صوف كاميلي طويل بياقة مقلوبة'},
  {id:'bomber', name:'جاكيت بومبر صوف', cat:'جاكيتات', price:389, mat:'صوف مخلوط · بطانة قطن', img:'bomber-OJ44FK2J.jpg', alt:'جاكيت بومبر أسود بسوار مطاطي'},
  {id:'turtleneck', name:'كنزة برقبة عالية', cat:'كنزات', price:179, mat:'ميرينو ناعم · من S إلى XXL', img:'turtleneck-5T7SEXSG.jpg', alt:'كنزة ميرينو كريمية برقبة عالية مطوية'},
  {id:'ribbed', name:'كنزة صوف مضلّعة', cat:'كنزات', price:219, mat:'صوف ثقيل · حبكة مضلّعة', img:'ribbed-ZPLVAOG3.jpg', alt:'كنزة صوف مضلّعة بلون رمادي'},
  {id:'flannel', name:'قميص فلانيل مربّع', cat:'قمصان', price:169, mat:'قطن مبطّن · نقشة اسكتلندية', img:'flannel-WBJZOHH4.jpg', alt:'قميص فلانيل بنقشة مربّعة'},
  {id:'cargo', name:'بنطال كارجو مبطّن', cat:'بناطيل', price:239, mat:'قطن مبطّن · جيوب جانبية', img:'cargo-7K6XDHXF.jpg', alt:'بنطال كارجو مبطّن بلون كاكي'},
  {id:'trousers', name:'بنطال صوف كلاسيك', cat:'بناطيل', price:259, mat:'صوف مخلوط · قصّة ضيّقة', img:'trousers-CVNRZ2UN.jpg', badge:'آخر القطع', alt:'بنطال صوف كلاسيك بلون داكن'},
  {id:'chelsea', name:'بوت شيلسي جلد', cat:'أحذية', price:419, mat:'جلد طبيعي · نعل مطاطي', img:'chelsea-PDRLV6GB.jpg', alt:'بوت شيلسي جلد أسود'},
  {id:'laceup', name:'بوت جلد مقاوم للماء', cat:'أحذية', price:469, mat:'جلد مدبوغ · فراء صناعي', img:'laceup-GLT2GNHK.jpg', alt:'بوت جلد برباط وفراء صناعي'},
  {id:'scarf', name:'وشاح صوف مربّع', cat:'إكسسوارات', price:99, mat:'صوف ناعم · طول ١٨٠ سم', img:'scarf-4SOX5EWF.jpg', badge:'هدية', alt:'وشاح صوف مربّع مطوي'},
  {id:'beanie', name:'طاقية صوف مضلّعة', cat:'إكسسوارات', price:69, mat:'صوف مخلوط · مقاس واحد', img:'beanie-ZILTYYPL.jpg', alt:'طاقية صوف مضلّعة بلون رمادي'}
];

const SIZES = {
  'جاكيتات':['S','M','L','XL','XXL'],
  'كنزات':['S','M','L','XL','XXL'],
  'قمصان':['S','M','L','XL','XXL'],
  'بناطيل':['٣٠','٣٢','٣٤','٣٦','٣٨'],
  'أحذية':['٤٠','٤١','٤٢','٤٣','٤٤'],
  'إكسسوارات':['مقاس واحد']
};
const FREE_SHIP = 350;
const SHIP = 25;
const KEY = 'wishah-cart-v1';
const AR = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const money = n => AR(n) + ' ₪';
const $ = s => document.querySelector(s);

let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

/* ---------- catalog ---------- */
const cats = ['الكل', ...new Set(PRODUCTS.map(p => p.cat))];
let activeCat = 'الكل';

function renderFilters() {
  $('#filters').innerHTML = cats.map(c => {
    const n = c === 'الكل' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c).length;
    return `<button role="tab" aria-selected="${c === activeCat}" data-cat="${c}">${c}<sup>${AR(n)}</sup></button>`;
  }).join('');
}

function renderRows() {
  const list = PRODUCTS.filter(p => activeCat === 'الكل' || p.cat === activeCat);
  $('#rows').innerHTML = list.map((p, i) => {
    const sizes = SIZES[p.cat] || ['مقاس واحد'];
    const def = sizes.length > 1 ? 1 : 0;
    return `<article class="row" data-id="${p.id}">
      <figure class="row-media">
        <img src="${p.img}" alt="${p.alt}" loading="lazy">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      </figure>
      <div class="row-body">
        <span class="row-num">${AR(String(i + 1).padStart(2, '0'))}</span>
        <h3>${p.name}</h3>
        <p class="row-mat">${p.mat}</p>
        <div class="row-meta"><span class="row-price">${money(p.price)}</span><span class="row-cat">${p.cat}</span></div>
        <div class="row-sizes" role="group" aria-label="المقاس">
          ${sizes.map((s, si) => `<button class="size" data-size="${s}" aria-pressed="${si === def}">${s}</button>`).join('')}
        </div>
        <button class="add">أضف إلى الحقيبة</button>
      </div>
    </article>`;
  }).join('');
}

function renderTicker() {
  const items = ['معاطف صوف','جاكيتات مبطّنة','كنزات ميرينو','قمصان فلانيل','أحذية جلد','توصيل ٢٤ ساعة','تعديل المقاس مجانًا','أسعار بالشيكل'];
  const half = items.map(t => `<span>${t}</span>`).join('');
  $('#tickerTr').innerHTML = half + half;
}

/* ---------- cart ---------- */
function entries() {
  return Object.entries(cart).map(([k, q]) => {
    const [id, size] = k.split('|');
    const p = PRODUCTS.find(x => x.id === id);
    return p ? { key: k, p, size, q } : null;
  }).filter(Boolean);
}
const count = () => entries().reduce((s, e) => s + e.q, 0);
const subtotal = () => entries().reduce((s, e) => s + e.q * e.p.price, 0);

function addToCart(id, size) {
  const k = id + '|' + size;
  cart[k] = (cart[k] || 0) + 1;
  save(); paint();
}

function paint() {
  const n = count();
  $('#bagN').textContent = AR(n);
  document.title = (n ? '(' + AR(n) + ') ' : '') + 'وشاح — ملابس شتوية رجالية من غزة';
  renderDrawer();
}

function renderDrawer() {
  const es = entries();
  const body = $('#drawerBody');
  if (!es.length) {
    body.innerHTML = `<p class="empty">الحقيبة فاضية. اختر مقاسك من الإصدار وأضف قطعتك.</p>
      <button class="submit" id="goShop">تسوّق الإصدار</button>`;
    const g = $('#goShop');
    if (g) g.onclick = () => { closeDrawer(); document.querySelector('#looks').scrollIntoView({behavior:'smooth'}); };
    return;
  }
  const sub = subtotal();
  const ship = sub >= FREE_SHIP ? 0 : SHIP;
  body.innerHTML = `
    ${es.map(e => `<div class="line" data-key="${e.key}">
      <img src="${e.p.img}" alt="">
      <div>
        <h4>${e.p.name}</h4>
        <small>المقاس ${e.size} · ${e.p.cat}</small>
        <div class="qty"><button data-act="dec" aria-label="أنقص">−</button><span>${AR(e.q)}</span><button data-act="inc" aria-label="زد">+</button></div>
        <button class="rm" data-act="rm">إزالة</button>
      </div>
      <div class="line-price">${money(e.p.price * e.q)}</div>
    </div>`).join('')}
    ${sub < FREE_SHIP ? `<div class="ship-note">باقي ${money(FREE_SHIP - sub)} لتحصل على توصيل مجاني.</div>` : `<div class="ship-note">توصيل مجاني ✓</div>`}
    <div class="sum"><span>المجموع الفرعي</span><span>${money(sub)}</span></div>
    <div class="sum"><span>التوصيل</span><span>${ship ? money(ship) : 'مجاني'}</span></div>
    <div class="sum total"><span>الإجمالي</span><span>${money(sub + ship)}</span></div>
    <form class="co" id="coForm">
      <h3>إتمام الطلب (تجريبي)</h3>
      <div class="field"><label for="nm">الاسم</label><input id="nm" name="nm" required placeholder="الاسم الكامل"></div>
      <div class="field"><label for="ph">الجوال</label><input id="ph" name="ph" required inputmode="tel" placeholder="05X XXX XXXX"></div>
      <div class="field"><label for="ar">المنطقة</label>
        <select id="ar" name="ar" required>
          <option value="">اختر المنطقة</option>
          <option>غزة</option><option>جباليا</option><option>دير البلح</option><option>خان يونس</option><option>رفح</option>
        </select>
      </div>
      <div class="field"><label>طريقة الدفع</label>
        <div class="pay-opts">
          <label class="pay"><input type="radio" name="pay" value="cash" checked> عند الاستلام</label>
          <label class="pay"><input type="radio" name="pay" value="wallet"> محفظة</label>
        </div>
      </div>
      <button class="submit" type="submit">تأكيد الطلب · ${money(sub + ship)}</button>
    </form>`;

  body.querySelectorAll('[data-act]').forEach(b => {
    b.onclick = () => {
      const key = b.closest('.line').dataset.key;
      const act = b.dataset.act;
      if (act === 'inc') cart[key]++;
      if (act === 'dec') { cart[key]--; if (cart[key] <= 0) delete cart[key]; }
      if (act === 'rm') delete cart[key];
      save(); paint();
    };
  });
  const form = $('#coForm');
  form.onsubmit = ev => {
    ev.preventDefault();
    const name = $('#nm').value.trim();
    const phone = $('#ph').value.trim();
    const area = $('#ar').value;
    if (!name || !phone || !area) return;
    const total = money(sub + ship);
    const order = 'WSH-' + AR(String(Math.floor(Math.random() * 9000) + 1000));
    cart = {}; save(); paint();
    body.innerHTML = `<div class="done-box"><strong>وصل طلبك يا ${name} ✓</strong>
      رقم الطلب ${order} · ${total}<br>التوصيل إلى ${area} خلال ٢٤ ساعة. سنتصل على ${phone} قبل الوصول.<br><br>
      <em>هذا متجر تجريبي للعرض — لا يُنفَّذ طلب حقيقي.</em></div>
      <button class="submit" id="againBtn">رجع للإصدار</button>`;
    $('#againBtn').onclick = () => { closeDrawer(); document.querySelector('#looks').scrollIntoView({behavior:'smooth'}); };
  };
}

/* ---------- drawer ---------- */
function openDrawer() {
  $('#drawer').classList.add('on');
  $('#drawer').setAttribute('aria-hidden', 'false');
  $('#scrim').hidden = false;
  requestAnimationFrame(() => $('#scrim').classList.add('on'));
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  $('#drawer').classList.remove('on');
  $('#drawer').setAttribute('aria-hidden', 'true');
  $('#scrim').classList.remove('on');
  setTimeout(() => { $('#scrim').hidden = true; }, 280);
  document.body.style.overflow = '';
}

/* ---------- events ---------- */
$('#bagBtn').onclick = openDrawer;
$('#closeDrawer').onclick = closeDrawer;
$('#scrim').onclick = closeDrawer;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button[data-cat]');
  if (!b) return;
  activeCat = b.dataset.cat;
  renderFilters(); renderRows();
});

$('#rows').addEventListener('click', e => {
  const row = e.target.closest('.row');
  if (!row) return;
  const id = row.dataset.id;
  if (e.target.classList.contains('size')) {
    row.querySelectorAll('.size').forEach(s => s.setAttribute('aria-pressed', String(s === e.target)));
    return;
  }
  const add = e.target.closest('.add');
  if (!add) return;
  const sel = row.querySelector('.size[aria-pressed="true"]') || row.querySelector('.size');
  addToCart(id, sel.dataset.size);
  add.textContent = 'تمت الإضافة ✓';
  add.classList.add('done');
  setTimeout(() => { add.textContent = 'أضف إلى الحقيبة'; add.classList.remove('done'); }, 1400);
});

renderFilters(); renderRows(); renderTicker(); paint();
