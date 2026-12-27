/* =====================================================================
   SOLO LEVELING — SPEAKING TRAINING
   Pronunciation practice for Arabic speakers learning English.
   Integrates with the XP system: +5 XP per word, +10 XP per recording.
   ===================================================================== */

/* ---------------------------------------------------------------------
   DATA — tools, words, sounds, sentences, plans
   --------------------------------------------------------------------- */
const SPEAKING_DATA = {

  /* External pronunciation tools */
  tools: [
    { name:'YouGlish', url:'https://youglish.com', desc:'Search any word or phrase and hear it spoken in real YouTube videos.', icon:'Y' },
    { name:'Forvo', url:'https://forvo.com', desc:'The largest pronunciation dictionary — native speakers pronounce every word.', icon:'F' },
    { name:'ELSA Speak', url:'https://elsaspeak.com', desc:'AI pronunciation coach. Real-time feedback on your speech.', icon:'E' }
  ],

  /* Difficult words for performance marketing — phonetic + common mistake */
  words: [
    { id:'w1',  word:'pronunciation',    phonetic:'/prəˌnʌnsiˈeɪʃən/',  mistake:'Stress the second syllable (pruh-NUN-see-AY-shun), not the first.', example:'Your pronunciation of "campaign" has improved.' },
    { id:'w2',  word:'phonetic',         phonetic:'/fəˈnɛtɪk/',         mistake:'The "ph" is /f/, not /p/. Stress is on the second syllable.', example:'The phonetic transcription shows the vowel sounds.' },
    { id:'w3',  word:'transcription',    phonetic:'/trænˈskrɪpʃən/',   mistake:'The "tion" ending is /ʃən/, not /ziːɒn/ or /ʃɪn/.', example:'I wrote a transcription of the meeting.' },
    { id:'w4',  word:'optimization',     phonetic:'/ˌɒptɪmaɪˈzeɪʃən/',  mistake:'Stress on the fourth syllable (op-ti-my-ZAY-shun).', example:'Campaign optimization is a daily task.' },
    { id:'w5',  word:'allocation',       phonetic:'/ˌæləˈkeɪʃən/',      mistake:'The "a" in the second syllable is /ə/ (schwa), not /æ/.', example:'Budget allocation across channels is tricky.' },
    { id:'w6',  word:'attribution',      phonetic:'/ˌætrɪˈbjuːʃən/',    mistake:'Stress the third syllable (at-tri-BYOO-shun).', example:'Attribution models help us understand the customer journey.' },
    { id:'w7',  word:'demographics',     phonetic:'/ˌdɛməˈɡræfɪks/',    mistake:'The "de" at the start is /də/ or /dɛ/, not /diː/.', example:'The target demographics are 18–34 year olds.' },
    { id:'w8',  word:'psychographics',   phonetic:'/ˌsaɪkəˈɡræfɪks/',   mistake:'The "psy" is /saɪ/, not /psiː/ or /sɪk/.', example:'Psychographics reveal attitudes and values.' },
    { id:'w9',  word:'remarketing',      phonetic:'/ˌriːˈmɑːrkɪtɪŋ/',   mistake:'Stress the SECOND syllable (ree-MAR-ket-ing), not the first.', example:'Remarketing brings back visitors who did not convert.' },
    { id:'w10', word:'retargeting',      phonetic:'/ˌriːˈtɑːrɡɪtɪŋ/',   mistake:'Similar to remarketing — stress the second syllable.', example:'Retargeting campaigns usually have higher CTR.' },
    { id:'w11', word:'segmentation',     phonetic:'/ˌsɛɡmənˈteɪʃən/',   mistake:'The "men" is /mən/, not /meɪn/ or /mɛn/.', example:'Audience segmentation improves conversion rates.' },
    { id:'w12', word:'benchmark',        phonetic:'/ˈbɛntʃmɑːrk/',       mistake:'Only two syllables (BENCH-mark), not three.', example:'What is the industry benchmark for CTR?' },
    { id:'w13', word:'engagement',       phonetic:'/ɪnˈɡeɪdʒmənt/',     mistake:'Stress the second syllable (in-GAGE-ment).', example:'Engagement rate matters more than follower count.' },
    { id:'w14', word:'conversion',       phonetic:'/kənˈvɜːrʒən/',      mistake:'Stress the second syllable (con-VER-zhun), not the first.', example:'The conversion rate doubled last month.' },
    { id:'w15', word:'revenue',          phonetic:'/ˈrɛvənuː/',          mistake:'Three syllables (REV-enn-yoo), not two. The "e" is /ɛ/.', example:'Revenue grew 18% quarter on quarter.' },
    { id:'w16', word:'analytics',        phonetic:'/ˌænəˈlɪtɪks/',      mistake:'Stress the third syllable (an-uh-LIT-iks).', example:'Google Analytics shows the traffic sources.' },
    { id:'w17', word:'impression',       phonetic:'/ɪmˈprɛʃən/',        mistake:'Stress the second syllable (im-PRESS-ion).', example:'The ad received 50,000 impressions.' },
    { id:'w18', word:'funnel',           phonetic:'/ˈfʌnəl/',            mistake:'Two syllables (FUN-nel), not three. The "u" is /ʌ/.', example:'The marketing funnel has five stages.' },
    { id:'w19', word:'milestone',        phonetic:'/ˈmaɪlstoʊn/',        mistake:'Stress the first syllable (MILE-stone).', example:'Hitting 10,000 leads was a real milestone.' },
    { id:'w20', word:'collaborate',      phonetic:'/kəˈlæbəreɪt/',       mistake:'Stress the second syllable (col-LAB-orate), not the first.', example:'The design team collaborates with media buyers.' },
    { id:'w21', word:'funnel',           phonetic:'/ˈfʌnəl/',            mistake:'Two syllables (FUN-nel), not three. The "u" is /ʌ/.', example:'The marketing funnel has five stages.' },
    { id:'w22', word:'milestone',        phonetic:'/ˈmaɪlstoʊn/',        mistake:'Stress the first syllable (MILE-stone).', example:'Hitting 10,000 leads was a real milestone.' },
    { id:'w23', word:'attribution',      phonetic:'/ˌætrɪˈbjuːʃən/',     mistake:'Stress the third syllable (at-tri-BYOO-shun).', example:'Attribution models help us understand the customer journey.' },
    { id:'w24', word:'psychographics',   phonetic:'/ˌsaɪkəˈɡræfɪks/',    mistake:'The "psy" is /saɪ/, not /psiː/ or /sɪk/.', example:'Psychographics reveal attitudes and values.' },
    { id:'w25', word:'remarketing',      phonetic:'/ˌriːˈmɑːrkɪtɪŋ/',    mistake:'Stress the SECOND syllable (ree-MAR-ket-ing), not the first.', example:'Remarketing brings back visitors who did not convert.' },
    { id:'w26', word:'segmentation',     phonetic:'/ˌsɛɡmənˈteɪʃən/',    mistake:'The "men" is /mən/, not /meɪn/ or /mɛn/.', example:'Audience segmentation improves conversion rates.' },
    { id:'w27', word:'benchmark',        phonetic:'/ˈbɛntʃmɑːrk/',        mistake:'Only two syllables (BENCH-mark), not three.', example:'What is the industry benchmark for CTR?' },
    { id:'w28', word:'engagement',       phonetic:'/ɪnˈɡeɪdʒmənt/',      mistake:'Stress the second syllable (in-GAGE-ment).', example:'Engagement rate matters more than follower count.' },
    { id:'w29', word:'conversion',       phonetic:'/kənˈvɜːrʒən/',       mistake:'Stress the second syllable (con-VER-zhun), not the first.', example:'The conversion rate doubled last month.' },
    { id:'w30', word:'revenue',          phonetic:'/ˈrɛvənuː/',           mistake:'Three syllables (REV-enn-yoo), not two. The "e" is /ɛ/.', example:'Revenue grew 18% quarter on quarter.' },
    { id:'w31', word:'analytics',        phonetic:'/ˌænəˈlɪtɪks/',       mistake:'Stress the third syllable (an-uh-LIT-iks).', example:'Google Analytics shows the traffic sources.' },
    { id:'w32', word:'impression',       phonetic:'/ɪmˈprɛʃən/',         mistake:'Stress the second syllable (im-PRESS-ion).', example:'The ad received 50,000 impressions.' },
    { id:'w33', word:'programmatic',    phonetic:'/ˌproʊɡrəˈmætɪk/',    mistake:'Stress the third syllable (pro-gram-MAT-ic).', example:'Programmatic buying automates ad placement.' },
    { id:'w34', word:'viewability',      phonetic:'/ˌvjuːəˈbɪləti/',      mistake:'Stress the second syllable (view-AB-il-ity).', example:'Viewability measures if the ad was actually seen.' },
    { id:'w35', word:'frequency',        phonetic:'/ˈfriːkwənsi/',        mistake:'Stress the first syllable (FRE-quen-cy).', example:'Frequency capping prevents ad fatigue.' },
    { id:'w36', word:'lookalike',        phonetic:'/ˈlʊkəlaɪk/',          mistake:'Stress the first syllable (LOOK-a-like).', example:'Lookalike audiences find similar users.' },
    { id:'w37', word:'bid strategy',     phonetic:'/ˈbɪd ˌstrætədʒi/',    mistake:'Two words: BID STRATEGY. Stress both.', example:'Bid strategy determines how much you pay per click.' },
    { id:'w38', word:'landing page',     phonetic:'/ˈlændɪŋ ˌpeɪdʒ/',     mistake:'Two words: LANDING PAGE. Stress the first of each.', example:'The landing page must match the ad promise.' },
    { id:'w39', word:'call to action',   phonetic:'/ˈkɔːl tuː ˈækʃən/',   mistake:'Three words: CALL TO ACTION. Stress CALL and AC-.', example:'A clear call to action improves conversion rates.' },
    { id:'w40', word:'cost per lead',    phonetic:'/ˈkɔːst pər ˈliːd/',   mistake:'Three words: COST PER LEAD. Stress COST and LEAD.', example:'Our cost per lead dropped to 15 Turkish lira.' },
    { id:'w41', word:'creative testing', phonetic:'/kriˈeɪtɪv ˈtestɪŋ/',   mistake:'Stress cre-A-tive and TEST-ing.', example:'Creative testing shows which ad performs best.' },
    { id:'w42', word:'audience',         phonetic:'/ˈɔːdiəns/',            mistake:'Stress the first syllable (AU-di-ence). Three syllables.', example:'The audience responds better to video content.' },
    { id:'w43', word:'budget',           phonetic:'/ˈbʌdʒɪt/',             mistake:'Two syllables (BUDG-et). The "u" is /ʌ/.', example:'We increased the budget for the best campaigns.' },
    { id:'w44', word:'insights',         phonetic:'/ˈɪnsaɪts/',            mistake:'Two syllables (IN-sights). Stress the first.', example:'The insights show where users drop off.' },
    { id:'w45', word:'strategy',         phonetic:'/ˈstrætədʒi/',          mistake:'Three syllables (STRAT-e-gy). The "th" is /t/.', example:'Our strategy focuses on retargeting warm leads.' },
    { id:'w46', word:'advertising',      phonetic:'/ˈædvərtaɪzɪŋ/',        mistake:'Four syllables (AD-ver-tis-ing). Stress the first.', example:'Advertising costs rose during the holiday season.' },
    { id:'w47', word:'performance',      phonetic:'/pərˈfɔːrməns/',        mistake:'Start with /p/ not /b/. Stress the second syllable.', example:'Performance marketing gives measurable results.' },
    { id:'w48', word:'campaign',         phonetic:'/kæmˈpeɪn/',            mistake:'Start with /k/ not /sh/. Two syllables.', example:'The campaign generated 1,200 qualified leads.' },
    { id:'w49', word:'marketing',        phonetic:'/ˈmɑːrkɪtɪŋ/',          mistake:'Three syllables (MAR-ket-ing). Stress the first.', example:'Marketing and sales must work together.' },
    { id:'w50', word:'management',       phonetic:'/ˈmænɪdʒmənt/',         mistake:'Three syllables (MAN-age-ment). The "a" is /æ/.', example:'Campaign management takes daily attention.' },
    { id:'w51', word:'measurement',      phonetic:'/ˈmeʒərmənt/',          mistake:'Three syllables (MEAS-ure-ment). The "s" is /ʒ/.', example:'Accurate measurement is the foundation of optimization.' },
    { id:'w52', word:'authentication',   phonetic:'/ɔːˌθentɪˈkeɪʃn/',      mistake:'Five syllables. Stress the fourth (au-then-ti-CA-tion).', example:'Two-factor authentication protects ad accounts.' },
    { id:'w53', word:'integration',      phonetic:'/ˌɪntɪˈɡreɪʃn/',        mistake:'Four syllables. Stress the third (in-te-GRA-tion).', example:'The CRM integration syncs leads automatically.' },
    { id:'w54', word:'automation',       phonetic:'/ˌɔːtəˈmeɪʃn/',         mistake:'Four syllables. Stress the third (au-to-MA-tion).', example:'Marketing automation saves hours every week.' },
    { id:'w55', word:'acquisition',      phonetic:'/ˌækwɪˈzɪʃn/',          mistake:'Four syllables. Stress the third (ac-qui-SI-tion).', example:'Customer acquisition cost must stay below revenue.' },
    { id:'w56', word:'retention',        phonetic:'/rɪˈtenʃn/',            mistake:'Three syllables (re-TEN-tion). Stress the second.', example:'Retention is cheaper than acquisition.' },
    { id:'w57', word:'placement',        phonetic:'/ˈpleɪsmənt/',          mistake:'Two syllables (PLACE-ment). Stress the first.', example:'Ad placement affects how many people see your ad.' },
    { id:'w58', word:'tracking',         phonetic:'/ˈtrækɪŋ/',             mistake:'Two syllables (TRACK-ing). Short "a" sound.', example:'Pixel tracking shows which ads convert.' },
    { id:'w59', word:'scaling',          phonetic:'/ˈskeɪlɪŋ/',            mistake:'Two syllables (SCAL-ing). Long "a" sound.', example:'Scaling the winning campaign doubled our leads.' },
    { id:'w60', word:'reporting',        phonetic:'/rɪˈpɔːrtɪŋ/',          mistake:'Three syllables (re-PORT-ing). Stress the second.', example:'Weekly reporting keeps the client informed.' },

    /* ---- FIELD WORDS: media buying & advertising (the /p/ problem lives here) ---- */
    { id:'w61', word:'public',           phonetic:'/ˈpʌblɪk/',             mistake:'Pronounce /p/, NOT /b/. Say PUB-lic, never BUB-lic.', example:'Public companies report their revenue quarterly.' },
    { id:'w62', word:'publish',          phonetic:'/ˈpʌblɪʃ/',             mistake:'/p/ not /b/. PUB-lish, not BUB-lish.', example:'We publish a weekly performance report.' },
    { id:'w63', word:'purchase',         phonetic:'/ˈpɜːrtʃəs/',           mistake:'/p/ not /b/. PUR-chase.', example:'The purchase completed after three clicks.' },
    { id:'w64', word:'pay per click',    phonetic:'/ˌpeɪ pər ˈklɪk/',      mistake:'The PAY is /p/ and the PER is a soft schwa. Do not say BAY.', example:'Pay per click pricing is common in search.' },
    { id:'w65', word:'page',             phonetic:'/peɪdʒ/',               mistake:'Starts with /p/, not /b/. PAGE, not BAGE.', example:'The landing page loaded slowly on mobile.' },
    { id:'w66', word:'platform',         phonetic:'/ˈplætfɔːrm/',          mistake:'/p/ + /l/. The /l/ is clear, not dropped.', example:'Each platform has different auction rules.' },
    { id:'w67', word:'price',            phonetic:'/praɪs/',               mistake:'/p/ not /b/. PRICE, not BRICE.', example:'We tested three different price points.' },
    { id:'w68', word:'profit',           phonetic:'/ˈprɒfɪt/',             mistake:'/p/ not /b/. PROFIT, not BROFIT. This is the most commonly mispronounced word in your field.', example:'Profit margin improved after we cut waste.' },
    { id:'w69', word:'proper',           phonetic:'/ˈprɒpər/',             mistake:'/p/ not /b/. PROP-er, not BROP-er.', example:'Set up the proper event before launching.' },
    { id:'w70', word:'performance',      phonetic:'/pərˈfɔːrməns/',        mistake:'THE classic Arabic error: BER-formance. It is /p/, always.', example:'The campaign performance declined in week three.' },
    { id:'w71', word:'personal',         phonetic:'/ˈpɜːrsənl/',           mistake:'/p/ not /b/. PER-sonal, not BER-sonal.', example:'Build a personal brand, not just a company page.' },
    { id:'w72', word:'present',          phonetic:'/ˈpreznt/',             mistake:'/p/ not /b/. PRE-sent.', example:'I will present the results to the client.' },
    { id:'w73', word:'percentage',       phonetic:'/pərˈsentɪdʒ/',         mistake:'/p/ not /b/. per-CENT-age.', example:'The conversion percentage rose to 4.2%.' },
    { id:'w74', word:'possibility',      phonetic:'/ˌpɒsəˈbɪləti/',        mistake:'/p/ not /b/. pos-si-BIL-ity.', example:'There is a possibility the budget will increase.' },
    { id:'w75', word:'potential',        phonetic:'/pəˈtenʃl/',            mistake:'/p/ not /b/. po-TEN-shul.', example:'The potential client asked for a proposal.' },
    { id:'w76', word:'promotion',        phonetic:'/prəˈməʊʃn/',           mistake:'/p/ not /b/. pro-MO-tion.', example:'The promotion ran for two weeks.' },
    { id:'w77', word:'process',          phonetic:'/ˈprəʊses/',            mistake:'/p/ not /b/. PRO-cess.', example:'We documented the reporting process.' },
    { id:'w78', word:'product',          phonetic:'/ˈprɒdʌkt/',            mistake:'/p/ not /b/. PRO-duct.', example:'The product page had a clear call to action.' },
    { id:'w79', word:'project',          phonetic:'/ˈprɒdʒekt/',           mistake:'/p/ not /b/. PRO-ject.', example:'The project timeline was three months.' },
    { id:'w80', word:'plan',             phonetic:'/plæn/',                mistake:'/p/ not /b/. PLAN, not BLAN. Short and sharp.', example:'Plan the campaign before you spend a pound.' },
    { id:'w81', word:'play',             phonetic:'/pleɪ/',                mistake:'/p/ not /b/. PLAY, not BLAY.', example:'The video will play automatically on mute.' },
    { id:'w82', word:'please',           phonetic:'/pliːz/',               mistake:'/p/ not /b/. PLEASE, not BLEEZE.', example:'Please send the report by Friday.' },
    { id:'w83', word:'practice',         phonetic:'/ˈpræktɪs/',            mistake:'/p/ not /b/. PRAC-tice.', example:'Daily practice is what builds the skill.' },
    { id:'w84', word:'point',            phonetic:'/pɔɪnt/',               mistake:'/p/ not /b/. POINT, not BOINT.', example:'There is one point I want to raise.' },
    { id:'w85', word:'put',              phonetic:'/pʊt/',                 mistake:'/p/ not /b/. PUT, not BUT. Very short vowel.', example:'Put the budget into the best ad set.' },
    { id:'w86', word:'people',           phonetic:'/ˈpiːpl/',              mistake:'/p/ not /b/. PEE-ple.', example:'People scroll past weak creative in one second.' },
    { id:'w87', word:'problem',          phonetic:'/ˈprɒbləm/',            mistake:'/p/ not /b/. PROB-lem.', example:'The problem was the landing page, not the ad.' },
    { id:'w88', word:'provide',          phonetic:'/prəˈvaɪd/',            mistake:'/p/ not /b/. pro-VIDE.', example:'We provide monthly reporting to clients.' },
    { id:'w89', word:'purpose',          phonetic:'/ˈpɜːrpəs/',            mistake:'/p/ not /b/. PUR-pose.', example:'Every ad needs one clear purpose.' },
    { id:'w90', word:'partnership',      phonetic:'/ˈpɑːrtnərʃɪp/',        mistake:'/p/ not /b/. PART-ner-ship.', example:'We signed a partnership with a local agency.' },

    /* ---- more field vocabulary ---- */
    { id:'w91', word:'analytics',        phonetic:'/ˌænəˈlɪtɪks/',        mistake:'an-uh-LIT-iks. Do not say ana-LY-tics.', example:'Analytics shows the drop came from iOS traffic.' },
    { id:'w92', word:'benchmark',        phonetic:'/ˈbentʃmɑːrk/',         mistake:'BENCH-mark. Two syllables only.', example:'Our cost per lead beats the industry benchmark.' },
    { id:'w93', word:'cart',             phonetic:'/kɑːrt/',               mistake:'One syllable. CART, not KA-RET.', example:'Cart abandonment is highest on mobile.' },
    { id:'w94', word:'checkout',         phonetic:'/ˈtʃekaʊt/',            mistake:'CHECK-out. Two clear parts.', example:'The checkout page took four seconds to load.' },
    { id:'w95', word:'collateral',       phonetic:'/kəˈlætərəl/',          mistake:'col-LAT-er-al. Stress the second syllable.', example:'We produced the ad collateral in-house.' },
    { id:'w96', word:'commission',       phonetic:'/kəˈmɪʃn/',             mistake:'com-MIS-sion. Stress the second.', example:'The platform takes no commission on leads.' },
    { id:'w97', word:'competitor',       phonetic:'/kəmˈpetɪtər/',         mistake:'com-PET-i-tor. Stress the second.', example:'Our competitor bid twice our budget.' },
    { id:'w98', word:'compliance',       phonetic:'/kəmˈplaɪəns/',         mistake:'com-PLI-ance. Not com-PLAY-ance.', example:'Ad compliance rules differ by country.' },
    { id:'w99', word:'conversion',       phonetic:'/kənˈvɜːrʒn/',          mistake:'con-VER-zhun. The "v" is voiced \u2014 lips touch.', example:'The conversion rate doubled after the redesign.' },
    { id:'w100',word:'credibility',      phonetic:'/ˌkredəˈbɪləti/',       mistake:'cred-i-BIL-i-ty. Stress the third.', example:'Case studies build credibility faster than claims.' }
  ],

  /* Difficult sounds for Arabic speakers — minimal pairs */
  sounds: [
    { id:'s1', pair:'/p/ vs /b/', desc:'Arabic lacks /p/, so it is often replaced with /b/.', pWords:['park','pin','cup','price'], bWords:['bark','bin','cub','brice'], tip:'Press your lips together firmly for /p/. For /b/, the lips are the same but the voice is on.' },
    { id:'s2', pair:'/v/ vs /f/', desc:'Arabic lacks /v/, so it is often replaced with /f/.', vWords:['very','van','vest','vote'], fWords:['ferry','fan','fest','boat'], tip:'For /v/, touch your top teeth to your bottom lip and vibrate. For /f/, same position but no voice.' },
    { id:'s3', pair:'/g/ vs /k/', desc:'Both exist in Arabic, but /g/ is sometimes replaced with /k/ in certain positions.', gWords:['go','game','gold','big'], kWords:['coat','came','cold','back'], tip:'For /g/, the back of the tongue touches the soft palate with voice. For /k/, same position but no voice.' },
    { id:'s4', pair:'/tʃ/ vs /sh/', desc:'The /tʃ/ sound (as in "chair") does not exist in Arabic.', tchWords:['chair','chips','lunch','watch'], shWords:['share','ships','wash','cash'], tip:'For /tʃ/, start with /t/ and release into /sh/. For /sh/, the tongue is further back.' },
    { id:'s5', pair:'/θ/ vs /s/', desc:'The /θ/ sound (as in "think") does not exist in Arabic and is often replaced with /s/.', thWords:['think','thank','thick','path'], sWords:['sink','sank','sick','pass'], tip:'Put your tongue between your teeth and blow air for /θ/. For /s/, the tongue is behind the teeth.' },
    { id:'s6', pair:'/ð/ vs /d/', desc:'The /ð/ sound (as in "this") does not exist in Arabic and is often replaced with /d/.', thWords:['this','that','breathe','other'], dWords:['dis','dat','breed','udder'], tip:'Same tongue position as /θ/ (between teeth) but with voice for /ð/. For /d/, the tongue touches the ridge behind the teeth.' }
  ],

  /* Practice sentences organized by sound group */
  sentences: [
    { id:'sent1', group:'/p/ vs /b/', sentences:[
      'The park was full of people playing ball.',
      'Buy the pen, not the pencil.',
      'The baby is sleeping in the crib.',
      'We need a better plan for the product launch.'
    ]},
    { id:'sent2', group:'/v/ vs /f/', sentences:[
      'The very best ads are visually fresh.',
      'We value honest feedback from the team.',
      'The vote was verified by the finance staff.',
      'Five verticals drove the most volume.'
    ]},
    { id:'sent3', group:'/g/ vs /k/', sentences:[
      'The goal is to grow by the second quarter.',
      'We gave the new creative a good score.',
      'The gold campaign began with a kickoff.',
      'Big ideas need careful calculation.'
    ]},
    { id:'sent4', group:'/tʃ/ vs /sh/', sentences:[
      'The chair of the board chose the channel mix.',
      'We watched the engagement chart reach new heights.',
      'The team lunched and chatted about the strategy.',
      'Share the chips, not the chocolate, with the children.'
    ]},
    { id:'sent5', group:'/θ/ vs /s/', sentences:[
      'I think the theory worth the thinking is thorough.',
      'Thanks for thinking through the conversion math.',
      'The thick report on sales was thoughtful.',
      'The north path has the most foot traffic.'
    ]},
    { id:'sent6', group:'/ð/ vs /d/', sentences:[
      'This method is better than the other approach.',
      'The weather in December is rather mild.',
      'Breathe deeply before you either answer or ask.',
      'My mother and brother gathered together.'
    ]},
    { id:'sent7', group:'Client meeting sentences', sentences:[
      'Our cost per lead decreased from 25 to 15 Turkish lira over three months.',
      'The client wants to increase the budget for the next campaign.',
      'I recommend we focus on lookalike audiences for this product.',
      'The landing page needs a stronger call to action to improve conversions.',
      'We should test three different ad creatives before scaling the budget.'
    ]},
    { id:'sent8', group:'Interview and career sentences', sentences:[
      'I managed over 27 performance campaigns across multiple industries.',
      'My background in media buying helps me understand the full funnel.',
      'I am comfortable presenting results to clients and stakeholders.',
      'I use analytics to make data-driven decisions every day.',
      'I am looking for a role where I can grow and contribute to the team.'
    ]},
    { id:'sent9', group:'Advanced marketing terms', sentences:[
      'Programmatic buying allows us to reach specific audiences at scale.',
      'Viewability is becoming a major concern for brand safety.',
      'Frequency capping prevents users from seeing the same ad too often.',
      'The attribution model shows which channels drive the most conversions.',
      'A higher bid strategy can improve our ad placement and reach.'
    ]}
  ],

  /* 15-minute daily training plan */
  dailyPlan: [
    { time:'0:00 – 3:00',   title:'Warm-up',           desc:'Review yesterday\'s words. Say each one three times, slowly.' },
    { time:'3:00 – 7:00',   title:'Difficult Sounds',   desc:'Pick one sound pair. Practice minimal pairs slowly, then at normal speed.' },
    { time:'7:00 – 11:00',  title:'Word Practice',      desc:'Take 3 difficult words. Use each in a sentence. Record yourself saying them.' },
    { time:'11:00 – 14:00', title:'Sentence Practice',  desc:'Read the practice sentences for today\'s sound group. Focus on accuracy.' },
    { time:'14:00 – 15:00', title:'Record & Review',    desc:'Record all 3 words + 1 sentence. Listen back and compare with the model.' }
  ],

  /* 4-week schedule */
  weeks: [
    { week:1, title:'Foundation', focus:'/p/ vs /b/, /v/ vs /f/', tasks:[
      'Practice minimal pairs for /p/ and /b/ daily',
      'Learn the lip position for /v/ vs /f/',
      'Practice 5 difficult words with recordings',
      'Use YouGlish to hear words in real context'
    ]},
    { week:2, title:'Building', focus:'/g/ vs /k/, /tʃ/ vs /sh/', tasks:[
      'Practice /g/ and /k/ minimal pairs',
      'Master /tʃ/ (chair) vs /sh/ (share)',
      'Record yourself reading full sentences',
      'Start using Forvo to check unfamiliar words'
    ]},
    { week:3, title:'Consolidation', focus:'/θ/ vs /s/, /ð/ vs /d/', tasks:[
      'Practice /θ/ (think) vs /s/ (sink)',
      'Master /ð/ (this) vs /d/ (dis)',
      'Complete the full 15-minute daily plan',
      'Review all difficult words from weeks 1–2'
    ]},
    { week:4, title:'Mastery', focus:'All sounds + real-world practice', tasks:[
      'Review all six sound pairs',
      'Practice all 20 difficult words with recordings',
      'Record a 1-minute self-introduction using marketing vocabulary',
      'Use ELSA Speak to get AI feedback on your pronunciation'
    ]}
  ]
};

/* ---------------------------------------------------------------------
   RECORDING STATE (module-level — persists during the session)
   --------------------------------------------------------------------- */
let speakingRecorder = null;
let speakingChunks = [];
let speakingRecording = false;
let speakingAudioURL = null;

/* ---------------------------------------------------------------------
   RENDER — master draw function
   --------------------------------------------------------------------- */
function drawSpeaking(){
  drawBP();
  drawSpeakingTools();
  drawSpeakingWords();
  drawSpeakingSounds();
  drawSpeakingSentences();
  drawSpeakingDailyPlan();
  drawSpeakingSchedule();
  drawSpeakingProgress();
}

/* ---------------------------------------------------------------------
   SECTION: The B / P problem — the single most common Arabic error
   --------------------------------------------------------------------- */
const BP_PAIRS = [
  {wrong:'berformance', right:'performance',    ex:'Campaign performance improved after the creative change.'},
  {wrong:'campaign',    right:'campaign',       ex:'The campaign reached 500,000 people in one week.'},
  {wrong:'bublic',      right:'public',         ex:'Public data shows the trend clearly.'},
  {wrong:'bublish',     right:'publish',        ex:'We publish a weekly performance report.'},
  {wrong:'purchase',    right:'purchase',       ex:'The purchase happened on the second click.'},
  {wrong:'bay',         right:'pay per click',  ex:'Pay per click pricing is standard in search.'},
  {wrong:'bage',        right:'page',           ex:'The landing page needs a stronger headline.'},
  {wrong:'brice',       right:'price',          ex:'We tested three price points.'},
  {wrong:'brofit',      right:'profit',         ex:'Profit margin improved after we cut waste.'},
  {wrong:'bersonal',    right:'personal',       ex:'Your personal brand is an asset.'},
  {wrong:'percentage',  right:'percentage',     ex:'The conversion percentage rose to 4.2%'},
  {wrong:'possibility', right:'possibility',    ex:'There is a possibility the budget will grow.'},
  {wrong:'potential',   right:'potential',      ex:'The potential client asked for a proposal.'},
  {wrong:'promotion',   right:'promotion',      ex:'The promotion ran for two weeks.'},
  {wrong:'brocess',     right:'process',        ex:'We documented the reporting process.'},
  {wrong:'broduct',     right:'product',        ex:'The product page had a clear call to action.'},
  {wrong:'broject',     right:'project',        ex:'The project timeline was three months.'},
  {wrong:'blan',        right:'plan',           ex:'Plan the campaign before you spend.'},
  {wrong:'beople',      right:'people',         ex:'People scroll past weak creative in a second.'},
  {wrong:'problem',     right:'problem',        ex:'The problem was the page, not the ad.'},
  {wrong:'provide',     right:'provide',        ex:'We provide monthly reporting.'},
  {wrong:'partnership', right:'partnership',    ex:'We signed a partnership with an agency.'},
  {wrong:'blease',      right:'please',         ex:'Please send the report by Friday.'},
  {wrong:'point',       right:'point',          ex:'There is one point I want to raise.'},
  {wrong:'put',         right:'put',            ex:'Put the budget into the best ad set.'}
];

function drawBP(){
  const el = $('bpDrill');
  if(!el) return;

  let html = '<div class="bpHow">'
    + '<div class="bpRule"><b>1.</b> Put your lips together firmly and push air out &mdash; <b>/p/</b> is a small explosion. No voice.'
    + '<div class="bpFeel">Hold your hand an inch from your mouth. You should feel a puff of air on /p/ and <b>nothing</b> on /b/.</div></div>'
    + '<div class="bpRule"><b>2.</b> /b/ is the same mouth position but with your voice switched on &mdash; you feel it buzz in your throat.'
    + '<div class="bpFeel">Touch your throat. /b/ vibrates, /p/ does not. That is the whole difference.</div></div>'
    + '<div class="bpRule"><b>3.</b> Drill the pairs below out loud, slow then fast: <b>p</b>... <b>b</b>... <b>p</b>... <b>b</b>... then the word.'
    + '<div class="bpFeel">Do this for 3 minutes every day. It takes about two weeks to rewire.</div></div>'
    + '</div>';

  html += '<div class="bpGrid">';

  BP_PAIRS.forEach(function(pr, i){
    html += '<div class="bpPair">'
      + '<div class="bpHead">'
      +   '<button class="bpPlay" onclick="playWord(\'' + esc(pr.right) + '\')" title="Hear it">&#9654;</button>'
      +   '<span class="bpRight">' + esc(pr.right) + '</span>'
      + '</div>'
      + '<div class="bpWrong"><span class="bpWrongTag">YOU SAY</span>' + esc(pr.wrong) + '</div>'
      + '<div class="bpEx">&ldquo;' + esc(pr.ex) + '&rdquo;</div>'
      + '</div>';
  });

  html += '</div>';

  html += '<div class="bpTip">'
    + '<b>Why this matters so much:</b> in your field, /p/ words are everywhere &mdash; <i>performance, campaign, page, price, profit, product, platform, placement, pixel, click-through</i>. '
    + 'A native speaker will understand you anyway, but the moment you say <i>berformance</i> in an interview the impression is set. Fix this one sound and your spoken English jumps a level.'
    + '</div>';

  el.innerHTML = html;
}

/* ---------------------------------------------------------------------
   SECTION: Pronunciation Tools
   --------------------------------------------------------------------- */
function drawSpeakingTools(){
  const el = $('speakingTools');
  if(!el) return;

  let html = '';
  SPEAKING_DATA.tools.forEach(function(tool){
    html += '<a class="speakTool" href="' + esc(tool.url) + '" target="_blank" rel="noopener">'
      + '<span class="speakToolIcon">' + esc(tool.icon) + '</span>'
      + '<span class="speakToolName">' + esc(tool.name) + '</span>'
      + '<span class="speakToolDesc">' + esc(tool.desc) + '</span>'
      + '<span class="speakToolLink">OPEN →</span>'
      + '</a>';
  });
  el.innerHTML = html;
}

/* ---------------------------------------------------------------------
   SECTION: Difficult Words
   --------------------------------------------------------------------- */
function drawSpeakingWords(){
  const el = $('speakingWords');
  if(!el) return;

  const wordsDone = (S.speaking && S.speaking.wordsDone) ? S.speaking.wordsDone.length : 0;

  let html = '';
  SPEAKING_DATA.words.forEach(function(w){
    const isDone = S.speaking && S.speaking.wordsDone && S.speaking.wordsDone.indexOf(w.id) >= 0;
    html += '<div class="wordCard' + (isDone ? ' wordDone' : '') + '">'
      + '<div class="wordHead">'
      + '<span class="wordName">' + esc(w.word) + '</span>'
      + '<span class="wordPhonetic">' + esc(w.phonetic) + '</span>'
      + '<button class="playBtn" onclick="playWord(\'' + esc(w.word) + '\')" title="Hear pronunciation">▶</button>'
      + '<button class="wordCheck' + (isDone ? ' checked' : '') + '" onclick="markWordDone(\'' + w.id + '\')" title="Mark as practiced">✓</button>'
      + '</div>'
      + '<div class="wordMistake">⚠ ' + esc(w.mistake) + '</div>'
      + '<div class="wordExample">" ' + esc(w.example) + ' "</div>'
      + '</div>';
  });
  el.innerHTML = html;

  const tag = $('speakingWordsTag');
  if(tag) tag.textContent = wordsDone + ' / ' + SPEAKING_DATA.words.length + ' DONE';
}

/* ---------------------------------------------------------------------
   SECTION: Difficult Sounds
   --------------------------------------------------------------------- */
function drawSpeakingSounds(){
  const el = $('speakingSounds');
  if(!el) return;

  let html = '';
  SPEAKING_DATA.sounds.forEach(function(s){
    html += '<div class="soundCard">'
      + '<div class="soundPair">' + esc(s.pair) + '</div>'
      + '<div class="soundDesc">' + esc(s.desc) + '</div>'
      var firstKey = Object.keys(s).find(function(k){ return k !== 'id' && k !== 'pair' && k !== 'desc' && k !== 'tip' && Array.isArray(s[k]); });
      var secondKey = Object.keys(s).find(function(k){ return k !== 'id' && k !== 'pair' && k !== 'desc' && k !== 'tip' && Array.isArray(s[k]) && k !== firstKey; });

      html += '<div class="soundPairs">'
        + '<div class="soundCol">'
        + '<div class="soundLabel">' + esc(s.pair.split('vs')[0].trim()) + '</div>';
      if(firstKey) s[firstKey].forEach(function(w){
        html += '<span class="soundWord">' + esc(w) + '</span>';
      });
      html += '</div>'
        + '<div class="soundCol">'
        + '<div class="soundLabel">' + esc(s.pair.split('vs')[1].trim()) + '</div>';
      if(secondKey) s[secondKey].forEach(function(w){
        html += '<span class="soundWord">' + esc(w) + '</span>';
      });
      html += '</div>'
        + '</div>'
      + '<div class="soundTip">💡 ' + esc(s.tip) + '</div>'
      + '</div>';
  });
  el.innerHTML = html;
}

/* ---------------------------------------------------------------------
   SECTION: Practice Sentences
   --------------------------------------------------------------------- */
function drawSpeakingSentences(){
  const el = $('speakingSentences');
  if(!el) return;

  let html = '';
  SPEAKING_DATA.sentences.forEach(function(g){
    html += '<div class="sentenceGroup">'
      + '<div class="sentenceGroupTitle">' + esc(g.group) + '</div>'
      + '<div class="sentenceList">';
    g.sentences.forEach(function(s, i){
      html += '<div class="sentenceItem">'
        + '<span class="sentenceNum">' + (i + 1) + '</span>'
        + '<span class="sentenceText">' + esc(s) + '</span>'
        + '<button class="playBtn small" onclick="playWord(\'' + esc(s) + '\')" title="Hear sentence">▶</button>'
        + '</div>';
    });
    html += '</div></div>';
  });
  el.innerHTML = html;
}

/* ---------------------------------------------------------------------
   SECTION: Daily Training Plan
   --------------------------------------------------------------------- */
function drawSpeakingDailyPlan(){
  const el = $('speakingDailyPlan');
  if(!el) return;

  let html = '<div class="planList">';
  SPEAKING_DATA.dailyPlan.forEach(function(p){
    html += '<div class="planItem">'
      + '<div class="planTime">' + esc(p.time) + '</div>'
      + '<div class="planBody">'
      + '<div class="planTitle">' + esc(p.title) + '</div>'
      + '<div class="planDesc">' + esc(p.desc) + '</div>'
      + '</div>'
      + '</div>';
  });
  html += '</div>';
  el.innerHTML = html;
}

/* ---------------------------------------------------------------------
   SECTION: 4-Week Schedule
   --------------------------------------------------------------------- */
function drawSpeakingSchedule(){
  const el = $('speakingSchedule');
  if(!el) return;

  let html = '';
  SPEAKING_DATA.weeks.forEach(function(w){
    html += '<div class="weekCard">'
      + '<div class="weekHeader">'
      + '<div class="weekNumber">WEEK ' + w.week + '</div>'
      + '<div class="weekTitle">' + esc(w.title) + '</div>'
      + '</div>'
      + '<div class="weekFocus">Focus: ' + esc(w.focus) + '</div>'
      + '<div class="weekTasks">';
    w.tasks.forEach(function(t){
      html += '<div class="weekTask">'
        + '<span class="weekTaskCheck">○</span>'
        + '<span>' + esc(t) + '</span>'
        + '</div>';
    });
    html += '</div></div>';
  });
  el.innerHTML = html;
}

/* ---------------------------------------------------------------------
   SECTION: Progress Tracking
   --------------------------------------------------------------------- */
function drawSpeakingProgress(){
  const el = $('speakingProgress');
  if(!el) return;

  const prog = getSpeakingProgress();
  const recordings = (S.speaking && S.speaking.recordings) ? S.speaking.recordings.length : 0;

  let html = '<div class="grid">'
    + '<div class="stat">'
    + '<div class="h"><span class="n">Words Practiced</span><span class="lv">' + prog.wordsDone + ' / ' + prog.totalWords + '</span></div>'
    + '<div class="bar thin"><i style="width:' + prog.wordPct + '%"></i></div>'
    + '<div class="sb">+5 XP per word</div>'
    + '</div>'
    + '<div class="stat">'
    + '<div class="h"><span class="n">Recordings</span><span class="lv">' + recordings + '</span></div>'
    + '<div class="bar thin"><i style="width:' + Math.min(100, recordings * 10) + '%"></i></div>'
    + '<div class="sb">+10 XP per recording</div>'
    + '</div>'
    + '<div class="stat">'
    + '<div class="h"><span class="n">Overall Progress</span><span class="lv">' + prog.overallPct + '%</span></div>'
    + '<div class="bar thin"><i style="width:' + prog.overallPct + '%"></i></div>'
    + '<div class="sb">Words + recordings combined</div>'
    + '</div>'
    + '</div>'
    + '<div class="recordingArea">'
    + '<button class="recBtn' + (speakingRecording ? ' recActive' : '') + '" onclick="speakingRecording ? stopRecording() : startRecording()">'
    + (speakingRecording ? '⏹ Stop & Play' : '⏺ Record Yourself')
    + '</button>'
    + '<div class="recStatus" id="recStatus">'
    + (speakingRecording ? 'Recording... speak now!' : 'Record yourself saying a word or sentence, then stop to play it back.')
    + '</div>'
    + '</div>';

  el.innerHTML = html;

  const tag = $('speakingProgressTag');
  if(tag) tag.textContent = prog.overallPct + '%';
}

/* ---------------------------------------------------------------------
   FUNCTION: playWord — uses speechSynthesis API
   --------------------------------------------------------------------- */
function playWord(word){
  if(!('speechSynthesis' in window)){
    alert('Speech synthesis is not supported in this browser.');
    return;
  }
  try{
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-US';
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
    sfx('tab');
  }catch(e){}
}

/* ---------------------------------------------------------------------
   FUNCTION: startRecording — uses MediaRecorder API
   --------------------------------------------------------------------- */
function startRecording(){
  if(speakingRecording) return;

  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined'){
    alert('Recording is not supported in this browser. Try Chrome or Edge.');
    return;
  }

  navigator.mediaDevices.getUserMedia({ audio:true })
    .then(function(stream){
      speakingChunks = [];
      speakingRecorder = new MediaRecorder(stream);
      speakingRecorder.ondataavailable = function(e){
        if(e.data && e.data.size > 0) speakingChunks.push(e.data);
      };
      speakingRecorder.start();
      speakingRecording = true;
      drawSpeaking();
    })
    .catch(function(){
      alert('Could not access the microphone. Please allow microphone permission.');
    });
}

/* ---------------------------------------------------------------------
   FUNCTION: stopRecording — stops recording, plays back, awards XP
   --------------------------------------------------------------------- */
function stopRecording(){
  if(!speakingRecording || !speakingRecorder) return;

  const recorder = speakingRecorder;
  speakingRecording = false;

  recorder.onstop = function(){
    const blob = new Blob(speakingChunks, { type: recorder.mimeType || 'audio/webm' });

    if(speakingAudioURL) URL.revokeObjectURL(speakingAudioURL);
    speakingAudioURL = URL.createObjectURL(blob);
    const audio = new Audio(speakingAudioURL);
    audio.play().catch(function(){});

    if(!S.speaking) S.speaking = { wordsDone:[], recordings:[] };
    S.speaking.recordings.push({
      date: dayKey(),
      duration: Math.round(blob.size / 1000),
      when: new Date().toLocaleString()
    });

    addXP(10, 'selfdev', false, 'speaking');
    log('RECORDING', 'Recording completed. <b>+10 XP</b>.');
    sfx('badge');

    recorder.stream.getTracks().forEach(function(track){ track.stop(); });

    drawSpeaking();
  };

  recorder.stop();
  drawSpeaking();
}

/* ---------------------------------------------------------------------
   FUNCTION: markWordDone — toggles a word as practiced, +5 XP
   --------------------------------------------------------------------- */
function markWordDone(wordId){
  if(!S.speaking) S.speaking = { wordsDone:[], recordings:[] };

  const word = SPEAKING_DATA.words.find(function(w){ return w.id === wordId; });
  if(!word) return;

  const idx = S.speaking.wordsDone.indexOf(wordId);
  if(idx >= 0){
    S.speaking.wordsDone.splice(idx, 1);
    subXP(5, 'selfdev', 'speaking');
    sfx('uncheck');
  } else {
    S.speaking.wordsDone.push(wordId);
    addXP(5, 'selfdev', false, 'speaking');
    sfx('vocab');
    log('WORD PRACTICED', 'Practiced <b>' + esc(word.word) + '</b>. <b>+5 XP</b>.');
  }
  save();
  renderAll();
}

/* ---------------------------------------------------------------------
   FUNCTION: getSpeakingProgress — returns overall progress
   --------------------------------------------------------------------- */
function getSpeakingProgress(){
  const totalWords = SPEAKING_DATA.words.length;
  const wordsDone = (S.speaking && S.speaking.wordsDone) ? S.speaking.wordsDone.length : 0;
  const recordings = (S.speaking && S.speaking.recordings) ? S.speaking.recordings.length : 0;

  const maxScore = totalWords + 4;
  const score = wordsDone + recordings * 2;

  return {
    wordsDone: wordsDone,
    totalWords: totalWords,
    recordings: recordings,
    wordPct: totalWords ? Math.round(wordsDone / totalWords * 100) : 0,
    overallPct: maxScore ? Math.min(100, Math.round(score / maxScore * 100)) : 0
  };
}
