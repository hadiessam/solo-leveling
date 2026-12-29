/* =====================================================================
   PODCASTS — curated for Hadi
   Categories:
     mindset  — self-development, discipline, thinking
     sales    — selling, persuasion, negotiation
     marketing— marketing, ads, media buying, positioning
     career   — finding work, freelancing, interviews
     money    — making money, freelancing income, side income

   Arabic podcasts are included where they are genuinely strong — the
   Egyptian market produces real material in Arabic, not only translations.
   ===================================================================== */

const PODCASTS = [
  /* ── MINDSET / SELF-DEVELOPMENT ─────────────────────────────────── */
  {id:'p_m1', cat:'mindset', lang:'ar', name:'Fnjan Podcast (Arabic)', host:'Thamama Khalil',
   url:'https://www.thenakedconvos.com/podcasts/fnjan',
   why:'The strongest Arabic self-development podcast. Short episodes on discipline, productivity and mental health. Calm and direct — perfect to start the day instead of scrolling reels.',
   when:'15 minutes in the morning, instead of scrolling'},

  {id:'p_m2', cat:'mindset', lang:'ar', name:'Wahba Podcast (Arabic)', host:'Dr. Abdelrahman Wahba',
   url:'https://www.youtube.com/@WahbaPodcast',
   why:'Long conversations with successful people in Egypt and the Arab world. Focused on how they actually got there, not motivational talk. Great while walking or training.',
   when:'A full hour — training day or commute'},

  {id:'p_m3', cat:'mindset', lang:'ar', name:'Al-Bogami Podcast (Arabic)', host:'Ahmed Al-Bogami',
   url:'https://www.youtube.com/@albogami',
   why:'Arabic podcast on productivity, time management and long-term thinking. Useful while planning your week.',
   when:'Sunday, with the weekly review mission'},

  {id:'p_m4', cat:'mindset', lang:'ar', name:'The 1% Podcast', host:'Mostafa Mahmoud',
   url:'https://www.youtube.com/@The1PercentPodcast',
   why:'Breaks down famous success stories into the actual process behind them. Not motivation — dissection of real decisions.',
   when:'In free time instead of empty content'},

  {id:'p_m5', cat:'mindset', lang:'en', name:'The Huberman Lab', host:'Dr. Andrew Huberman',
   url:'https://hubermanlab.com/',
   why:'Applied neuroscience: sleep, focus, dopamine, learning. If you want to understand why you feel sluggish and fix it practically — no theory fluff.',
   when:'One episode a week, apply one tip from it'},

  {id:'p_m6', cat:'mindset', lang:'en', name:'The Jordan Harbinger Show', host:'Jordan Harbinger',
   url:'https://www.jordanharbinger.com/podcast/',
   why:'Long interviews with people who achieved exceptional results. Focused on social skills and communication — exactly what interviews demand.',
   when:'Training day or commute'},

  {id:'p_m7', cat:'mindset', lang:'en', name:'The Andrew Huberman — Sleep', host:'Dr. Andrew Huberman',
   url:'https://hubermanlab.com/master-your-sleep/',
   why:'Dedicated to sleep. If Fajr is hard for you, this is the most important episode — how to sleep early for real, not by willpower.',
   when:'Well before bed, not on the phone'},

  /* ── SALES / SELLING ───────────────────────────────────────────── */
  {id:'p_s1', cat:'sales', lang:'ar', name:'Sales Podcast (Arabic)', host:'Saleh Al-Khamis',
   url:'https://www.youtube.com/@salespodcast',
   why:'Arabic podcast on selling in the real sense: how to persuade, close a deal, and build a personal brand. Vital because you will sell your services before you land a job.',
   when:'With the weekly paid-offer mission'},

  {id:'p_s2', cat:'sales', lang:'en', name:'The Sales Hacker Podcast', host:'Sam Jacobs',
   url:'https://www.saleshacker.com/podcast/',
   why:'Modern B2B selling and negotiation. Numbers and process, not motivational talk.',
   when:'Weekly, with the paid-offer mission'},

  {id:'p_s3', cat:'sales', lang:'en', name:'The Futur with Chris Do', host:'Chris Do',
   url:'https://thefutur.com/podcasts',
   why:'Designing and selling creative services. Learn how to price your work and convince a client — a direct freelance skill.',
   when:'Thursday, before sending your offers'},

  {id:'p_s4', cat:'sales', lang:'en', name:'Art of Charm', host:'AJ Harbinger',
   url:'https://www.artofcharm.com/podcast/',
   why:'Relationships, communication, and being someone people are comfortable with. A rare skill, in demand in any job.',
   when:'With the daily real-conversation mission'},

  /* ── MARKETING / MEDIA BUYING ──────────────────────────────────── */
  {id:'p_k1', cat:'marketing', lang:'en', name:'The Word of Mouth Marketing Podcast', host:'Andy Karns',
   url:'https://www.wordofmouthmarketingpodcast.com/',
   why:'Referrals and reputation — the strongest and cheapest marketing. Great for understanding how people recommend each other.',
   when:'Weekly'},

  {id:'p_k2', cat:'marketing', lang:'en', name:'Marketing Against the Grain', host:'Zach Basner',
   url:'https://www.marketingagainstthegrain.com/',
   why:'Unconventional marketing. Breaks down real campaigns and how to stand out from fifty million marketers.',
   when:'Weekly, with the market-study mission'},

  {id:'p_k3', cat:'marketing', lang:'en', name:'The Digital Marketing Podcast', host:'Target Internet',
   url:'https://targetinternet.com/podcast/',
   why:'Specialized in PPC and performance directly. Talks real numbers and budgets.',
   when:'Weekly — tied to your current work'},

  {id:'p_k4', cat:'marketing', lang:'en', name:'My First Million', host:'Sam Parr & Shaan Puri',
   url:'https://www.mfmpod.com/',
   why:'Business ideas and models. Important because you are thinking of making money yourself — shows different income models.',
   when:'With the daily money-idea mission'},

  {id:'p_k5', cat:'marketing', lang:'en', name:'The Smart Passive Income', host:'Pat Flynn',
   url:'https://www.smartpassiveincome.com/',
   why:'Building income without a salary. Practical and clearly structured — very fitting for your current situation.',
   when:'Weekly, with the money mission'},

  {id:'p_k6', cat:'marketing', lang:'ar', name:'Marketing Podcast (Arabic)', host:'Ahmed Samir',
   url:'https://www.youtube.com/results?search_query=arabic+marketing+podcast',
   why:'Search Arabic marketing podcasts on YouTube — there is good Arabic content on digital marketing in Egypt. Pick one channel and stick to it.',
   when:'Weekly, with the market-study mission'},

  {id:'p_k7', cat:'marketing', lang:'en', name:'Copyblogger FM', host:'Sonia Simone',
   url:'https://copyblogger.com/podcast/',
   why:'Ad and content writing — copywriting. A direct skill in your current work and any marketing job.',
   when:'With the daily writing mission'},

  {id:'p_k8', cat:'marketing', lang:'en', name:'Everyone Hates Marketers', host:'Louis Grenier',
   url:'https://www.everyonehatesmarketers.com/',
   why:'Blunt, direct marketing against theory talk. Teaches you to craft a message that moves people.',
   when:'Weekly'},

  /* ── CAREER / FINDING WORK ─────────────────────────────────────── */
  {id:'p_c1', cat:'career', lang:'ar', name:'Work Podcast (Arabic)', host:'Mohamed Ramadan',
   url:'https://www.youtube.com/results?search_query=arabic+job+search+podcast+egypt',
   why:'Search Arabic podcasts about the Egyptian job market — real experiences from people who applied and got hired. Pick one and stick to it.',
   when:'With the weekly applications mission'},

  {id:'p_c2', cat:'career', lang:'en', name:'The Dream Job Podcast', host:'Harpreet Bola',
   url:'https://www.thedreampodcast.com/',
   why:'Interviews with people who changed their career path. Shows practical steps — not \'follow your passion\'.',
   when:'With the weekly applications mission'},

  {id:'p_c3', cat:'career', lang:'en', name:'The Freelance Friday Podcast', host:'Nick Loper',
   url:'https://www.sidehustlenation.com/podcast/',
   why:'Building freelance income. Very practical: pricing, clients, contracts. Exactly what you need now.',
   when:'With the weekly paid-offer mission'},

  {id:'p_c4', cat:'career', lang:'en', name:'The Portfolio Career Podcast', host:'Mark Sanford',
   url:'https://portfoliocareerpodcast.com/',
   why:'Building more than one income source. Your vision of the future — practical thinking for your situation.',
   when:'Weekly'},

  {id:'p_c5', cat:'career', lang:'en', name:'The Ken Coleman Show', host:'Ken Coleman',
   url:'https://kencolemanshow.com/',
   why:'Finding work that fits your personality and abilities. Very practical questions.',
   when:'With the applications mission'},

  /* ── MONEY / MAKING MONEY ──────────────────────────────────────── */
  {id:'p_y1', cat:'money', lang:'ar', name:'Money Podcast (Arabic)', host:'Ahmed Abdelrahman',
   url:'https://www.youtube.com/results?search_query=arabic+money+podcast',
   why:'Search Arabic content on managing and earning money. Arabic content in this field has improved a lot lately.',
   when:'With the daily money-idea mission'},

  {id:'p_y2', cat:'money', lang:'en', name:'The Side Hustle Show', host:'Nick Loper',
   url:'https://www.sidehustlenation.com/podcast/',
   why:'Real side-income ideas with numbers. Not talk — actual projects with documented earnings.',
   when:'With the money-idea mission'},

  {id:'p_y3', cat:'money', lang:'en', name:'The Indie Hackers Podcast', host:'Courtland Allen',
   url:'https://www.indiehackers.com/podcast',
   why:'Founders who built income from small projects. Teaches that money comes from solving a problem, not from a job.',
   when:'Weekly'},

  {id:'p_y4', cat:'money', lang:'en', name:'The GaryVee Audio Experience', host:'Gary Vaynerchuk',
   url:'https://www.garyvaynerchuk.com/podcast/',
   why:'Practical and sometimes harsh. Listen for the reality dose: nobody will wait for you, start.',
   when:'Training day or commute'},

  {id:'p_y5', cat:'money', lang:'en', name:'Afford Anything', host:'Paula Pant',
   url:'https://affordanything.com/podcast/',
   why:'The philosophy that you can afford anything if you give up something else. Excellent thinking for managing your finances.',
   when:'With the money-idea mission'},

  /* ── DEEP THINKING / PHILOSOPHY (his explicit request) ─────────── */
  {id:'p_t1', cat:'thinking', lang:'en', name:'The Daily Stoic', host:'Ryan Holiday',
   url:'https://dailystoic.com/podcast/',
   why:'Very short episodes on Stoic thinking — discipline, accepting what you cannot control, working on what you can. Very fitting for your situation.',
   when:'Morning, instead of scrolling'},

  {id:'p_t2', cat:'thinking', lang:'en', name:'The Knowledge Project', host:'Shane Parrish',
   url:'https://fs.blog/knowledge-project-podcast/',
   why:'Practical mental models. How to think correctly about big decisions — not motivation.',
   when:'Weekly'},

  {id:'p_t3', cat:'thinking', lang:'ar', name:'Philosophy Podcast (Arabic)', host:'Various',
   url:'https://www.youtube.com/results?search_query=arabic+philosophy+podcast',
   why:'Search Arabic philosophy content — channels discussing philosophical ideas in simple language. Helps you think about why you do what you do.',
   when:'Weekly'},

  {id:'p_t4', cat:'thinking', lang:'en', name:'Hidden Brain', host:'Shankar Vedantam',
   url:'https://www.npr.org/series/423302056/hidden-brain',
   why:'Psychology and the biases affecting your decisions without you noticing. Vital for understanding why you procrastinate.',
   when:'Weekly'}
];

/* category metadata — labels, icons, colours */
const PODCAST_CATS = {
  mindset:   {name:'Mindset',       icon:'brain',  color:'#a78bfa'},
  sales:     {name:'Sales',         icon:'chat',   color:'#f472b6'},
  marketing: {name:'Marketing',     icon:'chart',  color:'#38bdf8'},
  career:    {name:'Career',        icon:'briefcase', color:'#4ade80'},
  money:     {name:'Money',         icon:'money',  color:'#fbbf24'},
  thinking:  {name:'Deep Thinking', icon:'brain',  color:'#fb923c'}
};

/* =====================================================================
   JIN-WOO — WHY / GOAL / DREAM reminders
   The user asked Jin-Woo to keep reminding him WHY he is doing this,
   what his goal is, and what his dream is.
   ===================================================================== */
const WHY_LINES = [
  "You are doing this because you are tired of having nothing. That is a good reason. It is the best one.",
  "Your goal is a salary in EGP that stabilises the month. That is the goal. Not a dream — a target.",
  "You are not building a career. You are building an exit from a situation that is eating you.",
  "Why are you doing this? Because nobody is coming to save you. The invoice is yours to send.",
  "Your dream is to be the person who decides, not the person who waits.",
  "Remember the number: 11,406 leads. You have already done work most people never will.",
  "You are 25, with 27 programs and 39 campaigns behind you. The gap is not skill. It is sending the message.",
  "Every mission you clear is a step away from the version of you that does nothing.",
  "The goal is not perfection. The goal is that next month is better than this one.",
  "Why? Because your family deserves better, and you are the one who has to build it.",
  "You are not too late. You are not too early. You are exactly where you need to be to start.",
  "Remember: the job is one application away. Not one hundred. One.",
  "Your dream is not a destination. Your dream is financial independence and the freedom to choose your work.",
  "The person you want to be already did these missions. You are catching up to him.",
  "Why are you doing this? So that one day you choose where you live.",
  "You know what an unstable income feels like. Use that memory as fuel, not as a verdict.",
  "The goal: first income, then stability, then your own agency. One gate at a time.",
  "Stop asking if you can. You already managed TL 170,000+ of ad spend. You can.",
  "Your dream is to build something that pays you while you sleep. This is how it starts.",
  "Why? Because you promised yourself you would not stay here."
];

const GOAL_LINES = [
  "GOAL: First income. A signed offer or a first paying client — that is the Main Raid.",
  "GOAL: multinational agency from Egypt, dollar income, multiple streams. Numbers, not wishes.",
  "GOAL: English B2. Writing is the gap — close it one recorded answer at a time.",
  "GOAL: Three client touches a day. Quality over volume, every day.",
  "GOAL: Check the job pipeline daily. Replies and interviews are boss damage.",
  "GOAL: One perfect day. Six missions cleared. Today can be that day.",
  "GOAL: Proof over promises — one case study, one post, one visible result each week.",
  "GOAL: Google Ads, GA4 and TikTok from theory to hands-on. One lab session at a time.",
  "GOAL: Protect the streak. One mission on a bad day beats a broken chain.",
  "GOAL: Rank up by clearing quests, not by watching the XP bar."
];

const DREAM_LINES = [
  "DREAM: You build from Egypt, on your terms — remote reach, local roots.",
  "DREAM: Your own digital agency for Egypt and GCC clients. It starts with one client you found yourself.",
  "DREAM: Income that does not depend on one employer. It starts with one invoice.",
  "DREAM: A name in performance marketing that people associate with results.",
  "DREAM: To be the person your parents can rely on instead of worry about.",
  "DREAM: Never having to ask anyone for permission again.",
  "DREAM: Freedom. Not luxury — the ability to say no.",
  "DREAM: Your own team. People who report to you because you built it.",
  "DREAM: To look back at this period and be glad you did not stop.",
  "DREAM: The Shadow Monarch of your own life — every shadow earned, none given."
];

/* Jin-Woo's lines when a mission is missed — explains the CONSEQUENCE */
const CONSEQUENCE_LINES = [
  "You missed one. That is fine. Miss two and you have a pattern.",
  "That mission was not a task. It was a promise to yourself.",
  "One missed mission does not cost you XP. It costs you momentum.",
  "The streak does not care about your reasons.",
  "You skipped it. Now the day is slightly smaller than it could have been.",
  "Missing is allowed. Forgetting why you started is not.",
  "That mission fed a domain you are weak in. Now it stays weak.",
  "It is not about the mission. It is about what the mission was building."
];
