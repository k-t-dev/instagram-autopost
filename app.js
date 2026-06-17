const imagePool = [
  "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80"
];

const initialAccounts = [
  {
    id: "acct-world",
    handle: "@world.loop.jp",
    name: "World Loop",
    audience: "日本語メインの旅好き",
    tone: "旅行記風",
    defaultTime: "21:00",
    autoApprove: false,
    tokenStatus: "未接続"
  },
  {
    id: "acct-luxury",
    handle: "@slowtravel_frames",
    name: "Slow Travel Frames",
    audience: "英語圏の写真好き",
    tone: "詩的",
    defaultTime: "19:30",
    autoApprove: false,
    tokenStatus: "未接続"
  },
  {
    id: "acct-backpack",
    handle: "@backpack_route",
    name: "Backpack Route",
    audience: "バックパッカー",
    tone: "カジュアル",
    defaultTime: "12:15",
    autoApprove: true,
    tokenStatus: "未接続"
  }
];

const initialPhotos = [
  ["jp-kyoto-01", "Japan", "Asia", "Kyoto", "Fushimi Inari morning", 93, 0, "selected"],
  ["jp-tokyo-01", "Japan", "Asia", "Tokyo", "Shibuya blue hour", 84, 1, "analyzed"],
  ["fr-paris-01", "France", "Europe", "Paris", "Seine sunset walk", 91, 2, "selected"],
  ["it-venice-01", "Italy", "Europe", "Venice", "Canal reflections", 88, 3, "selected"],
  ["ae-dubai-01", "United Arab Emirates", "Middle East", "Dubai", "Desert edge", 86, 4, "analyzed"],
  ["id-bali-01", "Indonesia", "Asia", "Bali", "Rice terrace light", 95, 5, "selected"],
  ["fr-paris-02", "France", "Europe", "Paris", "Museum courtyard", 79, 6, "analyzed"],
  ["it-rome-01", "Italy", "Europe", "Rome", "Old street noon", 82, 7, "analyzed"],
  ["id-bali-02", "Indonesia", "Asia", "Ubud", "Temple ceremony", 90, 8, "selected"],
  ["pe-cusco-01", "Peru", "South America", "Cusco", "Mountain ruins", 94, 9, "selected"],
  ["in-jaipur-01", "India", "Asia", "Jaipur", "Pink city gate", 89, 10, "selected"],
  ["ae-dubai-02", "United Arab Emirates", "Middle East", "Dubai", "Marina night", 81, 11, "analyzed"]
].map(([id, country, region, city, title, totalScore, imageIndex, status], index) => ({
  id,
  country,
  region,
  city,
  title,
  status,
  image: imagePool[imageIndex],
  takenAt: `2026-${String((index % 6) + 1).padStart(2, "0")}-${String((index % 21) + 5).padStart(2, "0")}`,
  width: index % 3 === 0 ? 3024 : 4032,
  height: index % 3 === 0 ? 4032 : 3024,
  scores: scoreBreakdown(totalScore, index),
  warnings: index === 4 ? ["GPS公開注意"] : index === 8 ? ["人物写り込み確認"] : []
}));

const initialPostedInsights = [
  {
    id: "insight-bali-01",
    accountId: "acct-world",
    photoIds: ["id-bali-01", "id-bali-02"],
    country: "Indonesia",
    cityList: "Bali / Ubud",
    postType: "carousel",
    postedAt: "2026-05-28T21:00",
    captionLanguage: "ja",
    captionStyle: "旅行記風",
    hashtags: "#Indonesia #Bali #Ubud #世界一周 #旅写真 #TravelPhotography",
    impressions: 18420,
    reach: 12600,
    likes: 1480,
    comments: 86,
    saves: 342,
    shares: 121,
    profileVisits: 93
  },
  {
    id: "insight-paris-01",
    accountId: "acct-world",
    photoIds: ["fr-paris-01"],
    country: "France",
    cityList: "Paris",
    postType: "single",
    postedAt: "2026-05-30T21:15",
    captionLanguage: "ja",
    captionStyle: "詩的",
    hashtags: "#France #Paris #海外旅行 #TravelPhotography",
    impressions: 9400,
    reach: 6900,
    likes: 520,
    comments: 24,
    saves: 84,
    shares: 31,
    profileVisits: 41
  },
  {
    id: "insight-cusco-01",
    accountId: "acct-luxury",
    photoIds: ["pe-cusco-01"],
    country: "Peru",
    cityList: "Cusco",
    postType: "single",
    postedAt: "2026-06-01T19:30",
    captionLanguage: "en",
    captionStyle: "詩的",
    hashtags: "#Peru #Cusco #SlowTravel #TravelPhotography",
    impressions: 15100,
    reach: 10320,
    likes: 1120,
    comments: 65,
    saves: 286,
    shares: 98,
    profileVisits: 77
  },
  {
    id: "insight-kyoto-01",
    accountId: "acct-backpack",
    photoIds: ["jp-kyoto-01", "jp-tokyo-01"],
    country: "Japan",
    cityList: "Kyoto / Tokyo",
    postType: "carousel",
    postedAt: "2026-06-03T12:15",
    captionLanguage: "en",
    captionStyle: "カジュアル",
    hashtags: "#Japan #Kyoto #Tokyo #Backpacking #TravelTips",
    impressions: 12880,
    reach: 9100,
    likes: 860,
    comments: 42,
    saves: 201,
    shares: 74,
    profileVisits: 58
  }
];

const storageKey = "world-photo-auto-poster-state";

const state = migrateState(loadState());

function scoreBreakdown(total, seed) {
  const clamp = (value) => Math.max(55, Math.min(99, value));
  return {
    brightness: clamp(total - 4 + (seed % 4)),
    color: clamp(total + 2 - (seed % 3)),
    sharpness: clamp(total - 1),
    composition: clamp(total + (seed % 5) - 2),
    uniqueness: clamp(total - (seed % 6)),
    instagramFit: clamp(total + (seed % 4)),
    total
  };
}

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem(storageKey);
    }
  }

  const accounts = initialAccounts;
  const photos = initialPhotos;
  const drafts = generateInitialDrafts(photos, accounts);

  return {
    accounts,
    activeAccountId: accounts[0].id,
    photos,
    drafts,
    insights: initialPostedInsights,
    captionLanguage: "ja",
    postedPhotoIds: uniquePostedPhotoIds(initialPostedInsights),
    rootPath: "/Users/user/Pictures/WorldTrip",
    selectedDraftId: drafts[0].id,
    libraryFilters: { search: "", country: "all", region: "all", status: "all" },
    previewRatio: "4 / 5"
  };
}

function migrateState(loaded) {
  loaded.insights = loaded.insights || initialPostedInsights;
  loaded.captionLanguage = loaded.captionLanguage || "ja";
  loaded.postedPhotoIds = loaded.postedPhotoIds || uniquePostedPhotoIds(loaded.insights);
  loaded.libraryFilters = loaded.libraryFilters || { search: "", country: "all", region: "all", status: "all" };
  loaded.photos = loaded.photos.map((photo) => ({
    ...photo,
    status: loaded.postedPhotoIds.includes(photo.id) ? "posted" : photo.status
  }));
  loaded.drafts = loaded.drafts.map((draft) => ({
    ...draft,
    language: draft.language || loaded.captionLanguage,
    recommendations: draft.recommendations || []
  }));
  return loaded;
}

function uniquePostedPhotoIds(insights) {
  return [...new Set(insights.flatMap((item) => item.photoIds || []))];
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function activeAccount() {
  return state.accounts.find((account) => account.id === state.activeAccountId) || state.accounts[0];
}

function activeDrafts() {
  return state.drafts.filter((draft) => draft.accountId === state.activeAccountId);
}

function selectedDraft() {
  return state.drafts.find((draft) => draft.id === state.selectedDraftId) || activeDrafts()[0] || state.drafts[0];
}

function generateInitialDrafts(photos, accounts) {
  return [
    makeDraft("draft-bali", accounts[0].id, "Bali colors before sunset", "Indonesia", "Asia", "carousel", ["id-bali-01", "id-bali-02"], "2026-06-20", "21:00", "reviewing"),
    makeDraft("draft-paris", accounts[0].id, "Paris soft evening walk", "France", "Europe", "carousel", ["fr-paris-01", "fr-paris-02"], "2026-06-22", "21:00", "draft"),
    makeDraft("draft-peru", accounts[1].id, "Cusco mountain air", "Peru", "South America", "single", ["pe-cusco-01"], "2026-06-21", "19:30", "approved"),
    makeDraft("draft-japan", accounts[2].id, "Kyoto to Tokyo contrast", "Japan", "Asia", "carousel", ["jp-kyoto-01", "jp-tokyo-01"], "2026-06-19", "12:15", "scheduled")
  ].map((draft) => enrichInitialDraft(draft, photos, accounts));
}

function makeDraft(id, accountId, title, country, region, postType, photoIds, date, time, status) {
  return { id, accountId, title, country, region, postType, photoIds, scheduledAt: `${date}T${time}`, status };
}

function enrichInitialDraft(draft, photos, accounts) {
  const account = accounts.find((item) => item.id === draft.accountId) || accounts[0];
  const draftPhotos = draft.photoIds.map((id) => photos.find((photo) => photo.id === id)).filter(Boolean);
  const cityList = [...new Set(draftPhotos.map((photo) => photo.city))].join(" / ");
  return {
    ...draft,
    cityList,
    caption: buildCaption(draft.country, cityList, draftPhotos.length, account.tone, "ja"),
    hashtags: buildHashtags(draft.country, draft.region, cityList, "ja"),
    recommendations: [],
    language: "ja",
    exported: false
  };
}

function enrichDraft(draft, photos = state.photos, accounts = state.accounts, language = state.captionLanguage || "ja") {
  const account = accounts.find((item) => item.id === draft.accountId) || accounts[0];
  const draftPhotos = draft.photoIds.map((id) => photos.find((photo) => photo.id === id)).filter(Boolean);
  const cityList = [...new Set(draftPhotos.map((photo) => photo.city))].join(" / ");
  const hashtags = buildHashtags(draft.country, draft.region, cityList, language);
  const caption = buildCaption(draft.country, cityList, draftPhotos.length, account.tone, language);
  const recommendations = buildDraftRecommendations(draft, draftPhotos, account);

  return {
    ...draft,
    cityList,
    caption: draft.caption || caption,
    hashtags: draft.hashtags || hashtags,
    recommendations: draft.recommendations || recommendations,
    language: draft.language || language,
    exported: draft.exported || false
  };
}

function buildCaption(country, cityList, count, tone, language = "ja") {
  const place = cityList ? `${country} / ${cityList}` : country;
  if (language === "en") {
    if (tone === "詩的") {
      return `Light, texture, and quiet travel moments from ${place}. A ${count}-frame postcard from the road.`;
    }
    if (tone === "カジュアル") {
      return `${place} travel log: the views, the small detours, and the frames worth saving for your next route.`;
    }
    return `${place} through my travel lens. Saving the colors, streets, and little details that made this stop memorable.`;
  }
  if (tone === "詩的") {
    return `${place}で拾った光と影。${count}枚の写真に、移動の途中でしか出会えない静かな時間を残しました。`;
  }
  if (tone === "カジュアル") {
    return `${place}の旅ログ。歩いて、迷って、見つけた景色をまとめました。次に行く人の保存用にも。`;
  }
  return `${place}で出会った景色をまとめました。街の空気、色、歩いた道の記憶まで残しておきたい場所でした。`;
}

function buildHashtags(country, region, cityList, language = "ja") {
  const cityTags = cityList
    .split(" / ")
    .filter(Boolean)
    .map((city) => `#${city.replace(/\s/g, "")}`);
  const englishBase = ["#TravelPhotography", "#WorldTravel", "#TravelGram", "#Wanderlust", "#PostcardPlaces"];
  const japaneseBase = ["#世界一周", "#旅写真", "#海外旅行", "#TravelPhotography"];
  return [`#${country.replace(/\s/g, "")}`, `#${region.replace(/\s/g, "")}`, ...cityTags, ...(language === "en" ? englishBase : japaneseBase)].join(" ");
}

function buildDraftRecommendations(draft, photos, account) {
  const analysis = accountInsightAnalysis(account.id);
  const topFormat = analysis.bestPostType || "carousel";
  const topHour = analysis.bestHour || account.defaultTime;
  const averageScore = photos.length ? Math.round(photos.reduce((sum, photo) => sum + photo.scores.total, 0) / photos.length) : 0;
  const notes = [];

  if (draft.postType !== topFormat) {
    notes.push(`過去実績では ${topFormat} の保存率が高いため、構成を寄せる`);
  }
  if (averageScore < 88) {
    notes.push("先頭写真は色・明るさスコアが高いものへ差し替える");
  }
  notes.push(`${topHour} 前後の投稿を優先`);
  notes.push("英語タグを多めにして海外リーチを狙う");
  return notes;
}

function render() {
  renderAccountSelect();
  renderDashboard();
  renderLibrary();
  renderDrafts();
  renderInsights();
  renderPreview();
  renderCalendar();
  renderSettings();
}

function renderAccountSelect() {
  const select = document.querySelector("#accountSelect");
  select.innerHTML = state.accounts
    .map((account) => `<option value="${account.id}" ${account.id === state.activeAccountId ? "selected" : ""}>${account.handle}</option>`)
    .join("");

  const account = activeAccount();
  const drafts = activeDrafts();
  document.querySelector("#accountSummary").innerHTML = `${account.name}<br>${drafts.length}件の投稿候補 / ${account.defaultTime} 基準`;
}

function renderDashboard() {
  const account = activeAccount();
  const drafts = activeDrafts();
  const scheduled = drafts.filter((draft) => ["approved", "scheduled"].includes(draft.status));
  const selected = state.photos.filter((photo) => photo.status === "selected");
  const posted = state.photos.filter((photo) => photo.status === "posted");
  const countries = new Set(state.photos.map((photo) => photo.country));
  const nextDraft = [...drafts].sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))[0];
  const analysis = accountInsightAnalysis(account.id);

  document.querySelector("#dashboardView").innerHTML = `
    <div class="stats-grid">
      ${stat("総写真数", state.photos.length)}
      ${stat("採用候補", selected.length)}
      ${stat("投稿候補", drafts.length)}
      ${stat("投稿済み", posted.length)}
    </div>
    <div class="dashboard-layout">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>${account.handle} の運用状況</h2>
            <p class="meta">${account.audience} / 文体: ${account.tone} / 推奨: ${analysis.bestPostType || "carousel"} ${analysis.bestHour || account.defaultTime}</p>
          </div>
          <button class="secondary-button" data-view-jump="drafts">投稿候補へ</button>
        </div>
        <div class="photo-grid">
          ${state.photos
            .slice()
            .filter((photo) => photo.status !== "posted")
            .sort((a, b) => b.scores.total - a.scores.total)
            .slice(0, 4)
            .map(photoCard)
            .join("")}
        </div>
      </div>
      <div class="grid">
        <div class="panel">
          <div class="panel-header">
            <h2>次回投稿</h2>
            <span class="status">${nextDraft ? statusText(nextDraft.status) : "未設定"}</span>
          </div>
          ${nextDraft ? draftMini(nextDraft) : `<p class="meta">投稿候補を生成してください。</p>`}
        </div>
        <div class="panel">
          <h2>インサイト要約</h2>
          ${insightSummaryHtml(analysis)}
          <button class="secondary-button" data-view-jump="insights" style="margin-top:12px;">分析を見る</button>
        </div>
        <div class="panel">
          <h2>アカウント別候補</h2>
          <div class="account-list">
            ${state.accounts
              .map((item) => {
                const count = state.drafts.filter((draft) => draft.accountId === item.id).length;
                return `<div class="account-row"><div><strong>${item.handle}</strong><p class="meta">${item.tone} / ${item.audience}</p></div><span class="badge">${count}</span></div>`;
              })
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderLibrary() {
  const countries = uniqueOptions("country");
  const regions = uniqueOptions("region");
  const filters = state.libraryFilters;
  const photos = state.photos.filter((photo) => {
    const keyword = `${photo.title} ${photo.country} ${photo.region} ${photo.city}`.toLowerCase();
    return (
      (filters.search === "" || keyword.includes(filters.search.toLowerCase())) &&
      (filters.country === "all" || photo.country === filters.country) &&
      (filters.region === "all" || photo.region === filters.region) &&
      (filters.status === "all" || photo.status === filters.status)
    );
  });

  document.querySelector("#libraryView").innerHTML = `
    <div class="toolbar">
      <input id="searchInput" value="${escapeHtml(filters.search)}" placeholder="国、都市、タイトルで検索">
      ${selectHtml("countryFilter", countries, filters.country, "国")}
      ${selectHtml("regionFilter", regions, filters.region, "地域")}
      ${selectHtml("statusFilter", ["selected", "analyzed", "excluded", "posted"], filters.status, "状態")}
    </div>
    <div class="photo-grid">${photos.map(photoCard).join("")}</div>
  `;
}

function renderDrafts() {
  const drafts = activeDrafts();
  document.querySelector("#draftsView").innerHTML = `
    <div class="panel">
      <div class="panel-header">
        <div>
          <h2>${activeAccount().handle} の投稿候補</h2>
          <p class="meta">候補は投稿済み写真を除外し、過去インサイトの高成果パターンを反映して生成します。</p>
        </div>
        <button class="primary-button" id="makeDraftButton">候補を自動生成</button>
      </div>
      <div class="draft-layout">
        ${drafts.map(draftCard).join("") || `<p class="meta">このアカウントの投稿候補はまだありません。</p>`}
      </div>
    </div>
  `;
}

function renderInsights() {
  const account = activeAccount();
  const insights = state.insights.filter((item) => item.accountId === account.id);
  const analysis = accountInsightAnalysis(account.id);

  document.querySelector("#insightsView").innerHTML = `
    <div class="stats-grid">
      ${stat("投稿数", insights.length)}
      ${stat("平均保存率", `${analysis.averageSaveRate}%`)}
      ${stat("平均反応率", `${analysis.averageEngagementRate}%`)}
      ${stat("投稿済み写真", state.postedPhotoIds.length)}
    </div>
    <div class="dashboard-layout">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>${account.handle} の投稿分析</h2>
            <p class="meta">Instagram Graph APIの実装前提で、MVPではインサイト取り込みデータをモックしています。</p>
          </div>
          <button class="primary-button" id="importInsightsButton">インサイトを取得</button>
        </div>
        ${insightSummaryHtml(analysis)}
        <div class="insight-list">
          ${insights.map(insightRow).join("") || `<p class="meta">このアカウントのインサイトはまだありません。</p>`}
        </div>
      </div>
      <div class="panel">
        <h2>今後の投稿改善</h2>
        <div class="recommendation-list">
          ${analysis.recommendations.map((item) => `<div class="recommendation-item"><strong>${item.title}</strong><p class="meta">${item.body}</p></div>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderPreview() {
  const draft = selectedDraft();
  if (!draft) {
    document.querySelector("#previewView").innerHTML = `<div class="panel"><p class="meta">投稿候補を作成してください。</p></div>`;
    return;
  }

  const account = state.accounts.find((item) => item.id === draft.accountId) || activeAccount();
  const photos = draft.photoIds.map((id) => state.photos.find((photo) => photo.id === id)).filter(Boolean);
  const lead = photos[0] || state.photos[0];

  document.querySelector("#previewView").innerHTML = `
    <div class="preview-layout">
      <div class="phone-preview">
        <div class="phone-screen">
          <div class="insta-header">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="avatar">${account.handle.slice(1, 2).toUpperCase()}</div>
              <strong>${account.handle}</strong>
            </div>
            <span class="meta">${draft.postType}</span>
          </div>
          <div class="preview-image" style="aspect-ratio:${state.previewRatio}; background-image:url('${lead.image}')"></div>
          <div class="preview-caption"><strong>${account.handle}</strong> ${escapeHtml(draft.caption)}<br><span class="meta">${escapeHtml(draft.hashtags)}</span></div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>${draft.title}</h2>
            <p class="meta">${draft.country} / ${draft.cityList} / ${formatDateTime(draft.scheduledAt)}</p>
          </div>
          <span class="status ${draft.status}">${statusText(draft.status)}</span>
        </div>
        <div class="ratio-tabs">
          ${["4 / 5", "1 / 1", "9 / 16"].map((ratio) => `<button class="secondary-button ${state.previewRatio === ratio ? "active" : ""}" data-ratio="${ratio}">${ratio}</button>`).join("")}
        </div>
        <div class="ratio-tabs">
          <button class="secondary-button ${draft.language === "ja" ? "active" : ""}" data-language="ja">日本語</button>
          <button class="secondary-button ${draft.language === "en" ? "active" : ""}" data-language="en">English</button>
        </div>
        <div class="panel subtle-panel">
          <h3>インサイト反映メモ</h3>
          <div class="recommendation-list compact">
            ${(draft.recommendations || []).map((item) => `<div class="recommendation-item">${item}</div>`).join("")}
          </div>
        </div>
        <div class="form-grid">
          <label class="label">投稿先アカウント<select id="draftAccountSelect">${state.accounts.map((item) => `<option value="${item.id}" ${item.id === draft.accountId ? "selected" : ""}>${item.handle}</option>`).join("")}</select></label>
          <label class="label">キャプション<textarea id="captionInput">${escapeHtml(draft.caption)}</textarea></label>
          <label class="label">ハッシュタグ<textarea id="hashtagsInput">${escapeHtml(draft.hashtags)}</textarea></label>
          <label class="label">予約日時<input id="scheduleInput" type="datetime-local" value="${draft.scheduledAt}"></label>
          <div class="form-actions">
            <button class="primary-button" id="saveDraftButton">変更を保存</button>
            <button class="secondary-button" data-approve="${draft.id}">承認</button>
            <button class="ghost-button" data-export="${draft.id}">投稿用データを書き出し</button>
            <button class="danger-button" data-mark-posted="${draft.id}">投稿済みにする</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCalendar() {
  const drafts = activeDrafts();
  const days = Array.from({ length: 30 }, (_, index) => index + 1);
  document.querySelector("#calendarView").innerHTML = `
    <div class="panel">
      <div class="panel-header">
        <div>
          <h2>2026年6月 投稿カレンダー</h2>
          <p class="meta">${activeAccount().handle} の予約投稿を表示しています。</p>
        </div>
      </div>
      <div class="calendar-grid">
        ${days.map((day) => {
          const dayKey = `2026-06-${String(day).padStart(2, "0")}`;
          const dayDrafts = drafts.filter((draft) => draft.scheduledAt.startsWith(dayKey));
          return `<div class="calendar-day"><strong>${day}</strong>${dayDrafts.map((draft) => `<div class="calendar-post">${draft.title}<br>${draft.scheduledAt.slice(11)}</div>`).join("")}</div>`;
        }).join("")}
      </div>
    </div>
  `;
}

function renderSettings() {
  document.querySelector("#settingsView").innerHTML = `
    <div class="settings-grid">
      <div class="settings-block">
        <h3>写真フォルダ</h3>
        <div class="form-grid" style="margin-top:12px;">
          <label class="label">ルートパス<input id="rootPathInput" value="${escapeHtml(state.rootPath)}"></label>
          <button class="primary-button" id="saveRootPathButton">保存</button>
        </div>
      </div>
      <div class="settings-block">
        <div class="panel-header">
          <div>
            <h3>Instagramアカウント</h3>
            <p class="meta">API接続は未実装のため、MVPでは運用設定と投稿候補の分離を行います。</p>
          </div>
        </div>
        <div class="account-list">
          ${state.accounts.map(accountSettingsRow).join("")}
        </div>
        <div class="form-grid" style="margin-top:14px;">
          <input id="newHandleInput" placeholder="@new_travel_account">
          <input id="newNameInput" placeholder="表示名">
          <select id="newToneInput">
            <option>旅行記風</option>
            <option>カジュアル</option>
            <option>詩的</option>
            <option>英語</option>
            <option>日英併記</option>
          </select>
          <button class="secondary-button" id="addAccountButton">アカウントを追加</button>
        </div>
      </div>
    </div>
  `;
}

function stat(label, value) {
  return `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`;
}

function photoCard(photo) {
  const selectedClass = photo.status === "selected" ? "selected" : "";
  const posted = photo.status === "posted";
  return `
    <article class="photo-card ${selectedClass} ${posted ? "posted" : ""}">
      <div class="photo-image" style="background-image:url('${photo.image}')">
        <div class="badge-row">
          <span class="badge good">${photo.scores.total}</span>
          ${posted ? `<span class="badge warn">投稿済み</span>` : photo.warnings.length ? `<span class="badge warn">${photo.warnings[0]}</span>` : ""}
        </div>
      </div>
      <div class="photo-body">
        <h3>${photo.title}</h3>
        <p class="meta">${photo.country} / ${photo.city}<br>${photo.takenAt} / ${photo.width}x${photo.height}</p>
        <div class="photo-actions">
          <button class="secondary-button" data-toggle-photo="${photo.id}" ${posted ? "disabled" : ""}>${photo.status === "selected" ? "除外" : "採用"}</button>
          <button class="ghost-button" data-make-single="${photo.id}" ${posted ? "disabled" : ""}>投稿化</button>
        </div>
      </div>
    </article>
  `;
}

function draftCard(draft) {
  const photos = draft.photoIds.map((id) => state.photos.find((photo) => photo.id === id)).filter(Boolean);
  return `
    <article class="draft-card">
      <div class="draft-strip">
        ${photos.slice(0, 4).map((photo) => `<div style="background-image:url('${photo.image}')"></div>`).join("")}
      </div>
      <div class="draft-body">
        <h3>${draft.title}</h3>
        <p class="meta">${draft.country} / ${draft.cityList}</p>
        <div class="draft-meta">
          <span class="status ${draft.status}">${statusText(draft.status)}</span>
          <span class="status">${draft.postType}</span>
          <span class="status">${formatDateTime(draft.scheduledAt)}</span>
        </div>
        <p class="small">${draft.caption}</p>
        <div class="recommendation-list compact">
          ${(draft.recommendations || []).slice(0, 2).map((item) => `<div class="recommendation-item">${item}</div>`).join("")}
        </div>
        <div class="draft-actions">
          <button class="primary-button" data-select-draft="${draft.id}">確認</button>
          <button class="secondary-button" data-approve="${draft.id}">承認</button>
          <button class="ghost-button" data-export="${draft.id}">書き出し</button>
          <button class="danger-button" data-mark-posted="${draft.id}">投稿済み</button>
        </div>
      </div>
    </article>
  `;
}

function draftMini(draft) {
  return `
    <h3>${draft.title}</h3>
    <p class="meta">${draft.country} / ${draft.cityList}<br>${formatDateTime(draft.scheduledAt)}</p>
    <p class="small">${draft.caption}</p>
  `;
}

function accountInsightAnalysis(accountId) {
  const insights = state.insights.filter((item) => item.accountId === accountId);
  if (!insights.length) {
    return {
      averageSaveRate: 0,
      averageEngagementRate: 0,
      bestPostType: "carousel",
      bestHour: activeAccount().defaultTime,
      topCountry: "未取得",
      recommendations: [
        { title: "インサイト取得", body: "過去投稿の保存率、シェア率、投稿時刻を取得すると候補生成の精度が上がります。" },
        { title: "初期方針", body: "まずはカルーセル投稿、4:5縦長、英語ハッシュタグ多めで検証します。" }
      ]
    };
  }

  const rate = (value, reach) => (reach ? (value / reach) * 100 : 0);
  const average = (items) => items.reduce((sum, value) => sum + value, 0) / items.length;
  const saveRates = insights.map((item) => rate(item.saves, item.reach));
  const engagementRates = insights.map((item) => rate(item.likes + item.comments + item.saves + item.shares, item.reach));
  const bestPostType = bestByGroup(insights, "postType", (item) => rate(item.saves + item.shares, item.reach));
  const bestHour = bestByGroup(insights, "postedAt", (item) => rate(item.likes + item.saves, item.reach), (value) => value.slice(11, 13) + ":00");
  const topCountry = bestByGroup(insights, "country", (item) => item.saves + item.shares);
  const bestLanguage = bestByGroup(insights, "captionLanguage", (item) => rate(item.saves + item.shares, item.reach));

  return {
    averageSaveRate: average(saveRates).toFixed(1),
    averageEngagementRate: average(engagementRates).toFixed(1),
    bestPostType,
    bestHour,
    topCountry,
    bestLanguage,
    recommendations: [
      {
        title: "写真構成",
        body: `${bestPostType} の保存・シェア率が高いため、同じ都市やテーマの写真を複数枚で見せます。`
      },
      {
        title: "投稿時刻",
        body: `${bestHour} 前後の反応率が高いため、次回候補の予約時刻に優先反映します。`
      },
      {
        title: "投稿文とタグ",
        body: `${bestLanguage === "en" ? "英語" : "日本語"}投稿の反応が良いため、英語切り替えと海外向けタグを使えるようにします。`
      },
      {
        title: "地域テーマ",
        body: `${topCountry} の保存数が強いため、近い雰囲気の風景・街歩き写真を先頭に置きます。`
      }
    ]
  };
}

function bestByGroup(items, key, scoreFn, normalizeFn = (value) => value) {
  const groups = new Map();
  items.forEach((item) => {
    const group = normalizeFn(item[key]);
    groups.set(group, (groups.get(group) || 0) + scoreFn(item));
  });
  return [...groups.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
}

function insightSummaryHtml(analysis) {
  return `
    <div class="metric-grid">
      <div><span class="label">最適形式</span><strong>${analysis.bestPostType || "carousel"}</strong></div>
      <div><span class="label">最適時刻</span><strong>${analysis.bestHour || activeAccount().defaultTime}</strong></div>
      <div><span class="label">強い地域</span><strong>${analysis.topCountry || "未取得"}</strong></div>
      <div><span class="label">推奨言語</span><strong>${analysis.bestLanguage === "en" ? "English" : "日本語"}</strong></div>
    </div>
  `;
}

function insightRow(item) {
  const saveRate = item.reach ? ((item.saves / item.reach) * 100).toFixed(1) : "0.0";
  const engagementRate = item.reach ? (((item.likes + item.comments + item.saves + item.shares) / item.reach) * 100).toFixed(1) : "0.0";
  return `
    <div class="insight-row">
      <div>
        <strong>${item.country} / ${item.cityList}</strong>
        <p class="meta">${formatDateTime(item.postedAt)} / ${item.postType} / ${item.captionLanguage.toUpperCase()}</p>
      </div>
      <div class="insight-numbers">
        <span>Reach ${item.reach.toLocaleString()}</span>
        <span>Save ${saveRate}%</span>
        <span>Eng ${engagementRate}%</span>
      </div>
    </div>
  `;
}

function accountSettingsRow(account) {
  const count = state.drafts.filter((draft) => draft.accountId === account.id).length;
  return `
    <div class="account-row">
      <div>
        <strong>${account.handle}</strong>
        <p class="meta">${account.name} / ${account.tone} / ${account.defaultTime}<br>投稿候補 ${count}件 / API: ${account.tokenStatus}</p>
      </div>
      <button class="secondary-button" data-activate-account="${account.id}">選択</button>
    </div>
  `;
}

function uniqueOptions(key) {
  return [...new Set(state.photos.map((photo) => photo[key]))].sort();
}

function selectHtml(id, options, value, label) {
  return `
    <select id="${id}" aria-label="${label}">
      <option value="all">${label}: すべて</option>
      ${options.map((option) => `<option value="${option}" ${option === value ? "selected" : ""}>${option}</option>`).join("")}
    </select>
  `;
}

function statusText(status) {
  const labels = {
    draft: "下書き",
    reviewing: "確認待ち",
    approved: "承認済み",
    scheduled: "予約済み",
    exported: "書き出し済み",
    posted: "投稿済み",
    rejected: "却下"
  };
  return labels[status] || status;
}

function formatDateTime(value) {
  return value.replace("T", " ");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelector(`#${viewName}View`).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === viewName));
  const titles = {
    dashboard: "ダッシュボード",
    library: "写真ライブラリ",
    drafts: "投稿候補",
    insights: "インサイト分析",
    preview: "投稿プレビュー",
    calendar: "投稿カレンダー",
    settings: "設定"
  };
  document.querySelector("#viewTitle").textContent = titles[viewName];
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function makeDraftFromBestPhotos() {
  const account = activeAccount();
  const analysis = accountInsightAnalysis(account.id);
  const selected = state.photos
    .filter((photo) => photo.status === "selected" && !state.postedPhotoIds.includes(photo.id))
    .sort((a, b) => b.scores.total - a.scores.total);

  if (!selected.length) {
    showToast("未投稿の採用済み写真がありません。");
    return;
  }

  const lead = selected.find((photo) => photo.country === analysis.topCountry) || selected[0];
  const photoIds = selected.filter((photo) => photo.country === lead.country).slice(0, 6).map((photo) => photo.id);
  const date = new Date(Date.now() + (activeDrafts().length + 1) * 86400000);
  const scheduledDate = `2026-06-${String(Math.min(30, 18 + activeDrafts().length)).padStart(2, "0")}T${analysis.bestHour || account.defaultTime}`;
  const draft = enrichDraft({
    id: `draft-${Date.now()}`,
    accountId: account.id,
    title: `${lead.country} highlights ${date.getDate()}`,
    country: lead.country,
    region: lead.region,
    postType: analysis.bestPostType || (photoIds.length > 1 ? "carousel" : "single"),
    photoIds,
    scheduledAt: scheduledDate,
    status: account.autoApprove ? "approved" : "reviewing"
  });

  state.drafts.unshift(draft);
  state.selectedDraftId = draft.id;
  saveState();
  render();
  switchView("preview");
  showToast("投稿候補を生成しました。");
}

function setDraftLanguage(draft, language) {
  const account = state.accounts.find((item) => item.id === draft.accountId) || activeAccount();
  const photos = draft.photoIds.map((id) => state.photos.find((photo) => photo.id === id)).filter(Boolean);
  const cityList = draft.cityList || [...new Set(photos.map((photo) => photo.city))].join(" / ");
  draft.language = language;
  draft.caption = buildCaption(draft.country, cityList, photos.length || 1, account.tone, language);
  draft.hashtags = buildHashtags(draft.country, draft.region, cityList, language);
}

function markDraftAsPosted(draftId) {
  const draft = state.drafts.find((item) => item.id === draftId);
  if (!draft) return;

  const alreadyPosted = draft.photoIds.some((photoId) => state.postedPhotoIds.includes(photoId));
  if (alreadyPosted) {
    showToast("この投稿には投稿済み写真が含まれています。");
    return;
  }

  draft.status = "posted";
  draft.postedAt = new Date().toISOString().slice(0, 16);
  state.postedPhotoIds = [...new Set([...state.postedPhotoIds, ...draft.photoIds])];
  state.photos = state.photos.map((photo) => (
    state.postedPhotoIds.includes(photo.id) ? { ...photo, status: "posted" } : photo
  ));
  state.insights.unshift(createInsightFromDraft(draft));
  saveState();
  render();
  showToast("投稿済みにして、再投稿防止リストへ追加しました。");
}

function createInsightFromDraft(draft) {
  const photos = draft.photoIds.map((id) => state.photos.find((photo) => photo.id === id)).filter(Boolean);
  const averageScore = photos.length ? photos.reduce((sum, photo) => sum + photo.scores.total, 0) / photos.length : 82;
  const carouselBonus = draft.postType === "carousel" ? 1.22 : 1;
  const languageBonus = draft.language === "en" ? 1.08 : 1;
  const reach = Math.round(5200 * carouselBonus * languageBonus + averageScore * 74);
  const saves = Math.round(reach * (0.022 + averageScore / 5000));
  const shares = Math.round(reach * (0.009 + photos.length / 1000));

  return {
    id: `insight-${Date.now()}`,
    accountId: draft.accountId,
    photoIds: [...draft.photoIds],
    country: draft.country,
    cityList: draft.cityList,
    postType: draft.postType,
    postedAt: draft.postedAt,
    captionLanguage: draft.language || state.captionLanguage,
    captionStyle: activeAccount().tone,
    hashtags: draft.hashtags,
    impressions: Math.round(reach * 1.42),
    reach,
    likes: Math.round(reach * 0.082),
    comments: Math.round(reach * 0.004),
    saves,
    shares,
    profileVisits: Math.round(reach * 0.006)
  };
}

function importMockInsights() {
  const account = activeAccount();
  const unposted = state.photos.filter((photo) => !state.postedPhotoIds.includes(photo.id));
  const importedPhoto = unposted[0];
  if (!importedPhoto) {
    showToast("追加取得できる未登録インサイトがありません。");
    return;
  }

  const insight = {
    id: `insight-import-${Date.now()}`,
    accountId: account.id,
    photoIds: [importedPhoto.id],
    country: importedPhoto.country,
    cityList: importedPhoto.city,
    postType: "single",
    postedAt: "2026-06-10T21:00",
    captionLanguage: "en",
    captionStyle: account.tone,
    hashtags: buildHashtags(importedPhoto.country, importedPhoto.region, importedPhoto.city, "en"),
    impressions: 11200,
    reach: 8400,
    likes: 720,
    comments: 33,
    saves: 194,
    shares: 69,
    profileVisits: 48
  };

  state.insights.unshift(insight);
  state.postedPhotoIds = [...new Set([...state.postedPhotoIds, importedPhoto.id])];
  state.photos = state.photos.map((photo) => photo.id === importedPhoto.id ? { ...photo, status: "posted" } : photo);
  saveState();
  render();
  showToast("インサイトを取得し、投稿済み写真をロックしました。");
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.dataset.view) {
    switchView(target.dataset.view);
    return;
  }

  if (target.dataset.viewJump) {
    switchView(target.dataset.viewJump);
    return;
  }

  if (target.id === "scanButton") {
    const added = initialPhotos.slice(0, 3).map((photo, index) => ({
      ...photo,
      id: `${photo.id}-scan-${Date.now()}-${index}`,
      title: `${photo.title} scan`,
      status: "analyzed"
    }));
    state.photos = [...added, ...state.photos];
    saveState();
    render();
    showToast(`${added.length}枚の写真をスキャンしました。`);
    return;
  }

  if (target.id === "generateDraftsButton" || target.id === "makeDraftButton") {
    makeDraftFromBestPhotos();
    return;
  }

  if (target.dataset.togglePhoto) {
    const photo = state.photos.find((item) => item.id === target.dataset.togglePhoto);
    if (photo.status === "posted" || state.postedPhotoIds.includes(photo.id)) {
      showToast("投稿済み写真は再投稿防止のため変更できません。");
      return;
    }
    photo.status = photo.status === "selected" ? "excluded" : "selected";
    saveState();
    render();
    showToast("写真ステータスを更新しました。");
    return;
  }

  if (target.dataset.makeSingle) {
    const photo = state.photos.find((item) => item.id === target.dataset.makeSingle);
    if (photo.status === "posted" || state.postedPhotoIds.includes(photo.id)) {
      showToast("投稿済み写真は再投稿できません。");
      return;
    }
    const account = activeAccount();
    const draft = enrichDraft({
      id: `draft-${Date.now()}`,
      accountId: account.id,
      title: photo.title,
      country: photo.country,
      region: photo.region,
      postType: "single",
      photoIds: [photo.id],
      scheduledAt: `2026-06-25T${account.defaultTime}`,
      status: "reviewing"
    });
    state.drafts.unshift(draft);
    state.selectedDraftId = draft.id;
    saveState();
    render();
    switchView("preview");
    return;
  }

  if (target.dataset.selectDraft) {
    state.selectedDraftId = target.dataset.selectDraft;
    saveState();
    renderPreview();
    switchView("preview");
    return;
  }

  if (target.dataset.approve) {
    const draft = state.drafts.find((item) => item.id === target.dataset.approve);
    draft.status = "approved";
    saveState();
    render();
    showToast("投稿候補を承認しました。");
    return;
  }

  if (target.dataset.export) {
    const draft = state.drafts.find((item) => item.id === target.dataset.export);
    draft.status = "exported";
    draft.exported = true;
    saveState();
    render();
    showToast("投稿用データを書き出し済みにしました。");
    return;
  }

  if (target.dataset.markPosted) {
    markDraftAsPosted(target.dataset.markPosted);
    return;
  }

  if (target.dataset.ratio) {
    state.previewRatio = target.dataset.ratio;
    saveState();
    renderPreview();
    return;
  }

  if (target.dataset.language) {
    const draft = selectedDraft();
    setDraftLanguage(draft, target.dataset.language);
    saveState();
    render();
    showToast(target.dataset.language === "en" ? "投稿文とハッシュタグを英語化しました。" : "投稿文とハッシュタグを日本語に戻しました。");
    return;
  }

  if (target.id === "saveDraftButton") {
    const draft = selectedDraft();
    draft.accountId = document.querySelector("#draftAccountSelect").value;
    draft.caption = document.querySelector("#captionInput").value;
    draft.hashtags = document.querySelector("#hashtagsInput").value;
    draft.scheduledAt = document.querySelector("#scheduleInput").value;
    state.activeAccountId = draft.accountId;
    saveState();
    render();
    showToast("投稿候補を保存しました。");
    return;
  }

  if (target.id === "importInsightsButton") {
    importMockInsights();
    return;
  }

  if (target.id === "saveRootPathButton") {
    state.rootPath = document.querySelector("#rootPathInput").value;
    saveState();
    showToast("写真フォルダを保存しました。");
    return;
  }

  if (target.id === "addAccountButton") {
    const handle = document.querySelector("#newHandleInput").value.trim();
    const name = document.querySelector("#newNameInput").value.trim() || handle;
    const tone = document.querySelector("#newToneInput").value;
    if (!handle.startsWith("@")) {
      showToast("アカウント名は @ から入力してください。");
      return;
    }
    const account = {
      id: `acct-${Date.now()}`,
      handle,
      name,
      audience: "未設定",
      tone,
      defaultTime: "21:00",
      autoApprove: false,
      tokenStatus: "未接続"
    };
    state.accounts.push(account);
    state.activeAccountId = account.id;
    saveState();
    render();
    showToast("アカウントを追加しました。");
    return;
  }

  if (target.dataset.activateAccount) {
    state.activeAccountId = target.dataset.activateAccount;
    saveState();
    render();
    showToast("運用アカウントを切り替えました。");
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "accountSelect") {
    state.activeAccountId = event.target.value;
    saveState();
    render();
    return;
  }

  if (["countryFilter", "regionFilter", "statusFilter"].includes(event.target.id)) {
    const key = event.target.id.replace("Filter", "");
    state.libraryFilters[key] = event.target.value;
    saveState();
    renderLibrary();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "searchInput") {
    state.libraryFilters.search = event.target.value;
    saveState();
    renderLibrary();
  }
});

render();
