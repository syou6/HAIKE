/* ============================================================
   ひらく — 岡山市教育マッチング
   Vanilla implementation of the 7-screen prototype.
   No build step, no runtime dependencies.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- State ---------- */
  var state = {
    screen: "login",                  // login | home | results | detail | request | sent | history
    query: "",
    theme: '"働く"ってどういうこと？',
    selectedId: "yamate",
    favorites: ["setouchi"],
    pickedDates: ["d2"],
    draft: "",
    sent: false
  };

  /* ---------- Data ---------- */
  var allChips = [
    { id: "bousai",   icon: "🛟",  label: "地域の防災" },
    { id: "nougyou",  icon: "🌾",  label: "農業と食" },
    { id: "hataraku", icon: "🛠️", label: '"働く"ってどういうこと？' },
    { id: "rekishi",  icon: "🏯",  label: "まちの歴史" },
    { id: "kankyou",  icon: "🌊",  label: "川と海の環境" },
    { id: "fukushi",  icon: "🤝",  label: "福祉とまちづくり" }
  ];

  var companies = [
    {
      id: "yamate", name: "ヤマテ精機 株式会社", category: "ものづくり", fit: 94, area: "岡山市北区",
      reason: "“働く”を、地域のものづくりの現場から学べます。工場見学と、若手社員による出張授業の両方に対応しています。",
      themes: ["\"働く\"を知る", "ものづくり", "キャリア教育"],
      format: "来校・受入の両方", updated: "2025-05-12",
      programs: [
        { title: "工場見学「ものができるまで」", detail: "製造ラインを見学（所要約2時間）。安全に配慮し、低学年でも参加できます。" },
        { title: "出張授業「わたしの仕事」", detail: "若手社員が教室で仕事のやりがいを話します（45分・1コマ）。" }
      ]
    },
    {
      id: "shinkin", name: "おかやま未来信用組合", category: "金融", fit: 88, area: "岡山市内全域",
      reason: "お金と仕事のつながりを、地域の金融の視点でやさしく。低学年向けの教材も用意があります。",
      themes: ["\"働く\"を知る", "お金と暮らし", "地域経済"],
      format: "来校（出張授業）", updated: "2025-04-28",
      programs: [
        { title: "出張授業「はたらくとお金」", detail: "仕事とお金のつながりを、すごろく教材で学びます（45分）。" },
        { title: "職場たんけん", detail: "窓口や金庫の裏側を見学できます（中学年〜）。" }
      ]
    },
    {
      id: "setouchi", name: "NPO法人 せとうちキャリアラボ", category: "キャリア支援", fit: 85, area: "岡山市・倉敷市",
      reason: "いろいろな職業の大人と出会えるワークショップ形式。“働く”の多様さを、子どもが自分の言葉で考えられます。",
      themes: ["\"働く\"を知る", "多様な大人との出会い", "探究学習"],
      format: "来校（複数名で実施）", updated: "2025-05-03",
      programs: [
        { title: "おしごとインタビュー", detail: "様々な職業の大人に子どもが質問します（2コマ）。" },
        { title: "未来の名刺づくり", detail: "なりたい自分を名刺にして発表します（1コマ）。" }
      ]
    },
    {
      id: "maruzen", name: "マルゼンフードサービス", category: "食品・小売", fit: 78, area: "岡山市南区",
      reason: "身近なスーパーの裏側から“働く”を体感。商品が店頭に並ぶまでの仕事を見学できます。",
      themes: ["\"働く\"を知る", "食と流通", "地域のお店"],
      format: "受入（店舗見学）", updated: "2025-03-19",
      programs: [
        { title: "バックヤード見学", detail: "品出し・値付けなど店の裏側を見学します（90分）。" },
        { title: "お店の人にきいてみよう", detail: "店長へのインタビュー時間つき。" }
      ]
    }
  ];

  var dateOptions = [
    { id: "d1", date: "6月18日(水)", slot: "3・4限" },
    { id: "d2", date: "6月20日(金)", slot: "5限" },
    { id: "d3", date: "6月25日(水)", slot: "2限" },
    { id: "d4", date: "7月 2日(水)", slot: "5・6限" }
  ];

  var baseHistory = [
    { id: "h1", name: "ヤマテ精機 株式会社", theme: "ものづくり", date: "2024-11-08", status: "連携済み", note: "5年2組・工場見学を実施。次年度も継続予定。", kind: "done" },
    { id: "h2", name: "岡山市消防局 出前講座", theme: "地域の防災", date: "2024-09-30", status: "連携済み", note: "4年生・防災教室を実施しました。", kind: "done" },
    { id: "h3", name: "みなみ農園", theme: "農業と食", date: "2024-06-14", status: "連携済み", note: "3年生・田植え体験でお世話になりました。", kind: "done" }
  ];

  /* ---------- Derived helpers ---------- */
  function fitWord(f) { return f >= 90 ? "とても高い" : (f >= 80 ? "高い" : "高め"); }
  function today() { return "2025-06-11"; }

  function buildDraft(c) {
    return c.name + " ご担当者さま\n\n" +
      "はじめてご連絡いたします。岡山市立旭東小学校でございます。\n\n" +
      "「" + state.theme + "」をテーマにした授業で、貴団体のお力をお借りできないかと考え、ご連絡いたしました。" +
      "子どもたちに、地域で働く方々の姿を直接見せたいと思っています。\n\n" +
      "候補日は、この依頼に添えた日程のとおりです。実施の可否や内容について、一度ご相談させていただけますとうれしいです。\n\n" +
      "ご検討のほど、どうぞよろしくお願いいたします。\n\n岡山市立旭東小学校";
  }

  function selected() {
    var s = companies.filter(function (c) { return c.id === state.selectedId; })[0];
    return s || companies[0];
  }

  /* ---------- Utilities ---------- */
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function scrollTop() { try { window.scrollTo(0, 0); } catch (e) {} }

  /* ---------- SVG icons ---------- */
  var ICON = {
    lock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 10V8a6 6 0 1112 0v2" stroke="#2E7D6B" stroke-width="2" stroke-linecap="round"/><rect x="4" y="10" width="16" height="10" rx="2.5" fill="#2E7D6B"/></svg>',
    shield: function (sz) {
      sz = sz || 18;
      return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" fill="#2E7D6B"/><path d="M9 12l2 2 4-4.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    },
    search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="#8F8674" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="#8F8674" stroke-width="2" stroke-linecap="round"/></svg>',
    star: function (sz) {
      sz = sz || 15;
      return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.5 6.5L21 9l-5 4.2L17.5 20 12 16.3 6.5 20 8 13.2 3 9l6.5-.5L12 2z" fill="#E8911C"/></svg>';
    },
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="#2E7D6B" stroke-width="1.8"/><path d="M12 11v5M12 8h.01" stroke="#2E7D6B" stroke-width="2" stroke-linecap="round"/></svg>',
    bigcheck: '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" stroke="#2E7D6B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    heart: function (filled) {
      return '<svg width="19" height="19" viewBox="0 0 24 24" fill="' + (filled ? "#E8911C" : "none") + '" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9C1 9 2.5 5.5 6 5.5c2 0 3 1.2 4 2.5 1-1.3 2-2.5 4-2.5 3.5 0 5 3.5 3.5 6.5C19 16.5 12 21 12 21z" stroke="' + (filled ? "#B9720E" : "#5E6675") + '" stroke-width="1.7"/></svg>';
    }
  };

  /* ---------- Reusable fragments ---------- */
  function fitAria(c) { return "テーマとの適合度 " + c.fit + "パーセント、" + fitWord(c.fit); }

  function reasonBlock(reasonText, extraClass) {
    return '<div class="reason ' + (extraClass || "") + '">' +
      '<span class="reason-label">' + ICON.star(15) + 'あなたの授業に合う理由</span>' +
      '<p class="reason-text">' + esc(reasonText) + "</p>" +
      "</div>";
  }

  /* ---------- Screen renderers ---------- */
  function loginScreen() {
    return '' +
    '<div class="login">' +
      '<div class="login-inner">' +
        '<div class="login-head">' +
          '<span class="login-logo" aria-hidden="true">ひ</span>' +
          "<h1>ひらく</h1>" +
          "<p>授業のテーマに合う、地域の連携先を見つける。<br>岡山市の先生のためのサービスです。</p>" +
        "</div>" +
        '<div class="login-card">' +
          '<span class="login-badge">' +
            '<span class="badge-icon" aria-hidden="true">認</span>' +
            '<span class="badge-text">岡山市教育委員会 公認システム</span>' +
          "</span>" +
          '<button type="button" class="btn-primary login-sso" data-action="goHome">' +
            '<span class="sso-g" aria-hidden="true">G</span>岡山市のアカウントでログイン' +
          "</button>" +
          '<p class="login-fine">学校で使っている Google Workspace のアカウントで入れます。<br>新しいパスワードは要りません。</p>' +
          '<div class="login-privacy">' + ICON.shield(18) +
            "<p>このシステムでは<strong>個人情報は扱いません</strong>。登録されているのは企業・団体の情報だけです。</p>" +
          "</div>" +
        "</div>" +
        '<p class="login-ver mono">提供元：岡山市教育委員会　実証フェーズ ver.0.9</p>' +
      "</div>" +
    "</div>";
  }

  function homeScreen() {
    var chips = allChips.map(function (ch) {
      return '<button type="button" class="chip" data-action="pickChip" data-id="' + ch.id + '">' +
        '<span class="chip-icon" aria-hidden="true">' + ch.icon + "</span>" + esc(ch.label) +
        "</button>";
    }).join("");

    return '' +
    '<div class="home">' +
      '<div class="home-inner">' +
        '<div class="home-head">' +
          '<p class="home-kicker">前年と同じでなくて、だいじょうぶ。</p>' +
          '<h1 class="home-h1">授業のテーマを入れると、<br>合う連携先が<span class="hl">理由つき</span>で見つかります。</h1>' +
          '<p class="home-sub">さがすのは検索窓ひとつから。気になる候補は、まずお気に入りに入れるだけでもOKです。</p>' +
        "</div>" +
        '<form class="search" id="search-form">' +
          '<label for="search-input" class="visually-hidden">授業のテーマ</label>' +
          '<span class="search-icon" aria-hidden="true">' + ICON.search + "</span>" +
          '<input id="search-input" class="search-input" type="text" value="' + esc(state.query) + '" placeholder="例：&quot;働く&quot;ってどういうこと？" autocomplete="off">' +
          '<button type="submit" class="search-btn">連携先をさがす</button>' +
        "</form>" +
        '<div class="chips-block">' +
          '<p class="chips-title">よく選ばれるテーマ</p>' +
          '<div class="chips">' + chips + "</div>" +
        "</div>" +
        '<div class="info-strip home-trust">' + ICON.shield(20) +
          "<p><strong>安心してお使いいただけます。</strong>　岡山市教育委員会が運営する公認のしくみです。掲載しているのは企業・団体の情報だけで、先生やお子さんの個人情報は扱いません。</p>" +
        "</div>" +
      "</div>" +
    "</div>";
  }

  function resultsScreen() {
    var cards = companies.map(function (c) {
      return '' +
      '<button type="button" class="card" data-action="openDetail" data-id="' + c.id + '">' +
        '<div class="card-row">' +
          '<div class="card-main">' +
            '<div class="card-meta">' +
              '<span class="category-tag">' + esc(c.category) + "</span>" +
              '<span class="card-area">' + esc(c.area) + "</span>" +
            "</div>" +
            '<h2 class="card-name">' + esc(c.name) + "</h2>" +
            reasonBlock(c.reason) +
            '<div class="card-facts">' +
              "<span>実施形態：<strong>" + esc(c.format) + "</strong></span>" +
              '<span class="upd mono">更新 ' + esc(c.updated) + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="fit-col">' +
            '<span class="fit-label">テーマとの適合度</span>' +
            '<div class="fit-figure">' +
              '<span class="fit-num mono">' + c.fit + "</span>" +
              '<span class="fit-pct">%</span>' +
              '<span class="fit-word">' + fitWord(c.fit) + "</span>" +
            "</div>" +
            '<div class="fit-track" role="img" aria-label="' + esc(fitAria(c)) + '">' +
              '<span class="fit-fill" style="width:' + c.fit + '%"></span>' +
            "</div>" +
            '<span class="fit-more">詳しく見る<span aria-hidden="true">→</span></span>' +
          "</div>" +
        "</div>" +
      "</button>";
    }).join("");

    return '' +
    '<div class="results">' +
      '<div class="results-inner">' +
        '<button type="button" class="back-link" data-action="goHome"><span aria-hidden="true">←</span>テーマを変える</button>' +
        '<div class="results-head">' +
          "<div>" +
            '<p class="results-eyebrow">このテーマに合う連携先</p>' +
            '<h1 class="results-h1">「' + esc(state.theme) + "」</h1>" +
          "</div>" +
          '<p class="results-count"><span class="n mono">' + companies.length + "</span> 件の候補が見つかりました</p>" +
        "</div>" +
        '<p class="results-lead">適合度の高い順にならんでいます。それぞれに<strong>「合う理由」</strong>を添えました。気になる候補から見てみてください。</p>' +
        '<div class="cards">' + cards + "</div>" +
        '<div class="results-empty">' +
          "<p>ぴったりが見つからないときは、テーマを少し変えてみてください。<br>「働く」「ものづくり」「地域の人」など、短い言葉のほうが見つかりやすいです。</p>" +
        "</div>" +
        '<p class="source-note mono">情報の提供元：岡山市教育委員会　各社が登録した内容を掲載しています</p>' +
      "</div>" +
    "</div>";
  }

  function detailScreen() {
    var sel = selected();
    var isFav = state.favorites.indexOf(sel.id) !== -1;
    var themesText = sel.themes.join("　/　");
    var programs = sel.programs.map(function (p) {
      return '<div class="program">' +
        '<span class="program-dot" aria-hidden="true">●</span>' +
        "<div>" +
          '<p class="program-title">' + esc(p.title) + "</p>" +
          '<p class="program-detail">' + esc(p.detail) + "</p>" +
        "</div>" +
      "</div>";
    }).join("");

    return '' +
    '<div class="detail">' +
      '<div class="detail-inner">' +
        '<button type="button" class="back-link" data-action="goResults"><span aria-hidden="true">←</span>候補一覧にもどる</button>' +
        '<div class="detail-card">' +
          '<div class="detail-meta">' +
            '<span class="category-tag">' + esc(sel.category) + "</span>" +
            '<span class="detail-area">' + esc(sel.area) + "</span>" +
          "</div>" +
          '<h1 class="detail-name">' + esc(sel.name) + "</h1>" +
          '<div class="detail-top">' +
            reasonBlock(sel.reason, "detail-reason") +
            '<div class="detail-fit">' +
              '<span class="fit-label">テーマとの適合度</span>' +
              '<div class="fit-figure">' +
                '<span class="fit-num mono">' + sel.fit + "</span>" +
                '<span class="fit-pct">%</span>' +
              "</div>" +
              '<div class="fit-track" role="img" aria-label="' + esc(fitAria(sel)) + '">' +
                '<span class="fit-fill" style="width:' + sel.fit + '%"></span>' +
              "</div>" +
              '<span class="fit-word">' + fitWord(sel.fit) + "</span>" +
            "</div>" +
          "</div>" +
          "<hr>" +
          "<h2>プログラム例</h2>" +
          '<div class="programs">' + programs + "</div>" +
          "<h2>基本情報</h2>" +
          '<div class="basic-grid">' +
            '<div class="basic-cell"><p class="basic-key">対応テーマ</p><p class="basic-val">' + esc(themesText) + "</p></div>" +
            '<div class="basic-cell"><p class="basic-key">エリア</p><p class="basic-val">' + esc(sel.area) + "</p></div>" +
            '<div class="basic-cell"><p class="basic-key">実施形態</p><p class="basic-val">' + esc(sel.format) + "</p></div>" +
            '<div class="basic-cell"><p class="basic-key">情報の更新日</p><p class="basic-val mono">' + esc(sel.updated) + "</p></div>" +
          "</div>" +
          '<p class="detail-provenance mono">提供元：岡山市教育委員会　／　この内容は ' + esc(sel.name) + " が登録したものです</p>" +
        "</div>" +
        '<div class="detail-actions">' +
          '<div class="detail-actions-row">' +
            '<button type="button" class="fav-btn' + (isFav ? " is-fav" : "") + '" data-action="toggleFav" aria-pressed="' + (isFav ? "true" : "false") + '">' +
              ICON.heart(isFav) + (isFav ? "お気に入り済み" : "お気に入りに入れる") +
            "</button>" +
            '<button type="button" class="btn-primary" data-action="goRequest">問い合わせる</button>' +
          "</div>" +
          '<p class="detail-actions-note">まずはお気に入りだけでもOK。問い合わせは後からでも送れます。</p>' +
        "</div>" +
      "</div>" +
    "</div>";
  }

  function requestScreen() {
    var sel = selected();
    var dates = dateOptions.map(function (d) {
      var on = state.pickedDates.indexOf(d.id) !== -1;
      return '<button type="button" class="date' + (on ? " is-on" : "") + '" data-action="toggleDate" data-id="' + d.id + '" aria-pressed="' + (on ? "true" : "false") + '">' +
        '<span class="date-box" aria-hidden="true">' + (on ? "✓" : "") + "</span>" +
        '<span class="date-date mono">' + esc(d.date) + "</span>" +
        '<span class="date-slot">' + esc(d.slot) + "</span>" +
      "</button>";
    }).join("");

    return '' +
    '<div class="request">' +
      '<div class="request-inner">' +
        '<button type="button" class="back-link" data-action="goDetail"><span aria-hidden="true">←</span>もどる</button>' +
        '<h1 class="request-h1">' + esc(sel.name) + " に問い合わせる</h1>" +
        '<p class="request-lead">候補日をえらんで、下書きを確認したら送るだけ。むずかしい文章を考える必要はありません。</p>' +
        '<div class="step-card">' +
          '<div class="step-head">' +
            '<span class="step-num mono" aria-hidden="true">1</span>' +
            "<h2>候補日をえらぶ <small>（いくつ選んでもOK）</small></h2>" +
          "</div>" +
          '<p class="step-note">先方が調整しやすいよう、2つ以上えらぶのがおすすめです。</p>' +
          '<div class="dates">' + dates + "</div>" +
        "</div>" +
        '<div class="step-card">' +
          '<div class="step-head">' +
            '<span class="step-num mono" aria-hidden="true">2</span>' +
            "<h2>依頼文を確認する</h2>" +
          "</div>" +
          '<p class="step-note">下書きを用意しました。そのまま送っても、書き直してもOKです。</p>' +
          '<label for="draft-area" class="visually-hidden">依頼文</label>' +
          '<textarea id="draft-area" class="draft" rows="9"></textarea>' +
        "</div>" +
        '<div class="info-strip request-info">' + ICON.info +
          "<p>送信すると、相手にメールでお知らせが届きます。このやりとりは<strong>学校の記録として残る</strong>ので、担当が代わっても引き継げます。郵送やWord文書は要りません。</p>" +
        "</div>" +
        '<button type="button" class="btn-primary request-send" data-action="sendRequest">この内容で問い合わせを送る</button>' +
      "</div>" +
    "</div>";
  }

  function sentScreen() {
    var sel = selected();
    return '' +
    '<div class="sent">' +
      '<div class="sent-inner">' +
        '<span class="sent-check" aria-hidden="true">' + ICON.bigcheck + "</span>" +
        "<h1>問い合わせを送りました</h1>" +
        '<p class="sent-lead">' + esc(sel.name) + " にお知らせが届きました。<br>お返事を待ちましょう。最初の一歩、おつかれさまでした。</p>" +
        '<div class="sent-summary">' +
          '<div class="sent-row"><span class="k">連携先</span><span class="v">' + esc(sel.name) + "</span></div>" +
          '<div class="sent-row"><span class="k">授業テーマ</span><span class="v reg">' + esc(state.theme) + "</span></div>" +
          '<div class="sent-row"><span class="k">送信日</span><span class="v reg mono">' + esc(today()) + "</span></div>" +
          '<div class="sent-row"><span class="k">状態</span><span class="status-pill"><span aria-hidden="true">●</span>お返事まち</span></div>' +
        "</div>" +
        '<div class="sent-actions">' +
          '<button type="button" class="btn-primary" data-action="goHistory">これまでの連携を見る</button>' +
          '<button type="button" class="btn-secondary" data-action="goHome">ホームにもどる</button>' +
        "</div>" +
      "</div>" +
    "</div>";
  }

  function historyScreen() {
    var list = baseHistory.slice();
    if (state.sent) {
      var sel = selected();
      list = [{
        id: "new", name: sel.name, theme: state.theme, date: today(),
        status: "お返事まち", note: "問い合わせを送信しました。お返事を待っています。", kind: "pending"
      }].concat(baseHistory);
    }
    var items = list.map(function (h) {
      var pending = h.kind === "pending";
      return '<div class="history-item">' +
        '<div class="history-main">' +
          '<div class="history-meta">' +
            '<span class="category-tag">' + esc(h.theme) + "</span>" +
            '<span class="history-date mono">' + esc(h.date) + "</span>" +
          "</div>" +
          '<p class="history-name">' + esc(h.name) + "</p>" +
          '<p class="history-note">' + esc(h.note) + "</p>" +
        "</div>" +
        '<span class="history-status ' + (pending ? "pending" : "done") + '">' +
          '<span aria-hidden="true">' + (pending ? "●" : "✓") + "</span>" + esc(h.status) +
        "</span>" +
      "</div>";
    }).join("");

    return '' +
    '<div class="history">' +
      '<div class="history-inner">' +
        "<h1>これまでの連携</h1>" +
        '<p class="history-lead">学校に残る記録です。担当の先生が代わっても、ここを見ればこれまでのやりとりが分かります。</p>' +
        '<div class="history-list">' + items + "</div>" +
        '<p class="source-note mono" style="margin-top:22px">記録の保管：岡山市教育委員会　／　個人情報は含まれません</p>' +
      "</div>" +
    "</div>";
  }

  /* ---------- Persistent chrome ---------- */
  function headerHTML() {
    if (state.screen === "login") return "";
    var appActive = state.screen !== "history";
    var histActive = state.screen === "history";
    return '' +
    '<header class="app-header">' +
      '<div class="hdr-left">' +
        '<button type="button" class="brand-btn" data-action="goHome" aria-label="ひらく ホームへ">' +
          '<span class="brand-logo" aria-hidden="true">ひ</span>' +
          '<span class="brand-name">ひらく</span>' +
        "</button>" +
        '<span class="badge">' +
          '<span class="badge-icon" aria-hidden="true">認</span>' +
          '<span class="badge-text">岡山市教育委員会 公認</span>' +
        "</span>" +
      "</div>" +
      '<nav class="nav" aria-label="メインメニュー">' +
        '<button type="button" class="nav-btn' + (appActive ? " is-active" : "") + '" data-action="goHome">さがす</button>' +
        '<button type="button" class="nav-btn' + (histActive ? " is-active" : "") + '" data-action="goHistory">これまでの連携</button>' +
        '<span class="school">' +
          '<span class="school-logo" aria-hidden="true">旭東</span>' +
          '<span class="school-name">岡山市立<br>旭東小学校</span>' +
        "</span>" +
      "</nav>" +
    "</header>";
  }

  function footerHTML() {
    if (state.screen === "login") return "";
    return '' +
    '<footer class="app-footer">' +
      '<span class="footer-left">' +
        '<span class="footer-badge" aria-hidden="true">認</span>' +
        "岡山市教育委員会 公認システム「ひらく」" +
      "</span>" +
      '<span class="footer-note">このシステムでは個人情報を扱いません。掲載しているのは企業・団体の情報だけです。</span>' +
    "</footer>";
  }

  function screenHTML() {
    switch (state.screen) {
      case "login":   return loginScreen();
      case "home":    return homeScreen();
      case "results": return resultsScreen();
      case "detail":  return detailScreen();
      case "request": return requestScreen();
      case "sent":    return sentScreen();
      case "history": return historyScreen();
      default:        return loginScreen();
    }
  }

  /* ---------- Render ---------- */
  var root;
  function render() {
    root.innerHTML =
      '<div class="browser-chrome">' +
        '<div class="bc-dots"><span class="bc-dot r"></span><span class="bc-dot y"></span><span class="bc-dot g"></span></div>' +
        '<div class="bc-url">' + ICON.lock + '<span class="mono">hiraku.okayama-c.ed.jp</span></div>' +
        '<span class="bc-os mono">ChromeOS</span>' +
      "</div>" +
      headerHTML() +
      '<div class="screen-body"><div class="screen">' + screenHTML() + "</div></div>" +
      footerHTML();

    // Textarea value is set as a property (avoids HTML-escaping a multiline draft).
    var ta = document.getElementById("draft-area");
    if (ta) ta.value = state.draft;
  }

  /* ---------- Actions ---------- */
  function go(screen) { state.screen = screen; render(); scrollTop(); }

  function openDetail(id) { state.selectedId = id; go("detail"); }

  function pickChip(id) {
    var ch = allChips.filter(function (c) { return c.id === id; })[0];
    if (!ch) return;
    state.theme = ch.label;
    state.query = ch.label;
    go("results");
  }

  function submitSearch() {
    var input = document.getElementById("search-input");
    var q = ((input && input.value) || state.query || "").trim();
    state.query = q;
    state.theme = q || '"働く"ってどういうこと？';
    go("results");
  }

  function toggleFav() {
    var id = selected().id;
    var i = state.favorites.indexOf(id);
    if (i === -1) state.favorites.push(id); else state.favorites.splice(i, 1);
    render();
  }

  function toggleDate(id) {
    var i = state.pickedDates.indexOf(id);
    if (i === -1) state.pickedDates.push(id); else state.pickedDates.splice(i, 1);
    render();
  }

  function goRequest() {
    var c = selected();
    if (!state.draft) state.draft = buildDraft(c);
    go("request");
  }

  function sendRequest() { state.sent = true; go("sent"); }

  var actions = {
    goHome: function () { go("home"); },
    goHistory: function () { go("history"); },
    goResults: function () { go("results"); },
    goDetail: function () { go("detail"); },
    goRequest: goRequest,
    sendRequest: sendRequest,
    openDetail: openDetail,
    pickChip: pickChip,
    toggleFav: toggleFav,
    toggleDate: toggleDate
  };

  /* ---------- Event wiring (delegated; survives re-renders) ---------- */
  function wire() {
    root.addEventListener("click", function (e) {
      var el = e.target.closest("[data-action]");
      if (!el || !root.contains(el)) return;
      var fn = actions[el.getAttribute("data-action")];
      if (fn) { e.preventDefault(); fn(el.getAttribute("data-id")); }
    });

    root.addEventListener("submit", function (e) {
      if (e.target && e.target.id === "search-form") {
        e.preventDefault();
        submitSearch();
      }
    });

    // Keep inputs controlled WITHOUT re-rendering (preserves focus & caret).
    root.addEventListener("input", function (e) {
      if (!e.target) return;
      if (e.target.id === "search-input") state.query = e.target.value;
      else if (e.target.id === "draft-area") state.draft = e.target.value;
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    root = document.getElementById("app");
    wire();
    render();
  });
})();
