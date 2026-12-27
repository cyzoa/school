/* LifeX School SEO/GEO/AEO i18n layer (EN/KO/JA/ZH).
   JA/ZH copy is a machine-translation draft, not yet native-reviewed.
   ZH is served with noindex until reviewed (same policy as PRIME-X).
   Language variants use ?lang= URLs declared via hreflang; the static
   HTML default is English, so crawlers that do not render JS see EN. */
(function () {
  var LOCALES = { en: 'en_US', ko: 'ko_KR', ja: 'ja_JP', zh: 'zh_CN' };
  var META = {
    '/': {
      en: ['Self-Discovery Questions & Reflection Course | LifeX School', 'A four-step course for self-discovery through better questions: free COMMON lessons, then DISCOVERY, CREATE and BUILD — six lessons each, at your own pace.'],
      ko: ['자기발견 질문과 자기성찰 코스 | LifeX School', '좋은 질문으로 나를 알아가는 4단계 코스. 무료 COMMON 레슨 6개부터 DISCOVERY·CREATE·BUILD까지, 단계마다 레슨 6개씩 자기 속도로 배웁니다.'],
      ja: ['自己発見の質問と自己省察コース | LifeX School', '良い質問で自分を知る4段階コース。無料のCOMMONレッスン6つから、DISCOVERY・CREATE・BUILDまで、各段階6レッスンを自分のペースで学べます。'],
      zh: ['自我发现的问题与自我反思课程 | LifeX School', '通过好问题认识自己的四阶段课程。从免费的COMMON六节课开始，到DISCOVERY、CREATE、BUILD，每阶段六节课，按自己的节奏学习。']
    },
    '/common': {
      en: ['COMMON — Free lessons from Discovery | LifeX School', 'Six short free lessons: respect before questions, the Question Mine, WE, memory sovereignty, and direction over destination.'],
      ko: ['COMMON — 『Discovery』 무료 레슨 | LifeX School', '무료 레슨 6개: 존중, 질문 광산, WE, 기억 주권, 목적지보다 방향.'],
      ja: ['COMMON — 『Discovery』無料レッスン | LifeX School', '無料レッスン6つ：尊敬、質問の鉱山、WE、記憶の主権、目的地より方向。'],
      zh: ['COMMON — 《Discovery》免费课程 | LifeX School', '六节免费课程：尊重、问题矿藏、WE、记忆主权、方向重于目的地。']
    },
    '/discovery': {
      en: ['DISCOVERY — Practising asking questions | LifeX School', 'Six lessons on asking questions, from THE QUESTION. Lesson 1 preview open; purchases coming soon.'],
      ko: ['DISCOVERY — 질문하기 연습 | LifeX School', '『THE QUESTION』에서 가져온 질문하기 레슨 6개. 레슨 1 미리보기 공개, 구매 준비 중.'],
      ja: ['DISCOVERY — 質問する練習 | LifeX School', '『THE QUESTION』から、質問するレッスン6つ。レッスン1はプレビュー公開中、購入は準備中。'],
      zh: ['DISCOVERY — 提问练习 | LifeX School', '源自《THE QUESTION》的六节提问课程。第1课预览开放，购买即将开放。']
    },
    '/create': {
      en: ['CREATE — Practising imagination | LifeX School', 'Six lessons on imagining, from My Only Friend. Lesson 1 preview open; purchases coming soon.'],
      ko: ['CREATE — 상상하기 연습 | LifeX School', '『My Only Friend』에서 가져온 상상하기 레슨 6개. 레슨 1 미리보기 공개, 구매 준비 중.'],
      ja: ['CREATE — 想像する練習 | LifeX School', '『My Only Friend』から、想像するレッスン6つ。レッスン1はプレビュー公開中、購入は準備中。'],
      zh: ['CREATE — 想象练习 | LifeX School', '源自《My Only Friend》的六节想象课程。第1课预览开放，购买即将开放。']
    },
    '/build': {
      en: ['BUILD — Making it real | LifeX School', 'Six implementation lessons for one full practice loop. Lesson 1 preview open; purchases coming soon.'],
      ko: ['BUILD — 실현하기 | LifeX School', '실전 순환 한 바퀴를 도는 레슨 6개. 레슨 1 미리보기 공개, 구매 준비 중.'],
      ja: ['BUILD — 実現する | LifeX School', '実践ループを一周するレッスン6つ。レッスン1はプレビュー公開中、購入は準備中。'],
      zh: ['BUILD — 让它成真 | LifeX School', '走完一轮实践循环的六节课程。第1课预览开放，购买即将开放。']
    }
  };
  /* Home [data-i18n] JA/ZH (draft translations of the EN/KO dict). */
  var HOME = {
    ja: { title:'自己発見の質問と自己省察コース | LifeX School', askShort:'質問する', pill:'四つのブロック、一つの旅', chooseLine:'飛ばしても、速く進んでも、ゆっくりでも。<span class="hl">選ぶのはあなたです。</span>', b1What:'『Discovery』で築く共通の土台', b2What:'質問する練習', b3What:'想像する練習', b4What:'実現する — 実践へ', twoDoors:'二つの扉、一つの名前：四つのブロックで<b>学ぶ</b>か、実践ループをすぐ<b>試す</b>か。質問は<b>探検</b>であり<b>実験</b>です。', h1:'ブロックを積んで<br><span class="hl">発見まで。</span>', heroSub:'COMMON、DISCOVERY、CREATE、BUILD — どのブロックからでも始められます。<b>コースを受けなくても実践へ進めます。</b>', ctaAsk:'質問する → Xカード', ctaAskShort:'質問する', ctaCommon:'COMMONを始める（無料）', heroNote:'質問からすぐ始めても、四つのブロックを先に見ても大丈夫です。COMMONレッスンは無料で開いています。', layersH2:'探検であり実験。<br>二つの層を結ぶ名前です。', theoryTag:'THEORY · 理論', theoryP:'COMMON → DISCOVERY → CREATE → BUILD。本と練習で背景を築く4段階コースです。', entryLabel:'入口：', theoryEntry:'COMMON無料ページ', practiceTag:'PRACTICE · 実践', practiceH3:'実践ループ', practiceP:'質問する → Xカード → STAY対話・発見 → SIMM制作 → 出品・公開 → 一か月後に繰り返し。', practiceEntry:'「質問する」ボタン（= Xカード）', bridge:'質問は<b>Exploration</b>であり<b>Experiment</b>です。', courseH2:'理論の背景、四つの段階。', courseLede:'共通の土台から、質問し、想像し、実現します。どの段階からでも始められ、段階ごとにも、まとめても買えます。', freeBadge:'無料', price49:'$49（69,000ウォン）', priceBuild:'$59（79,000ウォン）', commonP:'『Discovery』を要約した無料レッスン6つで共通の土台を築きます — 尊敬、質問、WE、記憶、方向。', discP:'質問する練習。『THE QUESTION』を素材にします。レッスン1のプレビューが開いており、購入はまだ開いていません。', discPreview:'レッスン1プレビュー', createP:'想像する（Imagination）練習。『My Only Friend』の要約を素材にします。レッスン1のプレビューが開いており、購入はまだ開いていません。', createPreview:'レッスン1プレビュー', buildP:'実現する（Implementation）。質問から一か月後の再質問まで、実践ループ一周。レッスン1プレビュー公開、購入はまだ開いていません。', buildPreview:'レッスン1プレビュー', comingSoon:'準備中', lessonsOpen:'無料レッスンを始める', bundleName:'まとめ · DISCOVERY + CREATE + BUILD', bundlePrice:'$119 <small>（159,000ウォン）</small>', courseNote:'<b>COMMONが無料な理由：</b>入口だからです。要約を読めば、質問の練習と実践へ進む理由が生まれます。', stayNote:'<b>STAY購読者の特典（提案）：</b>年額購読者は購読中X Courseの閲覧が含まれ、月額購読者は3か月目から含まれます。', loopH2:'実践はこう進みます。', loopLede:'BUILDから続く旅です。無料は入口まで、有料は深さと成果から。準備中の区間は正直に表示します。', s1H:'① 質問する', s1P:'最初の画面で「質問する」を押します。すぐ<a href="https://x.staron.life" target="_blank" rel="noopener">Xカード</a>へ移動します。', s2H:'② Xカード', meFree:'ME無料', wePaid:'WE有料', s2P:'MEカード12問に答えて傾向を見ます。WE（相手の視点）は招待です。結果が生成され、軌跡が記録されます。', s3H:'③ Discovery対話', staySub:'STAY購読', s3P:'AURAと対話し、発見が出るまで保存を繰り返します。対話が良ければSTAY加入へ、そうでなければ保存して進みます。', s4H:'④ SIMM制作', inPrep:'準備中', s4P:'「歌を作ってみませんか？」自伝・小説・映画・ゲームから選びます。発見が制作の入力になります。<a href="https://simm.staron.life" target="_blank" rel="noopener">SIMM</a>でサンプルが見られます。制作の決済は準備中です。', s5H:'⑤ 出品・公開', s5P:'制作が終われば、大会出品／本の制作／YouTube公開から選びます。有料の代行です。', s6H:'⑥ 一か月後に繰り返し', s6P:'再びXカードから。前の軌跡と比較します。', s7H:'⑦ School内省', s7P:'一周の記録（傾向 → 発見 → 作品）を振り返ります。', loopClose:'<b>順序は強制されません。</b>COMMONから順に来ても、BUILD（実践）からすぐ始めても大丈夫です。', cardH2:'今日の内省カード', cardLede:'Discovery Card 28問のうち一つが毎日変わって現れます。', anotherCard:'別のカードを見る', cardSrc:'28問すべてがDISCOVERY段階の質問練習の素材です。', returnH2:'戻ってきた人のための場所', returnH3:'一周を振り返る', returnP:'傾向の軌跡と前の発見・作品の記録を一か所で振り返ります。統合画面は準備中で、今はXカードの軌跡へつながります。', returnWip:'準備中 · 旅の記録統合画面', faqH2:'よくある質問', faq1Q:'コースを受けなくても実践を始められますか？', faq1A:'はい。最初の画面の「質問する」はコースを経ずに実践へ行く近道です。', faq2Q:'段階ごとに別々に買えますか？', faq2A:'はい。DISCOVERY（$49）、CREATE（$49）、BUILD（$59）を単品でも、まとめ（$119）でも買えます。COMMONは無料です。購入はまだ開いていません。', faq3Q:'STAY購読者にはどんな特典がありますか？', faq3A:'提案段階の案で、年額購読者は購読中X Course閲覧が含まれ、月額購読者は3か月目から含まれます。', faq4Q:'「準備中」はいつ開きますか？', faq4A:'SIMM決済は審査中で、制作パイプラインと出品受付は順に開きます。開いていない区間は「準備中」と表示します。', footerText:'SCHOOL · 学ぶ層と試す層', legalPrivacy:'プライバシーポリシー', legalTerms:'利用規約', legalRefunds:'返金ポリシー' },
    zh: { title:'自我发现的问题与自我反思课程 | LifeX School', askShort:'提问', pill:'四个区块，一段旅程', chooseLine:'可以跳过，可以快跑，也可以慢慢来。<span class="hl">选择在你。</span>', b1What:'用《Discovery》筑起共同基础', b2What:'提问练习', b3What:'想象练习', b4What:'让它成真 — 进入实践', twoDoors:'两扇门，一个名字：通过四个区块<b>学习</b>，或立刻<b>尝试</b>实践循环。问题既是<b>探索</b>，也是<b>实验</b>。', h1:'层层堆叠<br><span class="hl">直到发现。</span>', heroSub:'COMMON、DISCOVERY、CREATE、BUILD — 可以从任何区块开始。<b>不参加课程也能直接进入实践。</b>', ctaAsk:'提问 → X卡', ctaAskShort:'提问', ctaCommon:'开始COMMON（免费）', heroNote:'可以立刻从问题开始，也可以先看看四个区块。COMMON课程免费开放。', layersH2:'探索也是实验。<br>连接两层的名字。', theoryTag:'THEORY · 理论', theoryP:'COMMON → DISCOVERY → CREATE → BUILD。通过书与练习筑起背景的四阶段课程。', entryLabel:'入口：', theoryEntry:'COMMON免费页面', practiceTag:'PRACTICE · 实践', practiceH3:'实践循环', practiceP:'提问 → X卡 → STAY对话·发现 → SIMM创作 → 参赛·发布 → 一个月后重复。', practiceEntry:'“提问”按钮（= X卡）', bridge:'问题既是<b>Exploration</b>，也是<b>Experiment</b>。', courseH2:'理论背景，四个阶段。', courseLede:'从共同基础出发，提问、想象、实现。可以从任何阶段开始，也可以单独或打包购买。', freeBadge:'免费', price49:'$49（69,000韩元）', priceBuild:'$59（79,000韩元）', commonP:'六节免费课程概括《Discovery》，筑起共同基础 — 尊重、问题、WE、记忆、方向。', discP:'提问练习，以《THE QUESTION》为素材。第1课预览开放，购买尚未开放。', discPreview:'第1课预览', createP:'想象（Imagination）练习，以《My Only Friend》概要为素材。第1课预览开放，购买尚未开放。', createPreview:'第1课预览', buildP:'实现（Implementation）。从提问到一个月后再问，走完一轮实践循环。第1课预览开放，购买尚未开放。', buildPreview:'第1课预览', comingSoon:'准备中', lessonsOpen:'开始免费课程', bundleName:'打包 · DISCOVERY + CREATE + BUILD', bundlePrice:'$119 <small>（159,000韩元）</small>', courseNote:'<b>COMMON免费的原因：</b>它是入口。读完概要，就会产生练习提问、进入实践的理由。', stayNote:'<b>STAY订阅者权益（提案）：</b>年订阅者在订阅期间包含X Course阅读，月订阅者从第三个月起包含。', loopH2:'实践这样进行。', loopLede:'从BUILD延续的旅程。入口免费，深度与成果付费。准备中的环节会如实标注。', s1H:'① 提问', s1P:'在首屏点击“提问”，直接前往<a href="https://x.staron.life" target="_blank" rel="noopener">X卡</a>。', s2H:'② X卡', meFree:'ME免费', wePaid:'WE付费', s2P:'回答ME卡12个问题，看见自己的倾向。WE（他人的视角）为邀请制。结果会生成，轨迹会记录。', s3H:'③ Discovery对话', staySub:'STAY订阅', s3P:'与AURA对话，边保存边聊，直到发现出现。对话好就继续STAY，不好就保存后继续。', s4H:'④ SIMM创作', inPrep:'准备中', s4P:'“想做一首歌吗？”在自传·小说·电影·游戏中选择。发现成为创作输入。可在<a href="https://simm.staron.life" target="_blank" rel="noopener">SIMM</a>看样例，创作付款准备中。', s5H:'⑤ 参赛·发布', s5P:'创作完成后，在参赛／出书／YouTube发布中选择。为付费代办服务。', s6H:'⑥ 一个月后重复', s6P:'再从X卡开始，与之前的轨迹比较。', s7H:'⑦ School回顾', s7P:'回顾一轮的记录（倾向 → 发现 → 作品）。', loopClose:'<b>顺序不强制。</b>可以从COMMON一步步来，也可以直接从BUILD（实践）开始。', cardH2:'今日反思卡', cardLede:'Discovery Card 28个问题中，每天出现一个不同的。', anotherCard:'看另一张卡', cardSrc:'全部28个问题都是DISCOVERY阶段的提问练习素材。', returnH2:'为归来者准备的位置', returnH3:'回顾一轮', returnP:'在一处回顾倾向轨迹与之前的发现·作品记录。整合页面准备中，目前连接X卡轨迹。', returnWip:'准备中 · 旅程记录整合页面', faqH2:'常见问题', faq1Q:'不参加课程也能开始实践吗？', faq1A:'可以。首屏的“提问”是绕过课程、直达实践的捷径。', faq2Q:'可以单独购买每个阶段吗？', faq2A:'可以。DISCOVERY（$49）、CREATE（$49）、BUILD（$59）可单独购买，也可打包（$119）。COMMON免费。购买尚未开放。', faq3Q:'STAY订阅者有什么权益？', faq3A:'提案阶段方案：年订阅者在订阅期间包含X Course阅读，月订阅者从第三个月起包含。', faq4Q:'“准备中”何时开放？', faq4A:'SIMM付款审核中，创作流程与参赛受理将依次开放。未开放环节会如实标注“准备中”。', footerText:'SCHOOL · 学习层与尝试层', legalPrivacy:'隐私政策', legalTerms:'使用条款', legalRefunds:'退款政策' }
  };
  /* Stage pages: core strings (hero, pill, lesson titles, CTAs) JA/ZH. */
  var CORE = {
    ja: { 'Ask':'質問する', 'Ask a question → X Card':'質問する → Xカード', 'See the four blocks':'四つのブロックを見る', 'Start COMMON (free)':'COMMONを始める（無料）', 'See SIMM samples':'SIMMサンプルを見る',
      'STEP 1 · COMMON · FREE':'ステップ1 · COMMON · 無料', 'STEP 2 · DISCOVERY · $49 · ₩69,000':'ステップ2 · DISCOVERY · $49', 'STEP 3 · CREATE · $49 · ₩69,000':'ステップ3 · CREATE · $49', 'STEP 4 · BUILD · $59 · ₩79,000':'ステップ4 · BUILD · $59',
      '“What do you think?”':'「どう思う？」', 'Respect is not agreement':'尊敬は同意ではない', 'Questions reveal possibility':'質問が可能性をあらわす', 'WE — the third perspective':'WE — 第三の視点', 'Answers, records, and memory':'答え、記録、そして記憶', 'Direction, not destination':'目的地ではなく方向',
      'When answers overflow, questions grow expensive':'答えがあふれるほど、質問は高くなる', 'Lifting the lid of explanation — existence before questions':'説明の蓋を開ける — 質問の前に存在', 'The question you cannot put down, and the depth of questions':'手放せない質問と、質問の深さ', 'The four questions humanity keeps repeating':'人類が繰り返してきた四つの質問', "Giants' questions and the third seat":'巨人の質問と第三の席', 'Questioning with AI, returning to your own question':'AIと質問し、自分の質問へ戻る',
      'Two instruments':'二つの楽器', 'What not to hand over':'委ねないこと', 'Tree rings':'年輪', 'The shield between':'あいだの盾', 'Capability is not authority':'能力は権限ではない', 'Leaving it unknown':'知らないままにしておく',
      'Start by asking: a map of one full loop':'質問から始める：一周の地図', 'The X Card: seeing now, without defining you':'Xカード：決めつけずに今を見る', 'Talking in STAY: until a discovery appears, saving as you go':'STAYで対話：発見が出るまで、保存しながら', 'Creating with SIMM: a discovery becomes a work':'SIMMで制作：発見が作品になる', 'Sending it into the world: preparing to submit and publish':'世に出す：出品と公開の準備', 'Asking again in a month: trajectory and reflection':'一か月後に再び問う：軌跡と内省' },
    zh: { 'Ask':'提问', 'Ask a question → X Card':'提问 → X卡', 'See the four blocks':'看四个区块', 'Start COMMON (free)':'开始COMMON（免费）', 'See SIMM samples':'看SIMM样例',
      'STEP 1 · COMMON · FREE':'第1步 · COMMON · 免费', 'STEP 2 · DISCOVERY · $49 · ₩69,000':'第2步 · DISCOVERY · $49', 'STEP 3 · CREATE · $49 · ₩69,000':'第3步 · CREATE · $49', 'STEP 4 · BUILD · $59 · ₩79,000':'第4步 · BUILD · $59',
      '“What do you think?”':'“你怎么想？”', 'Respect is not agreement':'尊重不是同意', 'Questions reveal possibility':'问题揭示可能性', 'WE — the third perspective':'WE — 第三种视角', 'Answers, records, and memory':'答案、记录与记忆', 'Direction, not destination':'方向，而非目的地',
      'When answers overflow, questions grow expensive':'答案越泛滥，问题越昂贵', 'Lifting the lid of explanation — existence before questions':'揭开解释的盖子 — 问题之前先有存在', 'The question you cannot put down, and the depth of questions':'放不下的问题与问题的深度', 'The four questions humanity keeps repeating':'人类反复提出的四个问题', "Giants' questions and the third seat":'巨人的问题与第三个位置', 'Questioning with AI, returning to your own question':'与AI一起提问，回到自己的问题',
      'Two instruments':'两件乐器', 'What not to hand over':'不交出去的东西', 'Tree rings':'年轮', 'The shield between':'之间的盾', 'Capability is not authority':'能力不是权限', 'Leaving it unknown':'让它保持未知',
      'Start by asking: a map of one full loop':'从提问开始：一轮的地图', 'The X Card: seeing now, without defining you':'X卡：不定义你，只看现在', 'Talking in STAY: until a discovery appears, saving as you go':'在STAY对话：直到发现出现，边聊边保存', 'Creating with SIMM: a discovery becomes a work':'用SIMM创作：发现成为作品', 'Sending it into the world: preparing to submit and publish':'送向世界：准备参赛与发布', 'Asking again in a month: trajectory and reflection':'一个月后再问：轨迹与回顾' }
  };
  function setMeta(sel, attr, val) { var el = document.querySelector(sel); if (el && val) el.setAttribute(attr, val); }
  function applyMeta(lang) {
    var path = location.pathname.replace(/\/$/, '') || '/';
    var m = (META[path] || META['/'])[lang]; if (!m) return;
    document.title = m[0];
    setMeta('meta[name="description"]', 'content', m[1]);
    setMeta('meta[property="og:title"]', 'content', m[0]);
    setMeta('meta[property="og:description"]', 'content', m[1]);
    setMeta('meta[name="twitter:title"]', 'content', m[0]);
    setMeta('meta[name="twitter:description"]', 'content', m[1]);
    setMeta('meta[property="og:locale"]', 'content', LOCALES[lang]);
    var robots = document.querySelector('meta[name="robots"]');
    if (lang === 'zh') { /* unreviewed draft: keep out of search */
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); }
      robots.content = 'noindex, follow';
    } else if (robots && robots.content.indexOf('noindex') === 0) { robots.remove(); }
  }
  function translateCore(lang) {
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      if (!n.dataset.enHtml) n.dataset.enHtml = n.innerHTML;
      var key = n.getAttribute('data-i18n');
      if (HOME[lang] && HOME[lang][key] !== undefined) n.innerHTML = HOME[lang][key];
    });
    document.querySelectorAll('span[data-lang-block="en"]').forEach(function (n) {
      if (!n.dataset.enText) n.dataset.enText = n.textContent.trim();
      var t = CORE[lang] && CORE[lang][n.dataset.enText];
      if (t) n.textContent = t;
    });
  }
  function restoreEn() {
    document.querySelectorAll('[data-i18n]').forEach(function (n) { if (n.dataset.enHtml) n.innerHTML = n.dataset.enHtml; });
    document.querySelectorAll('span[data-lang-block="en"]').forEach(function (n) { if (n.dataset.enText) n.textContent = n.dataset.enText; });
  }
  var current = 'en';
  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.body.classList.toggle('ko', lang === 'ko');
    document.body.classList.toggle('ja', lang === 'ja');
    document.body.classList.toggle('zh', lang === 'zh');
    if (lang === 'ja' || lang === 'zh') translateCore(lang); else if (lang === 'en') restoreEn();
    applyMeta(lang);
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    try { var u = new URL(location.href); if (lang === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang); history.replaceState(null, '', u); } catch (e) {}
  }
  function init() {
    var toggle = document.querySelector('.lang-toggle');
    if (toggle) {
      toggle.querySelectorAll('button').forEach(function (b) {
        b.dataset.lang = b.id === 'langKo' ? 'ko' : 'en';
        b.addEventListener('click', function () { setTimeout(function () { apply(b.dataset.lang); }, 0); });
      });
      [['ja', 'JA'], ['zh', 'ZH']].forEach(function (pair) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = pair[1]; b.dataset.lang = pair[0]; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { apply(pair[0]); });
        toggle.appendChild(b);
      });
    }
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LOCALES[q] && q !== 'en') {
      if (q === 'ko') { var kb = document.getElementById('langKo'); if (kb) kb.click(); }
      apply(q);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
