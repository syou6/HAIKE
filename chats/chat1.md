# ひらく - 岡山市教員向けマッチングサービス

_Started 2026-06-27 03:58 UTC_

---

## User

「ひらく」（仮称）という、学校の先生向けWebサービスのUIをデザイン・プロトタイプ化してください。岡山市教育委員会の公認事業として、先生が授業テーマに合った地域の企業・団体を見つけて連携を依頼できるマッチングサービスです。

■ このサービスがやりたいこと
情報不足の解消が目的ではなく、「前年踏襲」という学校の組織文化の壁を越えて、先生が安心して新しい連携に一歩踏み出せるようにすること。文科省2023年の調査では、新しい取り組みを後押しする雰囲気を感じている教員は全体で約1割（12.8%）しかいない。だからこのプロダクトの本質的な価値は「探す手間の最小化」と「踏み出す心理的ハードルを下げること」。

■ 使う人
日々とても忙しい学校の先生（平日の平均勤務時間は小学校10時間45分・中学校11時間1分／文科省 令和4年度教員勤務実態調査）。外部への連絡に気後れしがち。ITスキルはバラバラ。GIGAスクール端末（Chromebook＝全国シェア最多）から、フィルタリングのかかった学校ネットワーク経由で使う。→ 専門知識ゼロでも、短い時間で、安心して「最初の一歩」を踏み出せることが最優先。

■ 設計で強調したい“勝ち筋”（差別化）
似たサービス（複業先生、出前授業どっとこむ、土曜学習応援団など）はどれも民間・任意の「外部人材／企業→学校」の出前授業マッチング。このプロダクトの違いは次の3点で、これを視覚的にもはっきり伝えてほしい：
・教育委員会公認の“市の公式システム”である安心（最重要・信頼の軸）
・行動変容を後押しする設計（提案理由の提示、前向きな言葉、初回アクションの軽さ）
・個人情報を扱わず、企業・団体の情報だけを載せる安心

■ 画面と流れ
1. ログイン：岡山市の既存アカウント（Google Workspace等）でのSSOを想定。システムに個人情報を新しく溜めない。
2. ホーム：「授業テーマを入力する」検索を主役に。検索窓ひとつから始められる。下に“よく選ばれるテーマ”チップ（例：地域の防災／農業と食／"働く"ってどういうこと？／まちの歴史）。
3. 候補一覧：テーマに合う連携先をカードで表示。各カードに必ず「提案理由」と「適合度（数値＋バー）」を見せる。載せるのは企業・団体の情報のみ（企業名・対応テーマ・プログラム例・エリア・実施形態・情報の更新日）。
4. 候補詳細：「お気に入り」と「問い合わせる」を明確なプライマリーボタンで。
5. 依頼・日程調整：候補日を選び、自動で下書きされた依頼文を確認・編集して送信。システム内で完結（これまでのWord文書の郵送を置き換える）。
6. 送信完了：依頼が届いたこと、記録が学校に残ることを伝える。
7. これまでの連携：過去のやりとりの記録一覧（担当者が異動してもノウハウが途切れない）。
※「岡山市教育委員会 公認」バッジを全画面で一貫して表示。

■ デザインの主役（ヒーロー）
「授業テーマを入れる→合う連携先が理由つきで出てくる」という検索体験。そして「教育委員会公認」という信頼表示。先生に探す時間の余裕がない前提で、迷わせない・待たせないことを最優先に。

■ 一番記憶に残る要素（シグネチャー）
「提案理由」。単なる企業リストではなく、“なぜあなたの授業に合うのか”を一言で見せることで、先生が安心して声をかけられる。ここを最も魅力的に作る。ただしAIを誇示するギミックにはしない（あくまで先生の安心のため）。

■ 信頼の設計
・教育委員会公認バッジと発行元の明示を全画面で一貫
・企業情報の提供元・更新日を表示
・「このシステムでは個人情報は扱いません。登録されているのは企業・団体の情報だけです」と明記
・初回アクションのハードルを下げるマイクロコピー（例：「まずはお気に入りだけでもOK。問い合わせは後からでも送れます」）

■ 配色（根拠：デジタル庁デザインシステム準拠／プライマリーは1色に絞る）
岡山＝「晴れの国」の空と陽光を想起させる方向で、冷たい行政システム風にしない。出発点の候補：
・背景（暖かみのある白）#FAF8F3
・文字（濃紺寄りの黒）#1A2233
・信頼の青＝プライマリー（主要ボタン・リンク）#0B5FB0
・陽光のオレンジ＝アクセント（適合度バー・公認バッジ・ハイライト。原則は明るい面＋濃い文字で使う）#E8911C ／ 濃い版 #B9720E
・つながりの緑＝成功・タグ #2E7D6B
・罫線/面 #ECE6DC・#F4EEE3
※すべての文字と背景の組み合わせはコントラスト比4.5:1以上を必ず満たすこと。満たさない場合は色の明度を調整する（例：オレンジのボタンに白文字を載せるなら、白文字が4.5:1を満たす濃さまで暗くする）。

■ タイポグラフィ
可読性の高い日本語ゴシック。少し丸みを持たせて「公的だけど温かい」を両立。本文は16px相当以上、行間にゆとり。見出しは同じゴシックの太いウェイトで字間を締めてメリハリを出す。日付や適合度などの数字は等幅系の書体にして“ちゃんと動くシステム”の信頼感を出す。

■ 動き
カードがふわっと現れる、適合度バーが伸びる程度に抑制。動きを減らす設定（prefers-reduced-motion）を尊重して、その場合はアニメーションを止める。

■ トーン＆コピー
公的な正確さと、現場の先生への共感を両立。専門用語やシステム都合の言葉は使わず、人が認識する言葉で、前向きに短く。操作は「何が起きるか」をそのまま書き、流れの最初から最後まで言葉を統一する（例：ボタン「問い合わせる」→送信後の見出し「問い合わせを送りました」）。エラーや空の状態も、何が起きて・どうすればいいかを案内に変える（例：「ぴったりの連携先はまだ見つかりません。テーマを少し変えるか、近い候補から見てみましょう」）。

■ 必ず満たすアクセシビリティ要件（自治体の標準仕様）
JIS X 8341-3:2016 レベルAA／デジタル庁デザインシステムに準拠：
・テキストと背景のコントラスト比4.5:1以上、UI部品・境界線・フォーカス枠は隣接色と3:1以上
・色だけで情報や状態を区別しない（適合度・必須・エラーは文字やアイコンも併用）
・キーボードだけで全機能を操作でき、フォーカスが常に見える
・本文16px相当以上、タップ領域は十分大きく（目安44px）
・画像に代替テキスト、フォームはラベルと明示的なエラー表示
・prefers-reduced-motion／強制カラーモードに対応

■ 技術・利用環境の制約
・ブラウザで完結（ChromeOS／Chromebookが学校端末で最多前提）。SSO（市のGoogle Workspace等）を想定し、個人情報を新規に溜めない。
・低速・フィルタリング環境でも軽快に動くよう、外部依存や重い演出は最小限。

■ 岡山市固有の制約（画面に反映）
・実証フェーズで扱うのは企業・団体の情報のみ。個人情報は画面に出さない（先生の識別は市側の認証に委ねる前提）。

■ やってほしくないこと
・冷たい行政システム風（密な表組み・ヘアライン・角ゼロ・無機質）にしない
・量産AIっぽいテンプレ（クリーム背景＋セリフ＋テラコッタ／真っ黒背景＋蛍光1色／新聞風ヘアライン）を避ける
・色だけで状態を伝えない
・AI感を誇示するギミックにしない

※「ひらく」は仮の名前です。より良い案があれば提案してください。

## Assistant

This is an exceptionally detailed brief. Before I build, let me confirm a few scope decisions that meaningfully change the work — and quickly check the available fonts.

A note: the attached **ふわっとDo** design system is a pastel kawaii Todo app, which conflicts directly with your explicit spec (デジタル庁準拠, the 晴れの国 palette, "冷たくしない but 公的"). Your brief is its own complete design system, so I'll follow *your* spec precisely and only borrow safe primitives (Japanese gothic fonts) from the system. Flagging so we're aligned.

_[tool: list_files]_

_[tool: questions_v2]_

## User

Questions answered:
- scope: 7画面すべてを遷移できるプロトタイプ（ログイン→ホーム→一覧→詳細→依頼→完了→これまでの連携）
- variations: 1方向に絞って完成度高く
- frame: Decide for me

## Assistant

Clear. Let me check the design system project for usable Japanese gothic fonts, then build.

_[tool: list_files]_

_[tool: read_file]_

This is a rich, well-specified brief. The attached design system (ふわっとDo) is a pastel kawaii Todo app and doesn't fit — I'll follow *your* spec precisely (デジタル庁準拠, 晴れの国 palette, Zen Maru Gothic for the warm-but-official gothic, IBM Plex Mono for numbers/dates). Building the full 7-screen flow as one navigable prototype.

_[tool: update_todos]_

Now building the full prototype. Writing the logic first, then the template.

_[tool: dc_write]_

The logic class didn't get applied when the stream was interrupted, so I'll rewrite the complete file — with the full working logic **and** mobile-responsive optimization baked in. (Keeping the brief's デジタル庁-aligned palette + Zen Maru Gothic from the design system, as flagged.)

For responsiveness in an inline-styled DC, I'm layering a small `@media` override block (the one thing inline styles genuinely can't express) keyed to `data-r` attributes, so desktop paints immediately and narrow screens reflow cleanly.

_[tool: dc_write]_

Let me verify it renders and walk the flow.

_[tool: show_html]_

_[tool: show_html]_

Login screen renders cleanly. Let me check the key signature screens (results + detail) and mobile.

_[tool: multi_screenshot]_

Flow works end-to-end — the signature 提案理由 callout, the 適合度 number+bar+word (color-independent), and the persistent 公認 badge all render as intended. Let me finalize.

_[tool: update_todos]_

7画面すべて完成しました。ログインから操作してみてください。

_[tool: ready_for_verification]_

「ひらく」7画面のプロトタイプができました。ログイン画面から実際に操作して全フローを通せます。

設計のポイント:
- **シグネチャー「合う理由」**を一覧・詳細の両方で最も目立つ要素に。AI感は出さず「あなたの授業に合う理由」として温かく提示
- **公認バッジ**を全画面のヘッダー・フッター・ログインに一貫表示。URL/ChromeOSのブラウザ枠で「市の公式システム」感を補強
- **適合度**は数値＋バー＋言葉（とても高い/高い/高め）で、色だけに頼らず伝達。数字は等幅（IBM Plex Mono）
- **行動を後押しするコピー**:「前年と同じでなくて、だいじょうぶ」「まずはお気に入りだけでもOK」など、初回アクションを軽く
- **個人情報を扱わない**旨をログイン・ホーム・各フッターに明記
- ブリーフの晴れの国パレット（信頼の青/陽光オレンジ/つながりの緑）で、全テキストがコントラスト4.5:1以上。フォーカス枠・キーボード操作・reduced-motion対応
- **スマホ最適化**:狭幅でカードが縦積み、ヘッダーが省スペース化、検索ボタンが全幅になるよう調整済み

なお、添付の「ふわっとDo」デザインシステムはパステルかわいい系のTodoアプリ用で、今回の自治体向け要件（デジタル庁準拠・冷たくしないが公的）とは方向性が異なるため、ブリーフの配色指定を採用し、共通して使える丸ゴシック（Zen Maru Gothic）だけ流用しています。

次にやれること:候補が0件のときの空状態画面、検索語による候補の絞り込み挙動、メール下書きへの候補日の自動差し込みなども追加できます。

