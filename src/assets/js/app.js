// Phần dùng chung cho mọi màn: tài khoản Supabase, tiến độ, cài đặt, thanh điều hướng,
// điểm, cấp, huy hiệu và luật phát hiện thói quen (PRD mục 6). JS riêng của từng màn
// nằm trong file HTML của màn đó.

const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';

export const ROUTES = {
  login: '/screens/login/login.html',
  signup: '/screens/signup/signup.html',
  map: '/screens/map/map.html',
  play: (id) => '/screens/play/play.html?s=' + encodeURIComponent(id),
  collection: '/screens/collection/collection.html',
  profile: '/screens/profile/profile.html',
  settings: '/screens/settings/settings.html',
};

export const LEVELS = { safe: 'An toàn', sub: 'Chưa tối ưu', danger: 'Nguy hiểm' };

// Lớp Tailwind cho nhãn mức kết thúc (chip) và viền trái của thẻ.
export const LEVEL_CHIP = {
  safe: 'bg-safe text-white',
  sub: 'bg-sub text-[#1d2433]',
  danger: 'bg-danger text-white',
};
export const LEVEL_BORDER = { safe: 'border-l-safe', sub: 'border-l-sub', danger: 'border-l-danger' };

export const SKILLS = {
  risk: 'Nhận diện rủi ro',
  calm: 'Giữ bình tĩnh',
  order: 'Làm đúng thứ tự',
  help: 'Tìm trợ giúp',
  care: 'Giúp người khác an toàn',
};

// Huy hiệu: tên, điều kiện, biểu tượng Material Symbols.
export const BADGES = {
  eye: { name: 'Mắt tinh', desc: 'Chọn được lối ra an toàn và đi hết tình huống', icon: 'visibility' },
  calm: { name: 'Bình tĩnh', desc: 'Đạt kết thúc an toàn, không gặp kết thúc xấu nào trong lượt đó', icon: 'self_improvement' },
  call: { name: 'Gọi đúng người', desc: 'Đạt kết thúc an toàn và gọi đúng số ngay lần đầu', icon: 'call' },
  care: { name: 'Không bỏ ai lại', desc: 'Dắt em nhỏ cùng ra ngoài', icon: 'diversity_1' },
  rise: { name: 'Đứng dậy sau sai lầm', desc: 'Từng gặp kết thúc xấu rồi đạt kết thúc an toàn', icon: 'trending_up' },
  map: { name: 'Nhà khám phá', desc: 'Mở 8 kết thúc khác nhau', icon: 'explore' },
};

// Bản đồ nhiệm vụ (PRD mục 4). `ready`: đã có dữ liệu trong scenarios.json.
export const TOPICS = [
  { id: 'school', name: 'Trường học', icon: 'school', scenarios: [
    { id: 'smoke_corridor', title: 'Khói ở hành lang', ready: true },
    { id: 'faint_pe', title: 'Bạn bị ngất giờ thể dục' },
    { id: 'bullying', title: 'Khi bị bắt nạt' },
  ] },
  { id: 'traffic', name: 'Giao thông', icon: 'traffic', scenarios: [
    { id: 'blind_crossing', title: 'Qua đường khuất tầm nhìn' },
    { id: 'road_accident', title: 'Gặp tai nạn trên đường' },
    { id: 'school_bus', title: 'An toàn trên xe đưa đón' },
  ] },
  { id: 'self', name: 'Tự bảo vệ', icon: 'verified_user', scenarios: [
    { id: 'lost_crowd', title: 'Lạc ở nơi đông người' },
    { id: 'stranger', title: 'Người lạ đáng ngờ' },
    { id: 'followed', title: 'Khi bị bám theo' },
  ] },
];

// MAP-1, MAP-2: tình huống đầu mỗi chủ đề mở sẵn; tình huống sau mở khi tình huống trước
// đã đạt kết thúc an toàn. Trả về 'open' | 'locked' | 'soon'.
export function scenarioState(topic, index, progress) {
  const s = topic.scenarios[index];
  const unlocked = index === 0 || !!progress[topic.scenarios[index - 1].id]?.completed;
  if (!unlocked) return 'locked';
  return s.ready ? 'open' : 'soon';
}

/* ---------- Cài đặt (lưu trên máy) ---------- */

const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* bỏ qua */ } };

export const settings = {
  get sound() { return get('sl-snd') !== '0'; },
  set sound(on) { put('sl-snd', on ? '1' : '0'); },
  get motion() {
    const v = get('sl-mot');
    return v ? v === '1' : !matchMedia('(prefers-reduced-motion: reduce)').matches;
  },
  set motion(on) { put('sl-mot', on ? '1' : '0'); applySettings(); },
  get theme() { return get('sl-theme') || 'auto'; },
  set theme(v) { put('sl-theme', v); applySettings(); },
};

export function applySettings() {
  const t = settings.theme;
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.classList.toggle('still', !settings.motion);
}

/* ---------- Supabase ---------- */

let sbPromise = null;

// Địa chỉ và khóa công khai lấy từ biến môi trường qua /api/config.
export function client() {
  sbPromise ??= (async () => {
    const [{ createClient }, cfg] = await Promise.all([
      import(SUPABASE_JS),
      fetch('/api/config').then((r) => (r.ok ? r.json() : Promise.reject(new Error('config ' + r.status)))),
    ]);
    // keepalive: yêu cầu ghi kết quả vẫn chạy tiếp khi em rời trang ngay sau kết thúc.
    return createClient(cfg.supabaseUrl, cfg.supabaseKey, {
      global: { fetch: (url, opts = {}) => fetch(url, { ...opts, keepalive: true }) },
    });
  })();
  return sbPromise;
}

// Bắt buộc đăng nhập: chưa đăng nhập thì chuyển về màn đăng nhập.
export async function requireUser() {
  const sb = await client();
  const { data } = await sb.auth.getSession();
  if (!data.session) {
    location.replace(ROUTES.login);
    return new Promise(() => {});
  }
  flushPending(sb).catch(() => {});
  return { sb, user: data.session.user };
}

export async function signOut() {
  try { await (await client()).auth.signOut(); } catch { /* vẫn về màn đăng nhập */ }
  location.replace(ROUTES.login);
}

// Đọc lỗi thì ném lỗi để màn hiện thông báo, không dùng hồ sơ trống (tránh hiển thị sai).
export async function loadProfile(sb, user) {
  const { data, error } = await sb.from('profiles').select('username, age_group, points, badges, skills').eq('user_id', user.id).single();
  if (error) throw error;
  return data;
}

// Trả về { scenario_id: { endings, plays, completed } }.
export async function loadProgress(sb) {
  const { data, error } = await sb.from('progress').select('scenario_id, endings, plays, completed');
  if (error) throw error;
  return Object.fromEntries((data || []).map((r) => [r.scenario_id, r]));
}

export async function loadAttempts(sb) {
  const { data, error } = await sb.from('attempts')
    .select('id, scenario_id, ending_id, tags, good_tags, first_play, created_at')
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data || [];
}

let scenariosPromise = null;
export function loadScenarios() {
  scenariosPromise ??= fetch('/assets/data/scenarios.json').then((r) => r.json()).then((d) => d.scenarios);
  return scenariosPromise;
}

/* ---------- Lưu kết quả, có hàng chờ khi mất mạng ---------- */

const PENDING = 'sl-pending';

// Ghi một kết thúc bằng MỘT lệnh (hàm record_attempt trên Supabase). Cơ sở dữ liệu tự cộng dồn:
// hợp kết thúc, cộng điểm, hợp huy hiệu, cộng kỹ năng, nên không ghi đè dữ liệu cũ.
// r: { scenarioId, endingId, choices, tags, goodTags, firstPlay, gain, completed, badges, skills }
// với badges là huy hiệu mới đạt (clientId tự sinh nếu chưa có), skills là phần cộng thêm { risk: [đúng, chưa phù hợp] }.
// Lỗi mạng thì lưu vào localStorage và gửi lại ở lần mở app sau.
export async function saveResult(sb, r) {
  // Mã riêng cho kết thúc này: gửi lại (hàng chờ, trình duyệt thử lại) thì không bị cộng hai lần.
  r.clientId ??= crypto.randomUUID();
  try {
    return await writeResult(sb, r);
  } catch {
    let q = [];
    try { q = JSON.parse(get(PENDING) || '[]'); } catch { /* hàng chờ hỏng thì làm lại */ }
    q.push(r);
    put(PENDING, JSON.stringify(q.slice(-20)));
    return null;
  }
}

async function writeResult(sb, r) {
  const { data, error } = await sb.rpc('record_attempt', {
    p_client_id: r.clientId, p_scenario: r.scenarioId, p_ending: r.endingId, p_choices: r.choices, p_tags: r.tags,
    p_good_tags: r.goodTags, p_first_play: r.firstPlay, p_gain: r.gain, p_completed: r.completed,
    p_badges: r.badges, p_skills: r.skills,
  });
  if (error) throw error;
  return data;
}

async function flushPending(sb) {
  let q = [];
  try { q = JSON.parse(get(PENDING) || '[]'); } catch { return; }
  if (!q.length) return;
  put(PENDING, '[]');
  for (const r of q) await saveResult(sb, r);
}

export async function saveReason(sb, attemptId, reasonCode) {
  if (!attemptId) return;
  try { await sb.from('attempts').update({ reason_code: reasonCode }).eq('id', attemptId); } catch { /* không bắt buộc */ }
}

/* ---------- Điểm, cấp, kỹ năng ---------- */

// PRO-2: mỗi 100 điểm lên một cấp.
export function levelInfo(points) {
  const level = 1 + Math.floor(points / 100);
  return { level, pct: points % 100, toNext: level * 100 - points };
}

// PRO-2: kết thúc an toàn mới 100, kết thúc khác mới 30, kết thúc đã gặp 5.
export const pointsFor = (isNew, isSafe) => (isNew ? (isSafe ? 100 : 30) : 5);

// skills: { risk: [đúng, chưa phù hợp] } → phần trăm, null khi chưa luyện.
export function skillPct(skills, key) {
  const [a, b] = skills?.[key] || [0, 0];
  return a + b ? Math.round((a / (a + b)) * 100) : null;
}

export const wrongCount = (skills) => Object.values(skills || {}).reduce((n, v) => n + (v?.[1] || 0), 0);

/* ---------- Thói quen (PRD 6.2), tính bằng luật ---------- */

const HABIT_TEXT = {
  solo: 'Em hay tự xử lý trước khi báo người lớn.',
  hesitate: 'Em hay chần chừ, ngại lên tiếng khi thấy điều bất thường.',
  go_back: 'Em hay quay lại chỗ nguy hiểm vì đồ đạc.',
  no_report: 'Em hay quên báo cho người lớn biết chuyện gì đang xảy ra.',
  follow_peer: 'Em hay làm theo lời rủ của bạn.',
};
const STRENGTH_TEXT = {
  report: 'Em thường báo động sớm cho mọi người.',
  care: 'Em thường giúp người khác cùng ra chỗ an toàn.',
  safe_route: 'Em biết chọn lối thoát không có khói.',
  calm: 'Em giữ bình tĩnh và đi theo hàng.',
  call: 'Em gọi đúng số và báo đủ thông tin.',
};

// HAB-2: chỉ tính lượt chơi đầu. HAB-3: nhãn xuất hiện từ 3 lần, trong ít nhất 2 lượt được tính.
function frequent(attempts, field) {
  const count = {}, seen = {};
  for (const a of attempts) {
    for (const t of a[field] || []) {
      count[t] = (count[t] || 0) + 1;
      (seen[t] ??= new Set()).add(a.id);
    }
  }
  return Object.keys(count)
    .filter((t) => count[t] >= 3 && seen[t].size >= 2)
    .sort((x, y) => count[y] - count[x]);
}

// HAB-4: một điểm mạnh, một điều nên luyện, một tình huống gợi ý. null khi chưa đủ dữ liệu.
export function habits(attempts, scenarios) {
  const counted = attempts.filter((a) => a.first_play);
  const weak = frequent(counted, 'tags').find((t) => HABIT_TEXT[t]);
  const strong = frequent(counted, 'good_tags').find((t) => STRENGTH_TEXT[t]);
  if (!weak && !strong) return null;
  let suggest = null;
  if (weak) {
    const by = {};
    for (const a of counted) if (a.tags?.includes(weak)) by[a.scenario_id] = (by[a.scenario_id] || 0) + 1;
    const id = Object.keys(by).sort((x, y) => by[y] - by[x])[0];
    const s = scenarios.find((x) => x.id === id);
    if (s) suggest = { id: s.id, title: s.title };
  }
  return {
    strength: strong ? STRENGTH_TEXT[strong] : null,
    practice: weak ? HABIT_TEXT[weak] : null,
    suggest,
  };
}

/* ---------- Khung giao diện ---------- */

// Thanh trên: logo, (máy tính) 3 mục điều hướng, nút âm thanh, chuyển động, ảnh đại diện.
// Điện thoại: thanh điều hướng dưới. `active`: 'map' | 'collection' | 'profile' | null.
const NAV = [
  ['map', 'Bản đồ', 'map'],
  ['collection', 'Bộ sưu tập', 'collections_bookmark'],
  ['profile', 'Hồ sơ', 'person'],
];

export function mountChrome(active, username = '') {
  const header = document.createElement('header');
  header.className = 'sticky top-0 z-30 bg-bg/95 backdrop-blur border-b border-line/60';
  header.innerHTML = `
    <div class="max-w-6xl mx-auto h-16 px-4 flex items-center gap-4">
      <a href="${ROUTES.map}" class="flex items-center gap-2 text-primary font-extrabold text-2xl tracking-tight min-h-[44px]" aria-label="SafeLife, về bản đồ">
        <span class="icon fill">shield</span>SafeLife</a>
      <nav class="hidden md:flex mx-auto gap-1" aria-label="Chính">
        ${NAV.map(([k, label]) => `<a href="${ROUTES[k]}" class="px-4 min-h-[44px] flex items-center font-semibold border-b-2 ${k === active ? 'text-primary border-primary' : 'text-muted border-transparent hover:text-ink'}"${k === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav>
      <div class="ml-auto md:ml-0 flex items-center gap-1">
        <button type="button" data-toggle="sound" class="w-11 h-11 rounded-full grid place-items-center text-muted hover:bg-line/40"><span class="icon"></span></button>
        <button type="button" data-toggle="motion" class="w-11 h-11 rounded-full grid place-items-center text-muted hover:bg-line/40"><span class="icon"></span></button>
        <a href="${ROUTES.profile}" class="w-10 h-10 ml-1 rounded-full bg-primary-soft text-primary font-bold grid place-items-center" aria-label="Hồ sơ" data-avatar></a>
      </div>
    </div>`;
  header.querySelector('[data-avatar]').textContent = (username[0] || '?').toUpperCase();
  document.body.prepend(header);
  bindToggles(header);

  if (active) {
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Chính');
    nav.className = 'md:hidden fixed bottom-0 inset-x-0 z-30 bg-card/95 backdrop-blur border-t border-line/60 grid grid-cols-3 pb-[env(safe-area-inset-bottom)]';
    nav.innerHTML = NAV.map(([k, label, icon]) => `<a href="${ROUTES[k]}" class="min-h-[56px] flex flex-col items-center justify-center gap-0.5 text-xs ${k === active ? 'text-primary font-bold' : 'text-muted font-medium'}"${k === active ? ' aria-current="page"' : ''}><span class="icon${k === active ? ' fill' : ''}">${icon}</span>${label}</a>`).join('');
    document.body.append(nav);
    document.body.classList.add('pb-20', 'md:pb-0');
  }
}

// Gắn nút bật/tắt âm thanh và chuyển động (dùng cả ở màn chơi).
export function bindToggles(root, onChange) {
  const paint = () => {
    for (const b of root.querySelectorAll('[data-toggle]')) {
      const on = settings[b.dataset.toggle];
      const sound = b.dataset.toggle === 'sound';
      b.querySelector('.icon').textContent = sound ? (on ? 'volume_up' : 'volume_off') : (on ? 'animation' : 'motion_photos_off');
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', (sound ? 'Âm thanh: ' : 'Chuyển động: ') + (on ? 'đang bật' : 'đang tắt'));
    }
  };
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toggle]');
    if (!b) return;
    settings[b.dataset.toggle] = !settings[b.dataset.toggle];
    paint();
    onChange?.(b.dataset.toggle);
  });
  paint();
}
