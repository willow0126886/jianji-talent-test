const D=[
{n:'洞察与策略',type:'战略洞察者',c:'#356759',sub:'发现规律 · 理解复杂问题',desc:'你倾向于先理解问题的关键关系，再决定行动方向。你可能在拆解复杂问题、识别机会和制定策略时更有投入感。',work:'战略咨询、商业分析、产品策略、研究与规划',strength:'把零散信息整理为有逻辑的判断框架。',risk:'可能花较长时间分析，却迟迟没有用小规模行动验证判断。',try:'选一个真实问题，写一页假设、证据与下一步验证计划。'},
{n:'创意与表达',type:'创意表达者',c:'#9a7851',sub:'生成想法 · 传递价值',desc:'你倾向于从熟悉事物中找到新角度，并将抽象想法转化为别人能理解的内容。',work:'内容创作、品牌策划、设计、产品创新',strength:'将不同领域的想法组合成新的表达或解决方案。',risk:'新鲜感消失时，持续完善同一成果可能变得困难。',try:'用三种不同形式表达同一主题，并请三位读者反馈。'},
{n:'沟通与连接',type:'关系连接者',c:'#b18772',sub:'理解需求 · 建立信任',desc:'你重视人与人之间的信息和情感连接，可能更喜欢理解真实需求、协调合作与建立信任。',work:'客户成功、咨询服务、商务拓展、人力资源',strength:'通过倾听和解释促进双方理解与合作。',risk:'容易承担过多情绪劳动，或为了维持关系忽视自身边界。',try:'与一位目标行业从业者做20分钟访谈，整理需求和启发。'},
{n:'执行与组织',type:'系统推进者',c:'#567b91',sub:'组织资源 · 稳定交付',desc:'你倾向于把模糊目标变成具体任务、明确先后顺序，并在过程中跟踪结果。',work:'项目管理、运营管理、流程优化、交付与质量管理',strength:'将构想转化为可检查、可重复的行动流程。',risk:'过于专注效率可能忽视目标变化或团队成员的不同需求。',try:'为一个七天小项目建立任务看板，每日记录完成情况。'},
{n:'探索与自主',type:'自主探索者',c:'#807298',sub:'主动学习 · 拥抱变化',desc:'你可能较愿意自主选择方向、尝试新工具，并在不完全确定的条件下逐步积累经验。',work:'独立项目、创业探索、业务创新、跨领域学习',strength:'主动寻找机会并通过试验积累新经验。',risk:'频繁切换方向可能导致成果难以积累，承受风险也需要现实资源。',try:'设定一个低成本副项目，用一周制作最小可用版本。'},
{n:'细节与严谨',type:'深度钻研者',c:'#71876b',sub:'核查证据 · 打磨细节',desc:'你倾向于深入研究专业问题、核对信息与提高成果的可靠性，对明确标准可能更有兴趣。',work:'研究、数据质量、审计、技术与专业服务',strength:'以证据、标准及细节检验方案的可靠性。',risk:'对完美的追求可能延误反馈，或在信息不足时难以做出取舍。',try:'挑一份作品或报告，用明确的检查清单完成一次限时复核。'}
];
// 深度画像：依据主维度选择描述，并邀请读者以现实经历验证，不作命运或能力断言。
const deepProfiles=[
{portrait:'你可能并不是每件事都要掌控，但当目标足够重要时，会下意识把不同信息放在一起，推演接下来可能发生什么。别人看到的是你的判断，你自己更清楚，那些判断背后往往有不少反复思考。你喜欢有效的努力，而不只是看起来很忙。',
tension:'你可能既希望得到认可，又不愿完全按照别人的标准定义自己；既能果断做决定，也可能在真正重要的选择面前反复权衡。你有时不是没有行动力，而是还没有找到一个值得全力投入的方向。',
hidden:'你容易低估自己把复杂事情讲清楚、发现关键矛盾、看出机会与风险的能力，因为这些思考对你而言可能已经是习惯。试着回想：别人是否曾在混乱中主动找你商量？',
environment:'目标清晰、有独立判断空间、能够接触真实问题的环境，可能更能激发你的投入。需要长期重复执行却很少解释目的的任务，可能让你觉得消耗。'},
{portrait:'你可能常常在看似普通的事物里发现别人没有留意的细节，脑海中会冒出新的说法、画面或点子。被理解的感觉对你很重要，但你未必愿意为了迎合别人而完全放弃自己的表达。',
tension:'你既渴望自由发挥，也希望自己的创意被认可并产生实际价值。有时灵感很多，却迟迟没有完成最想做的作品；当你真正认同一个主题，又可能投入得比旁人想象中更深。',
hidden:'你容易把联想力、审美判断和表达能力视为理所当然。回想一下：是否曾有人说你把一件普通的事讲得更生动，或给出了他们没有想到的角度？这些是值得积累的线索。',
environment:'有清晰主题、允许尝试不同方式、能及时收到反馈的环境，可能有助于你维持创造力。把创意拆成小作品并持续发布，比等待完美灵感更容易形成积累。'},
{portrait:'你可能很在意交流中的细节：一句话的语气、一次犹豫、某个人没有说出口的顾虑。你未必总是外向，真正感兴趣的可能是理解一个人到底在想什么，以及如何让交流变得更顺畅。',
tension:'你可能既想照顾别人的感受，又希望自己能够被认真对待。有时主动承担更多，但事后也会希望别人理解你的付出。共情与边界并不冲突，不必仅凭他人的评价判断自己的价值。',
hidden:'倾听、把话说明白、让人愿意提供真实信息，都是可以转化为职业价值的能力。试着回想：在意见不一致时，你是否曾帮双方找到共同点，或让一位原本犹豫的人愿意表达？',
environment:'人际信任、沟通质量和长期关系受到重视的工作，可能更适合发挥这一倾向。清晰的服务范围与责任边界，也能减少不必要的情绪消耗。'},
{portrait:'你可能在别人还停留在讨论时，就已经开始考虑资源、下一步和完成标准。你享受事情从混乱变得有序的过程，但并不意味着你天生喜欢所有规则；没有意义的流程也可能让你失去耐心。',
tension:'你既希望事情高效推进，也希望付出被公平看见。遇到不确定的任务时，你可能先建立自己的节奏；如果他人频繁改变目标或交付不清晰，你或许比平时更容易感到疲惫。',
hidden:'你可能低估了把想法落地、协调不同资源和追踪进度的能力。回想一下：是否有过一件起初没人知道从何做起的事，经由你逐渐有了计划、分工和结果？',
environment:'明确目标、有一定自主权、交付成果可见的环境，可能帮助你持续发挥。你也可以练习在执行前留出时间确认方向，避免把效率用在已经不重要的事情上。'},
{portrait:'你可能对新的领域、工具或生活方式保持好奇，不太喜欢只因为别人都这么做就沿着同一条路走。你未必喜欢冒险本身，更可能喜欢在可控范围内探索更适合自己的可能性。',
tension:'你既想拥有自由，又希望生活保持一定稳定；既容易被新机会吸引，也希望最终做成一件有长期意义的事。新鲜感不是唯一动力，找到值得反复投入的方向同样重要。',
hidden:'主动学习、快速适应新环境、在没有现成答案时做小规模验证，可能是你容易忽略的优势。试着回想：过去是否有过你从零摸索一项技能，并将它用在实际问题上的经历？',
environment:'允许试错、有真实反馈、能够自主安排部分工作节奏的环境，可能更符合你的偏好。给每个新项目设定时间和成本上限，有助于将探索转化为成果。'},
{portrait:'你可能不满足于一个听起来合理的解释，更愿意知道证据在哪里、过程是否可靠、哪些细节会改变结论。你未必总是沉默或低调，只是面对不确定的信息时，可能更希望先弄清楚再表达。',
tension:'你既希望作品达到自己的标准，也可能担心投入太多时间却得不到相应回报。有时明明已经做得不错，仍会注意那些可以改进的部分。质量意识是优势，但不必把每个任务都做到同一程度的完美。',
hidden:'耐心核查、发现错误、深入学习与建立专业标准是可能被你低估的价值。回想一下：别人是否曾因为你的提醒避免一个问题，或主动请你审阅重要内容？',
environment:'有专业积累空间、标准明确、重视质量和证据的环境，可能有利于你的发挥。用分层质量标准和截止时间，可以帮助你在可靠性与效率间取得平衡。'}
];
const balancedProfile={portrait:'你的自评没有呈现一个特别突出的单一维度，这不意味着缺少天赋。你可能会根据任务和环境调整自己的做事方式，也可能仍处于尝试不同方向的阶段。',tension:'你可能既希望找到自己擅长的事情，又不想过早被一种标签限制。与其追求一个唯一正确的答案，不如观察哪些事情让你更有投入感，哪些成果能得到真实反馈。',hidden:'多种能力接近，也可以成为探索复合方向的起点。试着回顾最近三次让你有成就感的任务，看看它们最需要哪些能力。',environment:'优先选择能够接触不同任务、允许比较体验、有具体反馈的环境。通过短期项目逐步找到真正值得积累的能力。'};
// 人格象征叙事：用于自我反思，不预测具体事件或人生结局。
const symbolicProfiles=[
{inner:'狐狸的象征是洞察与审势。你的优势可能藏在那些不动声色的时刻：别人看到的是事情的表面，你却会追问它背后的逻辑。你不一定喜欢争第一，但当一件事触及自己的目标和原则时，往往更愿意拿回选择权。与其获得所有人的理解，你可能更在意得到真正懂你的人认可。',
crisis:'思虑过度与掌控焦虑。越在意结果，越容易想把所有变量都掌握在手中；一旦现实偏离预期，便可能不断复盘，甚至把暂时的挫折误认为方向错误。如果长期如此，容易陷入想得很远、行动很少的困境，也可能在合作中因为过度推演而错过沟通时机。',
turn:'你的成长课题可能不是变得更加聪明，而是让判断与行动互相验证。为重要决策设定信息搜集的截止时间，先完成一次小规模尝试，再修正策略。'},
{inner:'月兔的象征是灵感与生机。你的内在世界可能比外在表现更加丰富：看似随意的喜好、细微的情绪与偶然的灵感，常常会在脑海里逐渐连成一幅画。你不必时时与众不同，但真正打动你的事物，往往能唤起久违的热情。',
crisis:'灵感透支与表达焦虑。当外界评价成为创作的主要动力，你可能在渴望被看见和害怕被否定之间摇摆。也容易因为标准太高、兴趣转移或迟迟得不到反馈，把本来有潜力的想法留在草稿里。',
turn:'你的成长课题可能是给灵感一个容器。不必等到状态最好才开始，把一个想法拆成能够完成的小作品，让持续产出代替对完美表达的执念。'},
{inner:'水獭的象征是感知与联结。你可能对关系中的冷暖有自己的感受，有些话即使没有说透，你也愿意停下来理解。你未必需要成为人群的中心，却可能在真诚的互动中找到很深的价值感。你希望别人看见的，不只是你的好相处，还有你的判断与原则。',
crisis:'情绪透支与边界模糊。越在意一段关系，越可能习惯先理解对方，却忽略了自己的真实需求。如果把被需要当成被认可，可能承担并不属于自己的责任；长期压抑不满，也容易让关系从亲近走向疲惫。',
turn:'你的成长课题可能是温柔但有边界。先分清对方的情绪、你的责任以及双方的约定，再决定自己愿意付出多少。让共情成为一种专业能力，而不是无止境的消耗。'},
{inner:'河狸的象征是建造与秩序。你的价值感可能来自亲手把一件事情做成。与其追逐转瞬即逝的热闹，你更容易被看得见的进展打动。你不一定喜欢事事循规蹈矩，但对于真正值得投入的目标，往往愿意建立一套自己的方法。',
crisis:'责任过载与效率执念。因为习惯解决问题，你可能不知不觉接下原本应由别人承担的任务。当节奏被打乱、成果不及预期时，也容易用更密集的工作去换取安全感，反而忽略休息、重新分工与目标是否合理。',
turn:'你的成长课题可能是从亲自完成走向建立系统。明确什么必须由你负责、什么可以交给别人、什么根本不值得做，让可靠不等于永远承担更多。'},
{inner:'远行小熊猫的象征是好奇与开拓。你可能不是害怕稳定，而是害怕生活只有一个固定答案。当某个新方向让你感到自己的世界被打开，你会更愿意尝试。你所追求的自由，不一定是不受任何限制，而是能够对重要的选择保有主动权。',
crisis:'选择过载与频繁重启。新机会能够激发你的热情，却也可能让现有项目失去吸引力。如果每次遇到枯燥阶段就重新选择，积累会被反复打断。过于依赖自由感，也可能让必要的约束、预算与承诺变成压力来源。',
turn:'你的成长课题可能是在自由与积累之间找到平衡。给自己保留探索时间，但为主要项目设定明确的验证周期和退出条件，先完成再决定是否转向。'},
{inner:'夜枭的象征是求真与深度。你的安静未必代表没有想法；你可能只是习惯先观察、理解，再表达自己的判断。比起热闹的肯定，你更容易被经得起推敲的成果打动。那些别人认为可以略过的细节，有时正是你发现价值的入口。',
crisis:'完美主义与自我审查。当标准不断提高，你可能越来越容易看见不足，却越来越难肯定已经完成的部分。担心出错或被误解时，可能反复修改、迟迟不交付，甚至错过本可以及时得到反馈的机会。',
turn:'你的成长课题可能是接受不同任务需要不同精度。区分必须准确的关键环节和可以迭代的部分，用时间边界保护自己的专注，也让专业能力被看见。'}
];
const balancedSymbolic={inner:'你的人格画像更像一束经过棱镜的光，而不是单一的颜色。不同环境可能唤起你不同的能力，你不必急着为自己确定唯一的身份。',crisis:'方向分散与自我定义焦虑。当许多方向看起来都可以尝试时，可能迟迟难以决定要把时间放在哪里。反复比较自己与他人的专长，也可能忽略已经积累的经验。',turn:'选择一个现实目标，给它一个明确的尝试周期。以投入感、反馈和成果为依据，逐步识别最值得深耕的方向。'};
function deepProfileHTML(p,heading,symbolic){return '<div class="step"><h3>'+heading+'</h3><p>'+p.portrait+'</p><h3>你的性格底色</h3><p>'+symbolic.inner+'</p><h3>你可能有这样的内在拉扯</h3><p>'+p.tension+'</p><h3>容易被自己忽略的优势</h3><p>'+p.hidden+'</p><h3>更容易发挥潜能的环境</h3><p>'+p.environment+'</p><h3>需要留意的潜在性格危机</h3><p>'+symbolic.crisis+'</p><h3>你的成长课题与破局方向</h3><p>'+symbolic.turn+'</p></div>'}
function depthReport(balanced,ties){return '<section class="panel report-wide"><h2>读懂你的隐藏天赋</h2><p class="summary">依据本次自评倾向，结合人格象征进行解读。请用真实经历辨别哪些描述适合自己；这不是命运预测。</p>'+(balanced?deepProfileHTML(balancedProfile,'你的多维潜能画像',balancedSymbolic):ties.map(d=>deepProfileHTML(deepProfiles[d.j],characters[d.j].name+' · 深度人格画像',symbolicProfiles[d.j])).join(''))+'</section>'}
const characters=[
{name:'谋略灵狐',tag:'看见局势，找到关键',tone:'#244f49',bg:'#d3e5da',ink:'#244b41',symbol:'狐狸',line:'真正的优势，是在复杂中发现清晰的方向。',keywords:['战略思维','独立判断','机会洞察']},
{name:'创意月兔',tag:'将灵感变为作品',tone:'#9a533d',bg:'#f4d9c8',ink:'#753b2f',symbol:'兔子',line:'你的想法能让平凡事物焕发新意义。',keywords:['灵感表达','审美构想','自由创造']},
{name:'共鸣水獭',tag:'用理解建立连接',tone:'#92536e',bg:'#f1dce4',ink:'#673b51',symbol:'水獭',line:'你对人的理解，是让合作发生的力量。',keywords:['洞察需求','信任连接','细腻感知']},
{name:'秩序河狸',tag:'让构想真正落地',tone:'#3e627f',bg:'#dce7f0',ink:'#304f69',symbol:'河狸',line:'你让不确定的计划成为稳定的成果。',keywords:['系统规划','资源协调','持续交付']},
{name:'远行小熊猫',tag:'主动开拓未知',tone:'#65548d',bg:'#e6dff2',ink:'#51427a',symbol:'小熊猫',line:'你愿意先踏出一步，为自己创造可能。',keywords:['主动探索','学习弹性','自主行动']},
{name:'智慧夜枭',tag:'在专注中抵达真相',tone:'#566d43',bg:'#e3ead6',ink:'#405637',symbol:'猫头鹰',line:'你以求真和耐心，构筑值得信赖的专业。',keywords:['深度钻研','证据意识','细节严谨']}
];
const avatar=(j,extra='')=>'<div class="character '+extra+'" style="--px:'+(j%3*50)+'%;--py:'+(Math.floor(j/3)*100)+'%;--char-bg:'+characters[j].bg+'" role="img" aria-label="'+characters[j].name+'"></div>';
const WECHAT='yyzsmjsz';
// 每维4题；反向题在评分时采用 6 - 原始选项。
const Q=[
[0,0,'面对一个新问题，我会先找出最影响结果的关键因素。'],
[1,0,'我喜欢用新的比喻、画面或故事解释一个观点。'],
[2,0,'别人说出自己的困扰时，我会主动了解他真正需要什么。'],
[3,0,'接到一个模糊任务后，我会把它拆分成具体步骤和时间节点。'],
[4,0,'我愿意主动学习陌生领域的技能，即使一开始没有明确回报。'],
[5,0,'在使用一条重要信息前，我习惯确认来源和准确性。'],
[0,0,'当不同意见同时出现时，我会尝试理解各自背后的逻辑与利益。'],
[1,0,'我常常可以为同一个问题想到几种不同的表达或解决方案。'],
[2,0,'在多人合作中，我能察觉不同成员的期待，并尝试协调。'],
[3,0,'即使任务比较枯燥，我通常也能按约定完成关键步骤。'],
[4,0,'如果有一个成本可控的新机会，我愿意先做小规模尝试。'],
[5,0,'我享受通过反复核对和修订来提升一项成果的质量。'],
[0,1,'遇到复杂问题，我更愿意直接照搬已有答案，而不是理解原因。'],
[1,1,'即使有机会重新设计内容，我也通常不愿尝试不同表达方式。'],
[2,1,'在合作中，我通常不太关心他人对沟通方式的反馈。'],
[3,1,'当手头任务很多时，我一般不做优先级安排。'],
[4,1,'在风险很低的情况下，我仍不太愿意尝试任何陌生做法。'],
[5,1,'只要结果看起来合理，我通常不会核查重要细节。'],
[0,0,'我喜欢比较不同方案的长期后果，而不只看眼前收益。'],
[1,0,'把一个还不成熟的想法制作成看得见的作品，会让我有成就感。'],
[2,0,'我愿意通过提问和倾听，帮助别人把想法说清楚。'],
[3,0,'我会主动复盘进度，并根据实际反馈调整执行安排。'],
[4,0,'在没有明确指令时，我也愿意主动设定方向并验证效果。'],
[5,0,'我愿意投入时间弄懂一件事情的原理，而不是只掌握表面用法。']
];
const stages=['高校学生 / 应届生','在职 / 转型探索','创业 / 自由职业探索'];
const career=[
['在校园项目、实习或竞赛中收集真实反馈，而非仅依据测试选择专业。','选择两个感兴趣的方向，各做一次小项目，比较投入感和产出。'],
['结合近一年真实工作表现，找出最有成就感的两个任务类型。','访谈目标岗位的人，评估技能差距，再选择低风险的转型试验。'],
['将兴趣转化为可验证的客户问题，先评估需求、时间和资金。','做一个最小可用产品，设置预算上限，用真实反馈判断是否值得继续。']
];
const opts=['完全不符合','比较不符合','不确定 / 视情况而定','比较符合','非常符合'];
const app=document.querySelector('#app');let i=0,answers=Array(Q.length).fill(null),stage=0,screen='home';
const el=(s)=>document.querySelector(s);const on=(s,f)=>{el(s).onclick=f};
function show(s){screen=s;window.scrollTo(0,0)}
function home(){show('home');app.innerHTML='<section class="hero"><div><div class="eyebrow">TALENT & CAREER PROFILE</div><h1>发现你的<br><span>隐藏天赋</span></h1><p>从日常思考和行为偏好出发，探索你在哪些任务中更有优势，以及下一步值得尝试的职业方向。</p><button class="primary" id="start">开始测评</button><div class="meta"><span>24 道题</span><span>约 4–6 分钟</span><span>完整个人报告</span></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="orb-center">潜能<br>POTENTIAL</div></div><div class="orb-caption">六维职业潜能画像</div></div></section><p class="footnote">原创自评题库，未经过心理测量学信效度验证；结果反映自报行为倾向，不代表真实能力、职业资格或命运预测。答案仅在当前页面处理，不上传个人信息。</p>';on('#start',choose)}
function choose(){show('stage');app.innerHTML='<section class="quiz"><div class="q-card"><small>测评前 · 个人背景</small><h2>你现在处于哪个阶段？</h2><p class="summary">这不会影响你的潜能得分，只会帮助报告提供更贴近现实的行动建议。</p><div class="stage-buttons">'+stages.map((s,j)=>'<button class="option" data-stage="'+j+'"><span class="circle"></span>'+s+'</button>').join('')+'</div><div class="q-nav"><button class="ghost" id="back">返回首页</button></div></div></section>';document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{stage=+b.dataset.stage;answers=Array(Q.length).fill(null);i=0;question()});on('#back',home)}
function question(){show('quiz');const completed=answers.filter(x=>x!==null).length;app.innerHTML='<section class="quiz"><div class="q-top"><span>天赋与职业潜能测评</span><strong>'+String(i+1).padStart(2,'0')+' / '+Q.length+'</strong></div><div class="progress" role="progressbar" aria-label="答题进度" aria-valuenow="'+completed+'" aria-valuemax="'+Q.length+'"><div style="width:'+completed/Q.length*100+'%"></div></div><div class="q-card"><h2>'+Q[i][2]+'</h2>'+opts.map((t,j)=>'<button class="option '+(answers[i]===j+1?'selected':'')+'" data-value="'+(j+1)+'" aria-pressed="'+(answers[i]===j+1)+'"><span class="circle"></span>'+t+'</button>').join('')+'<div class="q-nav"><button class="ghost" id="prev" '+(i===0?'disabled':'')+'>上一题</button><button class="primary dark" id="next" '+(answers[i]===null?'disabled':'')+'>'+(i===Q.length-1?'生成我的报告':'下一题')+'</button></div></div><p class="notice">请按你过去六个月的通常表现回答，而不是理想中的自己。</p></section>';document.querySelectorAll('[data-value]').forEach(b=>b.onclick=()=>{answers[i]=+b.dataset.value;document.querySelectorAll('[data-value]').forEach(x=>{const selected=+x.dataset.value===answers[i];x.classList.toggle('selected',selected);x.setAttribute('aria-pressed',String(selected))});el('#next').disabled=false;el('.progress>div').style.width=answers.filter(x=>x!==null).length/Q.length*100+'%';el('.progress').setAttribute('aria-valuenow',answers.filter(x=>x!==null).length)});on('#prev',()=>{if(i>0){i--;question()}});on('#next',()=>{if(answers[i]===null)return;if(i<Q.length-1){i++;question()}else if(answers.every(x=>x!==null))result()})}
function score(values){const raw=Array(D.length).fill(0);Q.forEach(([d,rev],j)=>{raw[d]+=rev?6-values[j]:values[j]});return raw.map(v=>Math.round((v-4)/16*100))}
function ranking(){return score(answers).map((s,j)=>({...D[j],s,j})).sort((a,b)=>b.s-a.s||a.j-b.j)}
function result(){show('result');const ranked=ranking(),top=ranked[0],second=ranked[1],ties=ranked.filter(d=>d.s===top.s),low=ranked[ranked.length-1],secondary=ranked.filter(d=>d.s===second.s&&d.j!==top.j),lows=ranked.filter(d=>d.s===low.s),balanced=top.s-low.s<=6;const char=characters[top.j];const headline=balanced?'多维均衡型':ties.length>1?'复合潜能型':top.type;const summary=balanced?'你的六个自报维度比较接近，当前没有明显的单一偏好。建议从真实项目中验证哪些任务更适合你。':ties.length>1?'多个维度并列领先：'+ties.map(d=>d.n).join('、')+'。可以从不同任务体验比较实际优势。':top.desc;app.innerHTML='<article class="result"><section class="result-top result-character" style="--tone:'+char.tone+'"><div><div class="eyebrow">YOUR PERSONAL PROFILE</div><h1>'+(balanced||ties.length>1?headline:char.name)+'</h1><p class="result-tag">'+(balanced||ties.length>1?'探索你的多维组合':char.tag+' · '+headline)+'</p><p>'+summary+'</p><div class="pills"><span class="pill">'+stages[stage]+'</span><span class="pill">原创自评 · 非诊断</span></div></div>'+(balanced||ties.length>1?'<div class="mini-characters">'+(balanced?D.map((_,j)=>avatar(j)).join(''):ties.map(d=>avatar(d.j)).join(''))+'</div>':avatar(top.j,'portrait'))+'</section>'+depthReport(balanced,ties)+'<section class="share-panel panel"><div><h2>晒出你的天赋人格</h2><p>生成一张专属人格海报，保存为高清图片，可分享到小红书。</p></div><button class="primary dark" id="poster">生成分享海报</button></section><div class="report-grid"><section class="panel"><h2>你的六维潜能画像</h2><div class="bars">'+ranked.map(d=>'<div><div class="bar-label"><span>'+d.n+'</span><span>'+d.s+' / 100</span></div><div class="track"><div class="fill" style="width:'+d.s+'%;--c:'+d.c+'"></div></div></div>').join('')+'</div><p class="summary">分数表示你对相关行为描述的认同程度，不是同龄人百分位或能力评级。</p></section><section class="panel"><h2>你的优势组合</h2>'+(balanced?'<p>六维得分接近，不强制区分主次。可以分别体验策略、创意、沟通、执行、探索与钻研任务。</p>':'<h3>'+top.n+'</h3><p>'+top.strength+'</p>'+(secondary.length===1?'<h3>'+second.n+'</h3><p>'+second.strength+'</p>':'<h3>其他并列维度</h3><p>'+secondary.map(d=>d.n).join('、')+' 得分相同，暂不区分高低。</p>'))+'<h3>值得探索的方向</h3><p>'+ (balanced?'选择与你当前经历关联最强的岗位或项目，比较真实任务体验。':ties.length>1?ties.map(d=>d.work).join('；'):top.work+(secondary.length===1?'；也可结合'+second.work:''))+'</p></section></div><section class="panel report-wide"><h2>可能的盲区与发展建议</h2><p>'+(balanced?'目前不适合将任何维度视为明显短板。通过真实反馈进一步确认你的偏好和技能。':(ties.length>1?'可留意并列维度的常见盲区：'+ties.map(d=>d.risk).join(' '):top.risk)+' '+(low.s<top.s?'「'+lows.map(d=>d.n).join('、')+'」得分相对较低，不等于能力不足。可以先判断是否与经验、兴趣或环境有关。':''))+'</p><div class="steps"><div class="step"><b>盘点现实</b><p>'+career[stage][0]+'</p></div><div class="step"><b>尝试一个任务</b><p>'+(balanced?'任选一个感兴趣的方向，做一次七天小项目并记录反馈。':top.try)+'</p></div><div class="step"><b>验证下一步</b><p>'+career[stage][1]+'</p></div></div></section><section class="consult"><div><div class="eyebrow">个性化发展探索</div><h2>有了方向，还想进一步了解自己？</h2><p>如果你正在经历转型、创业决策或职业困惑，可以选择进一步的一对一交流。结合你的真实经历、目标与传统命理文化视角，讨论可行动的方向。</p><p class="notice">传统命理为文化与自我反思视角，并非科学测评或结果保证。</p></div><div class="profile"><b>见己 · 主理人</b><small>独立咨询工作室｜传统文化与 AI 工具探索｜客户服务与商业项目经验</small><button id="consult" class="primary dark">了解一对一咨询</button><div class="contact-note">微信：yyzsmjsz · 仅用于一对一咨询</div></div></section><div class="report-actions"><button class="ghost" id="print">保存 / 打印报告</button><button class="ghost" id="restart">重新测评</button><button class="ghost" id="method">查看评分说明</button><button class="ghost" id="feedback">反馈与领取赠测</button></div><section class="panel report-wide" id="details" hidden><h2>评分说明</h2><p>每个维度对应4道题，5级选项按1–5计分；每维包含1道反向题（6减去原始分值）。将维度总分4–20线性转换为0–100，四舍五入。最高分维度决定主类型，并列则呈现复合潜能；六维差距不超过6分时显示多维均衡。背景选择只影响发展建议。</p><p>此工具不基于标准化常模，没有经过专业信效度验证，不应单独用于重大教育、职业或创业决定。</p></section></article>';on('#consult',contact);on('#poster',poster);on('#feedback',feedback);on('#print',()=>window.print());on('#restart',choose);on('#method',()=>{el('#details').hidden=!el('#details').hidden;if(!el('#details').hidden)el('#details').scrollIntoView({behavior:'smooth'})})}
function contact(){show('contact');const r=ranking(),lead=r[0].s-r[r.length-1].s<=6?'多维均衡':r.filter(d=>d.s===r[0].s).map(d=>d.n).join('、');const msg='你好，我完成了见己的天赋与职业潜能测试。\n目前阶段：'+stages[stage]+'\n主要倾向：'+lead+'\n我想进一步了解一对一个人发展与传统文化咨询。';app.innerHTML='<section class="contact-view"><div class="panel"><div class="eyebrow" style="color:#657c6a">进一步探索</div><h1>预约一对一交流</h1><p>如果你愿意，可以带着报告与具体困惑前来交流，了解咨询服务、适用范围与价格，再自行决定是否预约。</p><h3>你的咨询开场信息</h3><div class="contact-message" id="msg"></div><button class="primary dark" id="copy">复制咨询开场信息</button><div class="status" id="status" role="status"></div><div class="step"><b>一对一咨询联系方式</b><p>微信号：<strong>yyzsmjsz</strong>（仅用于咨询）。复制微信号，打开微信搜索添加好友。</p><p>测试反馈、订单售后及赠测领取，请联系小红书店铺客服。</p></div><div class="wx-actions"><button class="primary dark" id="copywx">复制微信号</button><a class="ghost" href="weixin://">打开微信</a></div><div class="status" id="wxstatus"></div><p class="notice">咨询完全自愿。传统命理仅供文化参考，不承诺职业、财富或人生结果。</p><button class="ghost" id="back">返回我的报告</button></div></section>';el('#msg').textContent=msg;on('#copy',async()=>{try{await navigator.clipboard.writeText(msg);el('#status').textContent='已复制，可粘贴发送。'}catch{el('#status').textContent='无法自动复制，请长按上方文字手动复制。'}});on('#copywx',()=>copyText(WECHAT,'#wxstatus'));on('#back',result)}
async function copyText(value,selector,success='已复制，请打开微信粘贴搜索或发送。'){try{await navigator.clipboard.writeText(value);el(selector).textContent=success}catch{const area=document.createElement('textarea');area.value=value;document.body.append(area);area.select();try{document.execCommand('copy');el(selector).textContent=success}catch{el(selector).textContent='自动复制不可用，请手动选择文字复制。'}area.remove()}}
function feedback(){show('feedback');app.innerHTML='<section class="contact-view"><div class="panel"><div class="eyebrow" style="color:#657c6a">你的意见很重要</div><h1>分享体验 · 领取赠测</h1><p>如果你对本次测试满意，欢迎在小红书店铺留下真实好评。完成好评后，即可联系小红书店铺客服领取另一份赠送测试链接。</p><label for="rating">你的整体体验</label><select id="rating"><option>非常满意</option><option>比较满意</option><option>一般</option><option>有待改进</option><option>不满意</option></select><label for="feedbacktext">想对我们说的话（选填）</label><textarea id="feedbacktext" rows="4" placeholder="题目、报告、体验或改进建议"></textarea><button class="primary dark" id="sendfeedback">复制反馈与赠测领取信息</button><div class="status" id="fstatus" role="status"></div><div class="step"><b>如何领取另一份赠送测试？</b><p>① 打开小红书，进入购买本测试的订单或店铺。</p><p>② 完成真实好评后，联系小红书店铺客服并发送好评截图。</p><p>③ 向小红书店铺客服领取另一份赠送测试链接。</p></div><button class="ghost" id="back">返回我的报告</button> <button class="ghost" id="restart">重新测试</button></div></section>';on('#sendfeedback',()=>copyText('你好，我已完成见己测试，想提交反馈并咨询好评赠测领取方式。\n体验：'+el('#rating').value+'\n建议：'+el('#feedbacktext').value,'#fstatus','已复制，请回到小红书订单页面联系店铺客服。'));on('#back',result);on('#restart',choose)}
function poster(){show('poster');app.innerHTML='<section class="contact-view"><div class="panel poster-panel"><div class="eyebrow" style="color:#657c6a">分享你的天赋画像</div><h1>我的专属人格海报</h1><p>高清 1080 × 1440 PNG｜适合小红书竖版配图</p><canvas id="posterCanvas" width="1080" height="1440" aria-label="生成的天赋人格分享海报"></canvas><div class="poster-controls"><button class="primary dark" id="download" disabled>下载海报图片</button><button class="ghost" id="share" disabled>分享图片</button></div><div class="status" id="pstatus">正在生成海报…</div><button class="ghost" id="back">返回报告</button> <button class="ghost" id="restart">重新测试</button></div></section>';on('#back',result);on('#restart',choose);drawPoster()}
function round(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
async function drawPoster(){const canvas=el('#posterCanvas');if(!canvas)return;const ctx=canvas.getContext('2d'),rank=ranking(),top=rank[0],char=characters[top.j],ties=rank.filter(d=>d.s===top.s),balanced=top.s-rank[5].s<=6,multi=balanced||ties.length>1;const label=balanced?'多维均衡型':multi?'复合潜能型':char.name, tagline=multi?'从多种倾向中探索自己的可能':char.tag;const img=new Image();img.src=ART_SRC;try{await img.decode()}catch{}if(!document.querySelector('#posterCanvas'))return;ctx.fillStyle=multi?'#e0e9e1':char.bg;ctx.fillRect(0,0,1080,1440);ctx.fillStyle=multi?'#244f49':char.ink;ctx.textAlign='center';ctx.font='500 30px "Microsoft YaHei",sans-serif';ctx.fillText('见己 JIANJI STUDIO  /  天赋人格',540,76);ctx.font='bold 78px "Microsoft YaHei",sans-serif';ctx.fillText(label,540,184);ctx.font='38px "Microsoft YaHei",sans-serif';ctx.fillText(tagline,540,242);
if(img.naturalWidth){let w=img.naturalWidth/3,h=img.naturalHeight/2;if(!multi){ctx.save();round(ctx,194,292,692,692,46);ctx.clip();ctx.drawImage(img,top.j%3*w,Math.floor(top.j/3)*h,w,h,194,292,692,692);ctx.restore()}else{const list=balanced?D.map((_,j)=>j):ties.map(d=>d.j);const cols=Math.min(3,list.length),sz=cols===2?400:270;list.forEach((j,k)=>{const rows=Math.ceil(list.length/cols),x=(1080-cols*sz-(cols-1)*14)/2+(k%cols)*(sz+14),y=292+(692-rows*sz-(rows-1)*14)/2+Math.floor(k/cols)*(sz+14);ctx.save();round(ctx,x,y,sz,sz,30);ctx.clip();ctx.drawImage(img,j%3*w,Math.floor(j/3)*h,w,h,x,y,sz,sz);ctx.restore()})}}else{ctx.font='bold 96px sans-serif';ctx.fillText(multi?'潜能':char.symbol,540,670)}
ctx.font='bold 32px "Microsoft YaHei",sans-serif';ctx.fillText(multi?'多维探索 · 自我认知 · 行动验证':char.keywords.join('  ·  '),540,1045);ctx.font='27px "Microsoft YaHei",sans-serif';ctx.fillText(multi?'让答案成为新的探索起点。':char.line,540,1098);const all=score(answers);ctx.textAlign='left';ctx.font='25px "Microsoft YaHei",sans-serif';D.forEach((d,j)=>{const x=95+(j%2)*480,y=1160+Math.floor(j/2)*57;ctx.fillStyle=multi?'#244f49':char.ink;ctx.fillText(d.n,x,y);ctx.fillStyle='#ffffffb0';round(ctx,x+170,y-20,200,17,8);ctx.fill();ctx.fillStyle=d.c;round(ctx,x+170,y-20,Math.max(0.1,all[j]*2),17,8);ctx.fill();ctx.fillStyle=multi?'#244f49':char.ink;ctx.fillText(String(all[j]),x+384,y)});ctx.textAlign='center';ctx.fillStyle=multi?'#244f49':char.ink;ctx.font='22px "Microsoft YaHei",sans-serif';ctx.fillText('原创自我探索测评 · 不代表专业心理诊断',540,1392);
const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob||!el('#download'))return;const file=new File([blob],'见己_'+label+'.png',{type:'image/png'}),url=URL.createObjectURL(blob);el('#download').disabled=false;on('#download',()=>{const a=document.createElement('a');a.href=url;a.download=file.name;a.click()});el('#share').disabled=false;on('#share',async()=>{try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:label})}else{el('#pstatus').textContent='当前浏览器不支持直接分享，请先下载图片，再在小红书发布。'}}catch{el('#pstatus').textContent='分享未完成，可先下载图片。'}});el('#pstatus').textContent='海报已生成。你可以下载后在小红书发布。'}
const ART_SRC='characters.png';
document.querySelector('#home').onclick=e=>{e.preventDefault();if(screen==='quiz'&&!confirm('返回首页将结束本次答题，确定返回？'))return;home()};home();
