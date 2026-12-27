// Shared drawings for the site and the film. Every function returns SVG markup.
const C={y:'#FFDD80',yd:'#F3C75A',ink:'#17181C',red:'#2A6FB0',redd:'#1C4F82',redl:'#BFDDF3',w:'#FFFFFF',sk:'#F2BE98',skd:'#DE9F76',hair:'#ECE8E2',haird:'#CFC9C0',blue:'#1D5B8F',blued:'#13436C',cream:'#FAF1E8',grey:'#4A4C55',greyd:'#33353C',gr:'#2E7D4F'};
const g=(x,y,s,inner,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;

const Art={
 // desk telephone, 600x420 box, centred on 0,0; lift = how high the handset is (0 = resting)
 phone(lift=0,rot=0){return `
  <ellipse cx="10" cy="196" rx="290" ry="22" fill="#000" opacity=".16"/>
  <path d="M-150 -40 Q-160 -70 -120 -72 L120 -72 Q160 -70 150 -40 L236 150 Q250 192 206 192 L-206 192 Q-250 192 -236 150Z" fill="${C.red}"/>
  <path d="M60 -72 L120 -72 Q160 -70 150 -40 L236 150 Q250 192 206 192 L120 192 Q170 60 60 -72Z" fill="${C.redd}"/>
  <path d="M-128 -58 Q-138 -56 -140 -44 L-196 82" stroke="${C.redl}" stroke-width="9" stroke-linecap="round" fill="none"/>
  <circle cx="0" cy="66" r="98" fill="${C.w}"/><circle cx="0" cy="66" r="98" fill="none" stroke="${C.redd}" stroke-width="7"/>
  ${Array.from({length:10},(_,i)=>{const a=(-60+i*30)*Math.PI/180;return `<circle cx="${(Math.cos(a)*70).toFixed(1)}" cy="${(66+Math.sin(a)*70).toFixed(1)}" r="13.5" fill="${C.ink}"/>`}).join('')}
  <circle cx="0" cy="66" r="34" fill="${C.y}"/>
  <rect x="-120" y="-96" width="44" height="34" rx="9" fill="${C.redd}"/><rect x="76" y="-96" width="44" height="34" rx="9" fill="${C.redd}"/>
  ${g(0,-lift,1,Art.handset(),rot)}`},
 // handset lying flat, about 520 wide, centred slightly above 0
 handset(){return `
  <path d="M-262 -92 Q-262 -186 -150 -190 L150 -190 Q262 -186 262 -92 L262 -80 Q262 -62 242 -62 L150 -62 Q132 -62 132 -82 Q130 -118 100 -120 L-100 -120 Q-130 -118 -132 -82 Q-132 -62 -150 -62 L-242 -62 Q-262 -62 -262 -80Z" fill="${C.red}"/>
  <path d="M-262 -88 L-262 -80 Q-262 -62 -242 -62 L-150 -62 Q-132 -62 -132 -82 L-132 -92Z M262 -88 L262 -80 Q262 -62 242 -62 L150 -62 Q132 -62 132 -82 L132 -92Z" fill="${C.redd}"/>
  <path d="M-232 -122 Q-216 -166 -146 -168 L80 -168" stroke="${C.redl}" stroke-width="10" stroke-linecap="round" fill="none"/>`},
 // older woman, bust, 0,0 = chin; mood: 'calm' | 'worry' | 'happy'
 gran(mood='calm'){const m={calm:'M-22 -44 Q0 -32 22 -44',worry:'M-20 -36 Q0 -50 20 -36',happy:'M-32 -52 Q0 -16 32 -52Z'}[mood];
  const b=mood=='worry'?['M-62 -128 L-26 -142','M62 -128 L26 -142']:['M-62 -136 Q-44 -148 -26 -138','M62 -136 Q44 -148 26 -138'];return `
  <circle cx="0" cy="-222" r="46" fill="${C.haird}"/><circle cx="-8" cy="-228" r="38" fill="${C.hair}"/>
  <path d="M-190 260 Q-196 70 -84 34 L84 34 Q196 70 190 260Z" fill="${C.blue}"/>
  <path d="M60 34 L84 34 Q196 70 190 260 L110 260 Q132 110 60 34Z" fill="${C.blued}"/>
  <path d="M-46 26 L0 96 L46 26Z" fill="${C.w}"/><path d="M-30 -14 L-34 34 Q0 72 34 34 L30 -14Z" fill="${C.skd}"/>
  <path d="M-104 -96 Q-112 -204 0 -208 Q112 -204 104 -96 Q108 -50 84 -44 L-84 -44 Q-108 -50 -104 -96Z" fill="${C.haird}"/>
  <path d="M-82 -108 Q-84 -180 0 -182 Q84 -180 82 -108 Q82 6 0 10 Q-82 6 -82 -108Z" fill="${C.sk}"/>
  <path d="M34 -178 Q84 -168 82 -108 Q82 6 0 10 Q60 -20 58 -110 Q58 -150 34 -178Z" fill="${C.skd}" opacity=".45"/>
  <path d="M-92 -112 Q-90 -204 0 -204 Q90 -204 92 -112 Q66 -166 8 -168 Q-62 -166 -92 -112Z" fill="${C.hair}"/>
  <circle cx="-38" cy="-100" r="27" fill="#fff" opacity=".5"/><circle cx="38" cy="-100" r="27" fill="#fff" opacity=".5"/>
  <circle cx="-38" cy="-100" r="6.5" fill="${C.ink}"/><circle cx="38" cy="-100" r="6.5" fill="${C.ink}"/>
  <g fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"><circle cx="-38" cy="-100" r="27"/><circle cx="38" cy="-100" r="27"/><path d="M-11 -102 Q0 -108 11 -102"/><path d="${b[0]}" stroke="${C.haird}"/><path d="${b[1]}" stroke="${C.haird}"/>
  <path d="${m}" ${mood=='happy'?`fill="#fff"`:''} stroke="${mood=='happy'?C.redd:'#8d4a33'}"/></g>
  <path d="M-4 -86 Q-12 -66 2 -64" fill="none" stroke="${C.skd}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="-60" cy="-62" r="13" fill="${C.redl}" opacity=".3"/><circle cx="60" cy="-62" r="13" fill="${C.redl}" opacity=".3"/>`},
 // grandchild
 kid(mood='happy'){return `
  <path d="M-150 250 Q-156 80 -66 40 L66 40 Q156 80 150 250Z" fill="${C.gr}"/><path d="M50 40 L66 40 Q156 80 150 250 L90 250 Q110 110 50 40Z" fill="#1f5f3a"/>
  <path d="M-26 -12 L-28 44 Q0 66 28 44 L26 -12Z" fill="${C.skd}"/>
  <path d="M-76 -96 Q-78 -172 0 -174 Q78 -172 76 -96 Q76 8 0 10 Q-76 8 -76 -96Z" fill="${C.sk}"/>
  <path d="M-86 -84 Q-104 -200 6 -204 Q104 -198 84 -84 Q78 -142 30 -146 Q-20 -128 -60 -146 Q-78 -128 -86 -84Z" fill="#5a3420"/>
  <circle cx="-30" cy="-90" r="7" fill="${C.ink}"/><circle cx="30" cy="-90" r="7" fill="${C.ink}"/>
  <path d="${mood=='happy'?'M-28 -50 Q0 -18 28 -50Z':'M-20 -34 Q0 -50 20 -34'}" fill="${mood=='happy'?'#fff':'none'}" stroke="#8d4a33" stroke-width="5" stroke-linecap="round"/>`},
 // the caller: always the same dark figure; hat = none|bank|police|tech
 crook(hat='none'){const hats={none:'',
  bank:`<path d="M-26 44 L0 66 L26 44 L16 150 L0 172 L-16 150Z" fill="${C.blue}"/><rect x="58" y="96" width="78" height="46" rx="7" fill="#fff"/><path d="M68 112 H126 M68 126 H108" stroke="${C.blue}" stroke-width="7"/>`,
  police:`<path d="M-104 -150 Q-120 -222 0 -226 Q120 -222 104 -150Z" fill="${C.blue}"/><path d="M-104 -152 L104 -152 L98 -122 L-98 -122Z" fill="${C.blued}"/><path d="M-90 -122 Q0 -92 90 -122 L84 -108 Q0 -78 -84 -108Z" fill="${C.ink}"/><path d="M0 -206 l9 18 20 3 -14 14 3 20 -18 -9 -18 9 3 -20 -14 -14 20 -3z" fill="${C.w}"/>`,
  tech:`<path d="M-92 -140 Q-96 -222 0 -224 Q96 -222 92 -140Z" fill="${C.red}"/><path d="M-92 -142 L92 -142 L150 -122 Q152 -112 138 -112 L-92 -118Z" fill="${C.redd}"/>`}[hat];return `
  <path d="M-200 260 Q-204 80 -92 40 L92 40 Q204 80 200 260Z" fill="${C.greyd}"/><path d="M62 40 L92 40 Q204 80 200 260 L118 260 Q140 110 62 40Z" fill="${C.ink}"/>
  <path d="M-38 -20 L-46 42 L0 84 L46 42 L38 -20Z" fill="#6E707B"/><path d="M-52 34 L0 88 L52 34 L70 40 L0 120 L-70 40Z" fill="${C.grey}"/>
  <path d="M-84 -104 Q-88 -186 0 -188 Q88 -186 84 -104 Q82 12 0 16 Q-82 12 -84 -104Z" fill="#8B8D98"/>
  <path d="M30 -186 Q88 -176 84 -104 Q82 12 0 16 Q62 -16 60 -106 Q60 -152 30 -186Z" fill="#6E707B"/>
  <path d="M-92 -104 Q-104 -204 0 -206 Q104 -204 92 -104 Q80 -150 40 -152 L-40 -152 Q-80 -150 -92 -104Z" fill="${C.ink}"/>
  <path d="M-58 -122 L-18 -108 M58 -122 L18 -108" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="-36" cy="-90" rx="13" ry="8" fill="#fff"/><ellipse cx="36" cy="-90" rx="13" ry="8" fill="#fff"/><circle cx="-32" cy="-90" r="6" fill="${C.ink}"/><circle cx="40" cy="-90" r="6" fill="${C.ink}"/>
  <path d="M-34 -34 Q10 -12 42 -46" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
  <path d="M-92 -96 Q-108 -224 0 -226 Q108 -224 92 -96" fill="none" stroke="${C.ink}" stroke-width="11" ${hat=='police'||hat=='tech'?'opacity="0"':''}/>
  <rect x="-108" y="-118" width="28" height="56" rx="12" fill="${C.red}"/><rect x="80" y="-118" width="28" height="56" rx="12" fill="${C.redd}"/>
  <path d="M-94 -64 Q-92 -14 -40 -10" fill="none" stroke="${C.ink}" stroke-width="7"/><circle cx="-36" cy="-10" r="9" fill="${C.red}"/>${hats}`},
 hand(){return `<path d="M-90 190 L-90 40 Q-140 -10 -152 -50 Q-158 -80 -132 -84 Q-112 -86 -100 -62 L-80 -30 L-80 -170 Q-80 -196 -57 -196 Q-34 -196 -34 -170 L-34 -196 Q-34 -224 -10 -224 Q14 -224 14 -196 L14 -178 Q14 -204 38 -204 Q60 -204 60 -178 L60 -130 Q62 -154 84 -154 Q106 -154 106 -128 L106 40 Q104 100 74 130 L74 190Z" fill="${C.sk}"/><path d="M60 -130 Q62 -154 84 -154 Q106 -154 106 -128 L106 40 Q104 100 74 130 L74 190 L20 190 Q70 90 62 -10Z" fill="${C.skd}" opacity=".6"/><path d="M-34 -170 V-60 M14 -178 V-62 M60 -130 V-56" stroke="${C.skd}" stroke-width="6" stroke-linecap="round"/><rect x="-104" y="150" width="194" height="90" rx="12" fill="${C.blue}"/>`},
 env(){return `<rect x="-130" y="-84" width="260" height="168" rx="10" fill="#fff"/><g transform="translate(0 -84)"><rect x="-96" y="-58" width="192" height="90" rx="6" fill="#8CC7A1"/><circle cx="0" cy="-22" r="24" fill="${C.gr}"/><text x="0" y="-11" font-size="32" font-weight="800" text-anchor="middle" fill="#fff">₪</text></g><path d="M-130 -74 L0 26 L130 -74 L130 74 Q130 84 120 84 L-120 84 Q-130 84 -130 74Z" fill="#F4E6C4"/><path d="M-130 -74 L0 26 L130 -74" fill="none" stroke="#D9C08A" stroke-width="6"/>`},
 card(){return `<rect x="-130" y="-82" width="260" height="164" rx="18" fill="${C.red}"/><path d="M40 -82 H112 Q130 -82 130 -64 V64 Q130 82 112 82 H-20Z" fill="${C.redd}"/><rect x="-104" y="-42" width="52" height="40" rx="7" fill="${C.y}"/><path d="M-104 30 H20 M-104 54 H-40" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`},
 ring(){return `<circle cx="0" cy="24" r="58" fill="none" stroke="${C.yd}" stroke-width="20"/><circle cx="0" cy="24" r="58" fill="none" stroke="#FFE28A" stroke-width="6"/><path d="M-36 -62 L-20 -84 H20 L36 -62 L0 -22Z" fill="#BFE3F5"/><path d="M0 -22 L36 -62 H12Z" fill="#8CC6E4"/>`},
 cell(inner='',bg='#fff'){return `<rect x="-130" y="-240" width="260" height="480" rx="36" fill="${C.ink}"/><rect x="-114" y="-212" width="228" height="424" rx="14" fill="${bg}"/><rect x="-34" y="-230" width="68" height="8" rx="4" fill="#555"/>${inner}`},
 clock(a=0){return `<circle r="130" fill="#fff"/><circle r="130" fill="none" stroke="${C.ink}" stroke-width="16"/>${Array.from({length:12},(_,i)=>`<path d="M0 -106 V-90" transform="rotate(${i*30})" stroke="${C.ink}" stroke-width="8"/>`).join('')}<path d="M0 0 V-84" transform="rotate(${a})" stroke="${C.red}" stroke-width="11" stroke-linecap="round"/><path d="M0 0 V-54" transform="rotate(${a/12+60})" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/><circle r="11" fill="${C.ink}"/>`},
 lock(){return `<path d="M-52 -20 V-66 Q-52 -120 0 -120 Q52 -120 52 -66 V-20" fill="none" stroke="${C.grey}" stroke-width="24"/><rect x="-88" y="-26" width="176" height="140" rx="20" fill="${C.red}"/><path d="M40 -26 H68 Q88 -26 88 -6 V94 Q88 114 68 114 H10 Q60 60 40 -26Z" fill="${C.redd}"/><circle cy="32" r="18" fill="${C.ink}"/><rect x="-7" y="36" width="14" height="42" rx="6" fill="${C.ink}"/>`},
 id(){return `<rect x="-140" y="-90" width="280" height="180" rx="16" fill="#DCEBF5"/><rect x="-140" y="-90" width="280" height="38" rx="16" fill="${C.blue}"/><rect x="-140" y="-68" width="280" height="16" fill="${C.blue}"/><rect x="-118" y="-34" width="88" height="106" rx="8" fill="#fff"/><circle cx="-74" cy="4" r="20" fill="${C.skd}"/><path d="M-110 72 Q-106 32 -74 32 Q-42 32 -38 72Z" fill="${C.grey}"/><path d="M-8 -20 H110 M-8 12 H84 M-8 44 H110" stroke="${C.blued}" stroke-width="11" stroke-linecap="round"/>`},
 bolt(){return `<path d="M20 -120 L-70 20 H-8 L-26 120 L70 -30 H8Z" fill="${C.red}"/>`},
 door(open=1){const w=300*open;return `<rect x="-190" y="-330" width="380" height="640" fill="#8a5a2b"/><rect x="-160" y="-300" width="320" height="610" fill="${C.greyd}"/>`},
 house(){return `<path d="M-150 -10 L0 -140 L150 -10 V130 H-150Z" fill="#fff"/><path d="M-176 4 L0 -150 L176 4" fill="none" stroke="${C.red}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><rect x="-34" y="30" width="68" height="100" fill="${C.blue}"/>`}
};
if(typeof module!=='undefined')module.exports={Art,C,g};

// oddcat MEDIA credit: wordmark (set in Rubik, like the posts)
const LOGO='<span class="logo" dir="ltr" lang="en"><b>oddcat</b><i>MEDIA</i></span>';
