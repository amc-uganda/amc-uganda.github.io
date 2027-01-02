const APP_URL = "https://script.google.com/macros/s/AKfycbydAgVvrnFbss5jZhdrUHGtCCCBDj5ziU6oc6-Kl7CVr6LwwUxP9JT1acOIRUyrFpJYSw/exec";
let CUR = 0, TIMER = null, LANG = 'en';
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot-btn');
function goSlide(idx){
  CUR = (idx + slides.length) % slides.length;
  slides.forEach((s,i)=>s.classList.toggle('active', i===CUR));
  dots.forEach((d,i)=>{
    d.classList.remove('active');
    void d.offsetWidth; // restart progress bar animation!
    if (i===CUR) d.classList.add('active');
  });
  resetTimer();
}
function stepSlide(d){ goSlide(CUR + d); }
function resetTimer(){
  if (TIMER) clearInterval(TIMER);
  if (!slides.length) return;
  TIMER = setInterval(()=>goSlide(CUR+1), 6000);
}
const heroEl = document.getElementById('hero');
if (heroEl) {
  heroEl.addEventListener('mouseenter', ()=>{ if(TIMER) clearInterval(TIMER); });
  heroEl.addEventListener('mouseleave', resetTimer);
  // Mobile touch swipe
  let tx = 0;
  heroEl.addEventListener('touchstart', e=>{ tx = e.changedTouches[0].screenX; }, {passive:true});
  heroEl.addEventListener('touchend', e=>{ const dx = e.changedTouches[0].screenX - tx; if (Math.abs(dx)>45) stepSlide(dx<0?1:-1); }, {passive:true});
  resetTimer();
}

// Sticky header + reading progress bar + Back to top
const readBar = document.getElementById('readbar');
function updateReadBar(){
  if (!readBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  readBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
}
window.addEventListener('scroll', ()=>{
  const sc = window.scrollY;
  const hdrEl = document.getElementById('hdr'), topEl = document.getElementById('totop');
  if (hdrEl) hdrEl.classList.toggle('scrolled', sc > 48);
  if (topEl) topEl.classList.toggle('show', sc > 520);
  updateReadBar();
}, {passive:true});
window.addEventListener('resize', updateReadBar, {passive:true});
window.addEventListener('load', updateReadBar);
updateReadBar();

// Reveal + count-up
const obs = new IntersectionObserver(es=>{
  es.forEach(e=>{
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    obs.unobserve(e.target);
    e.target.querySelectorAll('.cnt').forEach(el=>{
      if (el.dataset.done) return; el.dataset.done='1';
      const to = parseInt(el.dataset.to,10), st = el.dataset.plain?2005:0, t0 = performance.now();
      (function tick(t){
        const p = Math.min(1,(t-t0)/1150), ez = 1-Math.pow(1-p,3);
        el.textContent = Math.round(st+(to-st)*ez);
        if (p<1) requestAnimationFrame(tick);
      })(t0);
    });
  });
}, {threshold:0.15});
document.querySelectorAll('.rev').forEach(el=>obs.observe(el));

// Full EN / KO / ACH dictionary
const I18N = {
  en: {
    u_live:'<i class="dot"></i> Term 1 Opens Feb 1, 2027 · Now Enrolling',
    u_apply:'Student Application', u_cal:'2027 Calendar', u_jobs:'Jobs & Careers', u_contact:'Contact', u_portal:'Staff / Parent Portal',
    n_wel:'Welcome', n_why:'Why AMC', n_sch:'Schools', n_hos:'LOW Hospital', n_cam:'Campus Life', n_jobs:'Jobs', n_con:'Community',
    sl1_k:'Kilak, Northern Uganda · Est. 2005', sl1_t:'Be A<br>Disciple', sl1_d:'Serving Amuru District through Christ-centered education, LOW Hospital, churches, and clean water wells.',
    sl2_k:'Bethel Secondary School · Est. 2017', sl2_t:'Be A<br>Leader', sl2_d:'S1–S6 full boarding equipping young men and women for academic excellence and lifelong character.',
    sl3_k:'KIM’S Nursery & Primary · Est. 2006', sl3_t:'Be A<br>Discoverer', sl3_d:'K1–P7 day and boarding nurturing 232 children in a joyful, faith-filled learning family.',
    sl4_k:'Labs, Media & LOW Hospital 2027', sl4_t:'Be A<br>Builder', sl4_d:'Hands-on science, ICT computers, media class, and compassionate healthcare coming February 2027.',
    cta_apply:'Apply Now', cta_portal:'Open Portal', cta_more:'Learn More', cta_jobs:'Jobs & Careers', cta_hosp:'Hospital Updates',
    m_eye:'Our Mission', m_t:'Providing Quality Christ-Centered Education In A Nurturing Community',
    m_d:'Give glory to God, make people happy. From nursery through secondary boarding to LOW Hospital and clean water — raising 100 local leaders to transform Northern Uganda.',
    c1:'Students Enrolled', c1d:'KIM’S 232 · Bethel ~150', c2:'Years of Service', c2d:'Serving Amuru since 2005', c3:'LOW Hospital', c3d:'Planned opening Feb 2027',
    e1_k:'Bethel Secondary · Est. 2017', e1_t:'A Unique Setting for Growth', e1_d:'Full S1–S6 boarding campus surrounded by greenery in Kilak, with science & ICT labs, media class, daily devotions, and scholarships for deserving youth.', e1_m1:'S1–S6 Boarding', e1_m2:'Science & ICT', e1_m3:'No Cash Policy', e_btn1:'Admissions Overview →',
    e2_k:'KIM’S Primary · Est. 2006', e2_t:'Developing Creativity & Strong Roots', e2_d:'232 day and boarding pupils from K1 nursery through P7 build solid foundations in literacy, numeracy, music, Bible values, and joyful discovery.', e2_m1:'K1–P7', e2_m2:'10% Full-Pay Discount', e2_m3:'Term 1 · Feb 1', e_btn2:'Apply for 2027 →',
    e3_k:'LOW Hospital · Opening Feb 2027', e3_t:'Compassionate Care Right Next Door', e3_d:'Building completed and preparing to open with transparent posted prices and an official receipt for every payment. Bethesda medical team visits in January 2027.', e3_m1:'Posted Price List', e3_m2:'Official Receipt', e3_m3:'W49X+WJW · Kilak', e_btn3:'Open AMC Portal →',
    f_name:'Sungkook Han', f_role:'Director & Founder of Africa Mission Crusade · Since 2005',
    f_q:'“We began by sharing the gospel with local people. Now we are training them to share it themselves — through schools, healthcare, clean water and churches across Amuru District.”',
    ft_bio:'Christ-centered education, healthcare, clean water, and churches in Kilak, Amuru District, Northern Uganda.',
    ft_h1:'Schools', ft_h2:'Admissions', ft_h3:'Visit & Contact', ft_cash:'At AMC schools: no cash · Official Bank or SchoolPay ONLY with receipt · LOW Hospital accepts cash, bank or mobile money with receipt',
    ma_t:'Official Applications', ma_p:'All applications go directly into the AMC Portal — no cash, no middlemen.', ma_1:'Student Admission (Term 1 · Feb 2027) →', ma_2:'Head Teacher →',
    mp_t:'AMC Staff & Parent Portal', mp_p:'Open the secure AMC app for attendance, fees, notices, and hospital records.', mp_1:'Open AMC Portal →', mp_2:'Parent & Student View →', m_close:'Close',
    w_eye:'Why AMC', w_t:'Eight Reasons Families Choose AMC',
    w_d:'The heart of a private Christian academy, with transparent cashless school operations and child-centred growth records.',
    w1_t:'Private Christian Academy', w1_d:'Faith, Excellence, Integrity, Discipline, Service, Leadership — with daily devotions, weekly chapel and Bible study. Every family is welcome.',
    w2_t:'On-Campus Electricity & Library', w2_d:'Reliable clean water, continuous light (with generator) and a fully stocked library support evening study and guided prep.',
    w3_t:'LOW Hospital (Feb 2027 Target)', w3_d:'The on-campus hospital building is completed with most equipment in place, planned to open February 2027 — posted prices and an official receipt for every payment.',
    w4_t:'NCDC-Aligned Workbooks (Planned)', w4_d:'AI-assisted, NCDC-aligned workbooks are being prepared — not yet confirmed for Term 1 2027. 100% original content, reviewed by our teachers.',
    w5_t:'Zero Cash at School · All-Inclusive · Bank or SchoolPay', w5_d:'For AMC schools: a single all-inclusive payment through the Official Bank or SchoolPay ONLY — no extra cash sales at school.', w5_s:'2027 fees: O-Level 750,000 · A-Level 800,000 UGX / term',
    w5_x:'Student health: the School provides only the four items legally required under MoES BRMS 2026. All other hospital, test and medicine costs are borne by the parent/guardian (AMC hospital 1 minute away; no dental service).',
    w6_t:'Monthly Student & Parent Growth Reports', w6_d:'A private monthly report: attendance, progress, character growth and the current SchoolPay balance.',
    w7_t:'No Holiday Coaching (MoES Compliant)', w7_d:'Guided Prep & AI Revision stay inside term time; holidays are for home review packs — following the Ministry of Education and Sports directive.',
    w8_t:'MoES MES/ADM/078 Transparent Fee Policy', w8_d:'MoES directive of 13 Oct 2026: every registered candidate sits UNEB exams; unpaid balances go through the Head Teacher’s official report and are cleared on full payment, with no extra fines.',
    b_eye:'2026 Brochure Highlights', b_t:'Three Schools & Hospital at a Glance',
    b_d:'Key facts from the 2026 brochures — Bethel Secondary, KIM’S Nursery & Primary and LOW Hospital.',
    b1_est:'Est. 2017', b1_k:'Bethel Secondary School', b1_sub:'Boarding · Senior 1 – Senior 6 (S1–S6)',
    b1_cur:'Uganda National Curriculum — O-Level (UCE) & A-Level (UACE)',
    b1_core:'<span>English</span><span>Maths</span><span>Chemistry</span><span>Physics</span><span>History</span><span>Geography</span><span>CRE</span>',
    b1_elec:'<span>Agriculture</span><span>ICT</span><span>Entrepreneurship</span><span>Fine Art</span><span>Media</span>',
    b1_life:'Clubs: Debate, Scripture Union, Wildlife, Music & Drama · Sports: Football, Athletics, Volleyball · Leadership: Prefect Body, Student Council, Peer Mentorship',
    b1_cam:'Science & ICT labs, media class, library, dormitories, clean water, continuous light (generator), 24/7 security, bus available on request (paid; not a regular or free service), church',
    b1_adm:'After PLE · register in January (S1 & S5 also February) · bring PLE or UCE results',
    b1_motto:'“Be The LOVE — Give Glory To God, Make All People Happy”',
    b2_est:'Est. 2006', b2_k:'KIM’S Nursery & Primary School', b2_sub:'Nursery – Primary 7 · Day or Boarding',
    b2_nur_h:'Nursery (K1–K3)', b2_nur:'Reading, writing, numbers, music and Bible stories',
    b2_pri_h:'Primary (P1–P7)',
    b2_pri:'<span>English</span><span>Maths</span><span>Science</span><span>Social Studies</span><span>Religious Education</span><span>Local Language</span><span>Basic ICT</span>',
    b2_sp_h:'Special Programmes', b2_sp:'Daily devotions & Bible study · Life skills & hygiene education · Music, dance & drama · Evening studies (boarding only)',
    b2_life:'Music & Drama, Art, Scripture Union · Football, Athletics · Class Prefect',
    b2_cam:'Spacious classrooms, library, dormitories, clean water, continuous light (generator), 24/7 security, football field, bus available on request (paid; not a regular or free service), church · LOW Hospital nearby (planned 2027)',
    b2_adm:'Register before Term 1 opens · bring the child’s last school report · scholarships for top students and families needing fee help',
    b2_motto:'“KIM’s LOVE — Give Glory To God, Make All People Happy”',
    b3_est:'Opening Feb 2027', b3_k:'LOW Hospital', b3_sub:'Planned Opening · February 2027',
    b3_status:'Building completed and most equipment in place. A medical team from Bethesda, a Korean-run hospital about 8 hours away, visits in late January 2027.',
    b3_cost:'Posted price list before treatment · Pay by cash, bank or mobile money and receive an official receipt.',
    b3_until:'Until we open, please go to your nearest working health centre or hospital.',
    b3_why:'Malaria and typhoid are common here, and care is far away.',
    b3_motto:'“Give Glory To God, Make All People Happy”',
    bc_cur_h:'Curriculum', bc_core_h:'Core Subjects', bc_elec_h:'Electives', bc_life_h:'Student Life', bc_camp_h:'Campus', bc_status_h:'Status', bc_cost_h:'Cost', bc_until_h:'Until We Open', bc_why_h:'Why Here', bc_adm_h:'Admission',
    b4_1_t:"LOW Nursery &amp; Primary School (LOW-NP)", b4_1_d:"Nursery and primary classes under one LOW school (LOW-NP) — built close to home because small children were walking several kilometres to school alone.",
    b4_2_t:"LOW Vocational Programme", b4_2_d:"Practical skills programme — running now: sewing and media. Being pursued: carpentry and car repair.",
    b4_3_t:'Church & Wells', b4_3_d:'Worship, church building and well digging go hand in hand with the schools and the hospital.',
    b5_k:'Our Journey', b5_1:'Dingidi Jesus Village — begun by the late Pastor Jongsung Kim and Sungkook Han',
    b5_2:'KIM’S Nursery & Primary School', b5_3:'Bethel Secondary School', b5_4:'LOW Hospital — planned opening February',
    b5_vision:'Our vision: to send out 100 African missionaries',
    j_eye:'Jobs at AMC', j_t:'Work With Us', j_d:'We are recruiting for Bethel Secondary, KIM’S Nursery & Primary and LOW Hospital.',
    j1_role:'Head Teacher', j1_d:'Overall leadership of the school: academics, staff, character and transparent daily operations.',
    j2_role:'Deputy Head Teacher', j2_d:'Supports the Head Teacher in academics, student welfare and daily school operations.',
    j3_role:'Teachers', j3_d:'Subject teachers for Bethel Secondary and KIM’S Nursery & Primary — Maths, sciences, languages and humanities.',
    j4_role:'Support Staff', j4_d:'Dormitory, kitchen, security, office and campus support roles.', j_apply:'Apply →',
    jd_t:'What to Prepare', jd_1:'NIRA National ID', jd_2:'LC1 recommendation letter', jd_3:'Police criminal record clearance certificate', jd_4:'Two referees',
    jd_5:'Teacher qualification / MoES registration (teaching roles)',
    j_note:'Online application portal opens directly in AMC School Manager.', j_stu:'Student Application →', j_port:'Open AMC Portal →',
    ma_3:'Deputy Head Teacher →', ma_4:'Teachers →', ma_5:'Support Staff →',
    u_apply_m:"Apply", u_cal_m:"Calendar", u_jobs_m:"Jobs", u_contact_m:"Contact", u_portal_m:"Portal", cal_eye:"2027 School Calendar", cal_t:"Term 1 Opens 1 February 2027", cal_d:"Verified public dates for the 2027 school year — apply online any time through the AMC Portal.", cal_1_b:"FEB 1", cal_1_t:"Term 1 Opens", cal_1_d:"Monday, 1 February 2027 · All schools", cal_2_b:"NOW", cal_2_t:"School Applications Open", cal_2_d:"Apply online via the AMC Portal or at the admissions desk", cal_3_b:"LATE JAN", cal_3_t:"New Family Orientation", cal_3_d:"Before Term 1 begins — late January 2027", cal_4_b:"ALL YEAR", cal_4_t:"Zero Holiday Coaching", cal_4_d:"MoES directive — holidays are for home review packs", cal_terms_h:"2027 MoES Term Dates", cal_t1:"Term 1 · Feb 1 – Apr 30", cal_t2:"Term 2 · May 24 – Aug 20", cal_t3:"Term 3 · Sep 13 – Dec 3", cal_note:"The full 2027 calendar (terms, public holidays, sports and visiting days) is inside the AMC Portal.", cal_btn:"Open Full School Calendar →", adm_eye:"Admissions 2027", adm_t:"Seven Simple Steps to Join AMC", adm_d:"One clear path from application to the first day of school — no cash, no middlemen.", adm_s1_t:"Apply Online", adm_s1_d:"Apply through the AMC Portal or at the admissions desk — you receive an application number.", adm_s2_t:"Baseline Check", adm_s2_d:"A friendly English &amp; Maths check places your child in the right class and track.", adm_s3_t:"4 Consents · DPPA Cap. 97", adm_s3_d:"Report card or birth certificate, parent ID, health &amp; emergency consent, and photo/ID consent.", adm_s4_t:"Official Bank or SchoolPay", adm_s4_d:"Receive your child’s payment code and pay via the Official Bank or SchoolPay ONLY. Fees are all-inclusive — keep the official receipt.", adm_s5_t:"Student ID Card", adm_s5_d:"ID photo taken → digital and printed student ID card issued.", adm_s6_t:"Dorm Check", adm_s6_d:"Boarding students: bed number, mattress and mosquito net checked with the matron/warden.", adm_s7_t:"Orientation", adm_s7_d:"New Family Orientation before term — attendance, dorm bed, feeding list and SchoolPay ID all matched.", adm_fee_h:"2027 Official Fee Schedule — Bethel Secondary · Boarding Only", adm_fee_d:"All-inclusive per term: O-Level 750,000 UGX · A-Level 800,000 UGX · Separate PTA fee 0 UGX. Pay in full before opening -8% (690,000 / 736,000 UGX) or 60 / 20 / 20% instalments. Official Bank or SchoolPay ONLY.", zc_t:"No Cash at School", zc_d:"Do not pay cash to anyone at AMC schools. Pay ALL school fees and school payments through the Official Bank or SchoolPay ONLY.", sg_t:"Safeguarding &amp; Child Protection", sg_d:"Every AMC school is a safe place for children: zero corporal punishment, reference and police checks for every hire, and full DPPA Cap. 97 protection.", ft_map:"Along Juba Road, Kilak · Google Maps ↗",
    "n_adm":"Admissions", "h_why_t":"Why LOW Hospital?", "sp_home":"Home", "sp_apply":"Apply for 2027 →", "sp_admissions":"Admissions Overview →", "sp_portal":"Open AMC Portal →", "sp_brochure_eye":"Brochure", "sp_brochure_t":"Brochure · Inside Page", "sp_brochure_d":"View the inside page below, or open the full-size image and PDF.", "sp_view_full":"View Full Size ↗", "sp_dl_pdf":"Download PDF", "sp_soon_cover":"Cover & 2027 updated edition coming soon.", "sp_soon_brochure":"Brochure coming soon.", "sp_soon_hosp":"2027 Hospital Brochure coming soon after final review.", "cta_join_t":"Ready to join AMC for 2027?", "cta_join_d":"Term 1 opens 1 February 2027. Apply online through the AMC Portal — no cash, no middlemen.", "jc_eye":"Join AMC · 2027", "jc_d":"Term 1 opens 1 February 2027 — apply online, no cash.", "jc_btn":"Apply via AMC Portal ↗", "jc_q":"Have a Question?", "ic_eye":"Our Private Schools & Hospital", "ic_t":"Three Schools & One Hospital, Each With Its Own Page", "ic_d":"Start here, then open a dedicated page for programmes, facilities, admissions and the school brochure.", "ic_b_sum":"A unique setting for growth — full S1–S6 boarding in Kilak with science and ICT labs and a media class.", "ic_b_f1":"S1–S6 Boarding", "ic_b_f2":"Science & ICT Labs", "ic_b_f3":"UCE & UACE", "ic_k_sum":"232 day and boarding pupils from nursery K1 through P7 build strong roots in literacy, numeracy and faith.", "ic_k_f1":"K1–P7 · Day or Boarding", "ic_k_f2":"232 Pupils", "ic_k_f3":"Daily Devotions", "ic_l_sum":"Nursery and primary classes under one LOW school, built close to home so young children no longer walk several kilometres alone.", "ic_l_f1":"Nursery – P7", "ic_l_f2":"Close to Home", "ic_l_f3":"Brochure coming soon", "ic_h_sum":"Compassionate care right next door — building completed, most equipment in place, opening planned for February 2027.", "ic_h_f1":"Posted Price List", "ic_h_f2":"Official Receipt", "ic_h_f3":"Bethesda Team · Jan 2027", "ic_view":"View Details", "zn_tag":"OFFICIAL PAYMENT NOTICE — AMC SCHOOLS", "vm_priv":"PRIVATE · CHRISTIAN SCHOOLS & HOSPITAL", "vm_eye":"Visit & Directions", "vm_t":"Find Us in Kilak, Amuru District", "vm_addr":"Along Juba Road (Nimule–Gulu Rd / A104), Kilak · Amuru District, Northern Uganda", "vm_plus":"Approx. 20–29 km north of Gulu · W49X+WJW · Kilak", "vm_note":"Private Christian schools & hospital — open the pin in Google Maps for turn-by-turn directions from Gulu or Nimule.", "vm_btn":"Open in Google Maps ↗", "s1_lead":"A unique setting for growth — a full S1–S6 boarding campus surrounded by greenery in Kilak, with science and ICT laboratories, a media class, daily devotions and scholarships for deserving youth.", "s1_why_eye":"Why Bethel?", "s1_why_1_t":"Learn by doing", "s1_why_1_d":"Science and ICT laboratories, and a media class with cameras and computers.", "s1_why_2_t":"Live and study on campus", "s1_why_2_d":"Dormitories, clean water, backup light and security day and night.", "s1_why_3_t":"Guided study &amp; support", "s1_why_3_d":"Guided prep, exam preparation, career guidance and counselling.", "s1_vis":"Our vision", "s1_vis_d":"To raise Christian leaders with strong character, deep faith and good results.", "s1_mis":"Our mission", "s1_mis_d":"To give good, affordable education that cares for mind, heart and spirit.", "s1_val":"Our values", "s1_val_d":"Faith, Excellence, Integrity, Discipline, Service, Leadership", "bc_spec_h":"Special Programmes", "s1_sp1":"Guided evening prep during term time", "s1_sp2":"Career guidance and exam preparation workshops", "s1_sp3":"Counselling from trained teachers", "s2_lead":"Developing creativity and strong roots — 232 day and boarding pupils from K1 nursery through P7 build solid foundations in literacy, numeracy, music, Bible values and joyful discovery.", "s2_why_eye":"Why KIM’S?", "s2_why_1_t":"One school from K1 to P7", "s2_why_1_d":"Your child can start in nursery and stay to the end of primary.", "s2_why_2_t":"Day or boarding", "s2_why_2_d":"You choose. Boarders have evening studies, clean water and security day and night.", "s2_why_3_t":"More than lessons", "s2_why_3_d":"Music, dance, drama and sports, with life skills and hygiene lessons.", "lnp_est":"Nursery – Primary", "lnp_lead":"A LOW school for the youngest learners — nursery and primary classes built close to home, because small children were walking several kilometres to school alone.", "lnp_about_eye":"About LOW-NP", "lnp_about_t":"Close to Home, Ready to Learn", "lnp_about_d":"LOW Nursery & Primary School (LOW-NP) brings nursery and primary classes together under one LOW school — built close to home because small children were walking several kilometres to school alone.", "lnp_about_d2":"LOW-NP is part of Africa Mission Crusade’s work in Amuru District, alongside Bethel Secondary, KIM’S Nursery & Primary and LOW Hospital.", "lnp_enrol_eye":"Enrollment", "lnp_enrol_t":"How to Enroll at LOW-NP", "lnp_s1_t":"Apply through the AMC Portal", "lnp_s1_d":"Apply online or at the admissions desk — you receive an application number.", "lnp_s2_t":"Visit before Term 1 opens", "lnp_s2_d":"Term 1 opens 1 February 2027. The admissions team confirms the right class for your child.", "lnp_s3_t":"Pay via Official Bank or SchoolPay ONLY", "lnp_s3_d":"Fees are all-inclusive. Do not give cash at school — pay only through the Official Bank or SchoolPay and keep the official receipt.", "lnp_note":"LOW-NP class lists, staffing and fee details are not published yet — the school brochure is coming soon.", "lnp_soon_t":"LOW-NP Brochure Coming Soon", "h_lead":"Compassionate care right next door — the LOW Hospital building is completed and most equipment is in place, with a planned opening in February 2027.", "h_team_eye":"Medical Team", "h_team_t":"Bethesda Medical Team · January 2027", "h_team_d":"A medical team from Bethesda, a Korean-run hospital about 8 hours away, visits in late January 2027.", "h_soon_t":"2027 Hospital Brochure Coming Soon",
    adm_fee_btn:'View Full 2027 Fee Schedule →',
    fee_eye:'2027 Fees',
    fee_h:'2027 School Fees · Bethel Secondary',
    fee_chip:'Boarding Only · All-Inclusive',
    fee_lead:'One all-inclusive term fee — separate PTA fee UGX 0. Pay only through the Official Bank or SchoolPay.',
    fee_cond_h:'Mandatory 2027 Check-In &amp; Re-Enrollment Conditions',
    fee_cond1_t:'No previous arrears cleared, no 2027 check-in',
    fee_cond1_d:'All outstanding balances from 2026 and earlier terms must be cleared in full before registration or dormitory check-in.',
    fee_cond2_t:'No 60% payment, no check-in',
    fee_cond2_d:'The Term 1 first instalment (60% — O-Level UGX 450,000 / A-Level UGX 480,000) must be paid and confirmed on the official bank / SchoolPay ledger before registration or dormitory check-in.',
    fee_cond_n1:'Verbal promises, payment screenshots or text messages alone are not accepted. Payment must be verified on the official bank / SchoolPay ledger (No Cash at School).',
    fee_cond_n2:'<strong>Exception:</strong> only official sponsored or scholarship students with written approval from the Director / Board.',
    fee_cond_n3:'Past arrears are verified only against official school ledgers, bank deposit records or official receipts. If there is a dispute, present supporting receipts before opening day.',
    fee_cond_n4:'These conditions apply to 2027 re-enrollment and dormitory check-in only — S4/S6 UNEB national exam sitting is not blocked.',
    fee_badge_board:'Boarding Only',
    fee_r_term:'Per Term',
    fee_r_year:'Per Year (3 Terms)',
    fee_r_full:'Pay in Full Before Opening <i class="fee-save">-8%</i>',
    fee_o_save:'save 60,000 UGX',
    fee_a_save:'save 64,000 UGX',
    fee_inst_h:'Interest-Free Instalments',
    fee_i1:'1st · Enrollment',
    fee_i2:'2nd',
    fee_i3:'3rd',
    fee_inc_h:'Included in Termly Fees',
    fee_inc_sub:'All-Inclusive · Separate PTA fee UGX 0',
    fee_inc_1:'Tuition',
    fee_inc_2:'Boarding',
    fee_inc_3:'Meals (3 per day)',
    fee_inc_4:'PTA (separate fee)',
        fee_inc_6:'Basic Sick Bay (MoES BRMS 2026 legal minimum)',
    fee_yes:'Included',
    fee_new_h:'New Students Only',
    fee_new_sub:'One-Time at Admission',
    fee_new_1:'Uniform — O-Level',
    fee_new_2:'Uniform — A-Level',
    fee_new_3:'Admission &amp; Student ID',
    fee_once:'once',
    fee_new_note:'School examinations are included in the fee. UNEB national examination fees (S4/S6) are separate.',
    fee_pay_h:'Payment Rules',
    fee_pay_1:'<b>NO CASH AT SCHOOL</b> — pay only to the official school bank account or through SchoolPay (Official Bank or SchoolPay ONLY).',
    fee_pay_2:'Interest-free instalments: 0% extra interest or fees when paid by each due date.',
    fee_pay_3:'UNEB exam sitting is never blocked for unpaid fees.',
    fee_health:'Student health: the School provides only the four items legally required under MoES BRMS 2026. All other hospital, test and medicine costs are borne by the parent/guardian (AMC hospital 1 minute away; no dental service).',
    fee_foot:'* UNEB exam fees (S4/S6) and other external medical costs may be charged separately when required. Term 1 opens 1 February 2027.',

  },
  ko: {
    u_live:'<i class="dot"></i> 2027년 2월 1일 1학기 개학 · 신입생·교사 모집 중',
    u_apply:'신입생 입학 지원', u_cal:'2027 학사일정', u_jobs:'채용 · 구인', u_contact:'연락처', u_portal:'교직원 · 학부모 포털',
    n_wel:'소개', n_why:'왜 AMC', n_sch:'학교 안내', n_hos:'LOW 병원', n_cam:'캠퍼스 생활', n_jobs:'채용', n_con:'공동체',
    sl1_k:'우간다 북부 아무루 킬락 · 2005년 설립', sl1_t:'하나님의<br>제자가 되다', sl1_d:'복음 안의 교육과 LOW 병원, 교회, 깨끗한 우물로 아무루 지역을 섬깁니다.',
    sl2_k:'Bethel 중등학교 · 2017년 설립', sl2_t:'지역을 세우는<br>리더가 되다', sl2_d:'S1~S6 전원 기숙 과정에서 탁월한 학업과 평생의 인성을 기릅니다.',
    sl3_k:'KIM’S 유치원 · 초등학교 · 2006년 설립', sl3_t:'배움을 즐기는<br>탐험가가 되다', sl3_d:'K1~P7 통학·기숙 232명의 아이들이 따뜻한 믿음의 가정에서 자랍니다.',
    sl4_k:'과학·미디어 실습 & LOW 병원 2027', sl4_t:'내일을 짓는<br>건축가가 되다', sl4_d:'실습 중심 교육과 2027년 2월 개원할 지역 병원이 함께 세워지고 있습니다.',
    cta_apply:'지금 지원하기', cta_portal:'AMC 포털 열기', cta_more:'자세히 보기', cta_jobs:'채용 정보 보기', cta_hosp:'병원 소식',
    m_eye:'우리의 사명', m_t:'따뜻한 공동체 안에서 수준 높은 기독교 교육을 전합니다',
    m_d:'하나님께 영광을, 모든 사람에게 기쁨을. 유치원부터 중등 기숙학교, LOW 병원과 우물까지 — 북우간다를 변화시킬 현지 리더 100명을 양성합니다.',
    c1:'재학생', c1d:'KIM’S 232명 · Bethel 약 150명', c2:'사역 연수', c2d:'2005년부터 아무루 섬김', c3:'LOW 병원 개원', c3d:'2027년 2월 개원 예정',
    e1_k:'Bethel 중등학교 · 2017년 설립', e1_t:'성장을 위한 특별한 배움터', e1_d:'킬락의 푸른 캠퍼스 안에서 과학·ICT 실습실, 미디어 수업, 매일 묵상과 장학 지원이 어우러진 S1~S6 전원 기숙학교입니다.', e1_m1:'S1~S6 기숙', e1_m2:'과학·ICT 실습', e1_m3:'현금 수납 금지', e_btn1:'입학 안내 보기 →',
    e2_k:'KIM’S 초등학교 · 2006년 설립', e2_t:'창의력과 탄탄한 기초를 키웁니다', e2_d:'K1부터 P7까지 232명의 아이들이 읽기·수리·음악·성경 말씀 속에서 기쁨으로 배우며 기초를 다집니다.', e2_m1:'K1~P7', e2_m2:'완납 10% 할인', e2_m3:'2월 1일 개학', e_btn2:'2027 입학 지원 →',
    e3_k:'LOW 병원 · 2027년 2월 개원', e3_t:'가까운 곳에서 나누는 따뜻한 의료', e3_d:'건물 완공 후 진료비 정가 공개와 영수증 원칙으로 개원을 준비합니다. 2027년 1월 베데스다 의료팀이 방문합니다.', e3_m1:'진료비 정가제', e3_m2:'공식 영수증', e3_m3:'W49X+WJW · 킬락', e_btn3:'AMC 포털 열기 →',
    f_name:'한성국 (Sungkook Han)', f_role:'Africa Mission Crusade 대표 · 설립자 (2005년부터)',
    f_q:'“현지 사람들에게 복음을 전하는 일로 시작했습니다. 이제는 학교와 병원, 깨끗한 물과 교회를 통해 그들이 스스로 복음을 전하도록 세워 가고 있습니다.”',
    ft_bio:'우간다 북부 아무루 킬락의 기독교 교육 · 의료 · 우물 · 교회 사역 공동체.',
    ft_h1:'학교 · 병원', ft_h2:'입학 · 채용', ft_h3:'오시는 길 · 연락', ft_cash:'AMC 학교: 현금 수납 금지 · 공식 은행 또는 SchoolPay 전용(영수증 필수) · LOW 병원: 현금·은행·모바일 머니 납부 가능(영수증 발급)',
    ma_t:'공식 지원 안내', ma_p:'모든 지원은 AMC 포털로 직접 접수됩니다. (현금·중개인 없음)', ma_1:'신입생 입학 지원 (2027 1학기) →', ma_2:'Head Teacher 지원 →',
    mp_t:'AMC 교직원 · 학부모 포털', mp_p:'출결, 학비, 공지사항, 병원 기록은 안전한 AMC 앱에서 확인하세요.', mp_1:'AMC 포털 열기 →', mp_2:'학부모 · 학생 조회 →', m_close:'닫기',
    w_eye:'WHY AMC', w_t:'가정이 AMC를 선택하는 8가지 이유',
    w_d:'기독교 사립학교의 정신 위에 투명한 학교 무현금 운영과 아이 중심 성장 기록을 더합니다.',
    w1_t:'기독교 사립학교 (Private Christian Academy)', w1_d:'신앙·탁월·정직·절제·섬김·리더십 — 매일 묵상과 매주 채플, 성경 공부가 함께합니다. 모든 가정을 환영합니다.',
    w2_t:'교내 전기 · 도서관 완비', w2_d:'깨끗한 물과 끊기지 않는 전기(발전기), 장서가 넉넉한 도서관이 저녁 학습과 Guided Prep을 받칩니다.',
    w3_t:'LOW 병원 (2027년 2월 개원 목표)', w3_d:'교내 병원 건물은 완공되어 대부분의 장비가 들어와 있으며, 2027년 2월 개원을 목표로 합니다. 진료비 정가 공개·영수증 원칙.',
    w4_t:'NCDC 연계 워크북 (준비 중)', w4_d:'NCDC 연계 AI 보조 워크북을 준비 중입니다 — 2027년 1학기 제공은 아직 확정되지 않았습니다. 현지 교사 검수를 거친 100% 오리지널 학습 자료입니다.',
    w5_t:'학교 현금 수납 금지 · 올인클루시브 · 은행 또는 SchoolPay', w5_d:'AMC 학교 기준: 공식 은행 또는 SchoolPay 전용 올인클루시브 단일 결제 — 교내 현장 판매·추가 현금 수납 없음.', w5_s:'2027 학비: O-Level 750,000 · A-Level 800,000 UGX / 학기',
    w5_x:'학생 보건: 학교는 MoES BRMS 2026에서 법적으로 요구하는 4개 항목만 제공합니다. 그 외 병원·검사·약 비용은 전액 보호자 부담입니다(AMC 병원 도보 1분 거리, 치과 없음).',
    w6_t:'월 1회 학생·학부모 성장 리포트', w6_d:'출석률, 학습 성취, 인성·생활, 현재 SchoolPay 잔액을 비공개 월간 리포트로 전합니다.',
    w7_t:'방학 코칭 없음 (MoES 준수)', w7_d:'Guided Prep과 AI 복습은 정규 학기 안에서만 진행하고, 방학에는 가정 복습북만 나눠 드립니다 — 교육부 지침 준수.',
    w8_t:'MoES MES/ADM/078 투명 학비 정책', w8_d:'2026년 10월 13일 교육부 지침: 등록된 모든 수험생은 UNEB 시험에 응시합니다. 미납은 Head Teacher가 공식 통보하며, 완납 후 추가 벌금 없이 해제됩니다.',
    b_eye:'2026 브로셔 요약', b_t:'브로셔 3종 핵심 정보 한눈에 보기',
    b_d:'Bethel 중등학교, KIM’S 유치원·초등학교, LOW 병원 — 2026 브로셔의 핵심 내용을 한곳에 정리했습니다.',
    b1_est:'2017년 설립', b1_k:'Bethel Secondary School', b1_sub:'기숙 · Senior 1 – Senior 6 (S1~S6)',
    b1_cur:'우간다 국가 교육과정 — O-Level (UCE) · A-Level (UACE)',
    b1_core:'<span>영어</span><span>수학(Maths)</span><span>화학</span><span>물리</span><span>역사</span><span>지리</span><span>CRE(기독교 종교교육)</span>',
    b1_elec:'<span>농업</span><span>ICT</span><span>창업</span><span>미술</span><span>미디어</span>',
    b1_life:'동아리: 토론, 성경연구회(Scripture Union), 야생동물, 음악·연극 · 운동: 축구, 육상, 배구 · 리더십: 전교회(Prefect Body), 학생회, 또래 멘토링',
    b1_cam:'과학·ICT 실험실, 미디어실, 도서관, 기숙사, 깨끗한 물, 끊기지 않는 전기(발전기), 24시간 경비, 필요 시 유료 이용 가능한 버스(정기·무료 운행 아님), 교회',
    b1_adm:'PLE(초등졸업시험) 합격 후 지원 · 1월 등록(중1·고1은 2월 추가 등록) · PLE 또는 UCE 성적표 지참',
    b1_motto:'“Be The LOVE — 하나님께 영광을, 모든 사람에게 기쁨을”',
    b2_est:'2006년 설립', b2_k:'KIM’S Nursery & Primary School', b2_sub:'유치원 – Primary 7 · 통학 또는 기숙',
    b2_nur_h:'유치원 (K1~K3)', b2_nur:'읽기, 쓰기, 숫자, 음악, 성경 이야기',
    b2_pri_h:'초등 (P1~P7)',
    b2_pri:'<span>영어</span><span>수학(Maths)</span><span>과학</span><span>사회</span><span>종교교육</span><span>지역어</span><span>기초 ICT</span>',
    b2_sp_h:'특별 프로그램', b2_sp:'매일 묵상·성경 공부 · 생활 기술·위생 교육 · 음악·춤·연극 · 저녁 학습(기숙생)',
    b2_life:'음악·연극, 미술, 성경연구회 · 축구, 육상 · 학급 반장(Class Prefect)',
    b2_cam:'넓은 교실, 도서관, 기숙사, 깨끗한 물, 끊기지 않는 전기(발전기), 24시간 경비, 운동장, 필요 시 유료 이용 가능한 버스(정기·무료 운행 아님), 교회 · LOW 병원 인근(2027 예정)',
    b2_adm:'1학기 개학 전 등록 · 최근 학교 성적표 지참 · 성적 우수·학비 지원이 필요한 가정을 위한 장학 혜택',
    b2_motto:'“KIM’s LOVE — 하나님께 영광을, 모든 사람에게 기쁨을”',
    b3_est:'2027년 2월 개원', b3_k:'LOW Hospital', b3_sub:'개원 목표 · 2027년 2월',
    b3_status:'건물 공사 완료, 주요 장비 대부분 입고. 약 8시간 거리의 한국인 운영 병원 베데스다 의료팀이 2027년 1월 말 방문합니다.',
    b3_cost:'진료 전 게시된 정가표 확인 · 현금·은행·모바일 머니로 납부 후 공식 영수증 발급',
    b3_until:'개원 전까지는 가까운 보건소나 병원을 이용해 주세요.',
    b3_why:'이 지역에는 말라리아와 장티푸스가 잦은데 의료 시설은 멀리 있습니다.',
    b3_motto:'“하나님께 영광을, 모든 사람에게 기쁨을”',
    bc_cur_h:'교육과정', bc_core_h:'핵심 과목', bc_elec_h:'선택 과목', bc_life_h:'학생 생활', bc_camp_h:'교내 시설', bc_status_h:'현황', bc_cost_h:'진료비', bc_until_h:'개원 전 안내', bc_why_h:'세운 이유', bc_adm_h:'입학 안내',
    b4_1_t:"LOW 유치원·초등학교 (LOW-NP)", b4_1_d:"하나로 통합된 LOW 학교(LOW-NP)의 유치원·초등 과정 — 작은 아이들이 홀로 몇 킬로미터를 걸어 통학하던 길을 줄이기 위해 집 가까이에 세웠습니다.",
    b4_2_t:"LOW 직업교육 프로그램", b4_2_d:"실용 기술 프로그램 — 현재 운영: 재봉·미디어. 추진 중: 목공·자동차 수리.",
    b4_3_t:'교회와 우물', b4_3_d:'예배, 교회 건축, 우물 파기는 학교·병원 사역과 함께 이어집니다.',
    b5_k:'걸어온 길', b5_1:'Dingidi Jesus Village — 고(故) Jongsung Kim 목사와 한성국 대표가 시작',
    b5_2:'KIM’S 유치원·초등학교', b5_3:'Bethel 중등학교', b5_4:'LOW 병원 — 2월 개원 목표',
    b5_vision:'비전: 아프리카 선교사 100명을 세웁니다',
    j_eye:'AMC 채용', j_t:'함께 일할 분을 모십니다', j_d:'Bethel 중등학교, KIM’S 유치원·초등학교, LOW 병원에서 일할 교직원을 모집합니다.',
    j1_role:'Head Teacher (교장)', j1_d:'학교 전반의 학업·교직원·인성·투명한 일상 운영을 총괄합니다.',
    j2_role:'Deputy Head Teacher (부교장)', j2_d:'Head Teacher를 도와 학업, 학생 복지, 일상 운영을 맡습니다.',
    j3_role:'Teachers (교사)', j3_d:'Bethel 중등·KIM’S 초등의 과목 교사 — 수학(Maths), 과학, 언어, 인문 교과.',
    j4_role:'Support Staff (지원 스태프)', j4_d:'기숙사, 급식, 경비, 사무, 캠퍼스 지원 업무.', j_apply:'지원하기 →',
    jd_t:'필수 제출 서류', jd_1:'NIRA 신분증 (우간다 국가 신분 ID)', jd_2:'LC1 추천서', jd_3:'경찰 범죄경력증명서', jd_4:'추천인 2명',
    jd_5:'교사 자격증 / MoES 등록증 (교사 지원 시)',
    j_note:'온라인 지원 포털이 AMC School Manager에서 바로 열립니다.', j_stu:'신입생 입학 지원 →', j_port:'AMC 포털 열기 →',
    ma_3:'Deputy Head Teacher 지원 →', ma_4:'교사(Teachers) 지원 →', ma_5:'지원 스태프(Support Staff) 지원 →',
    u_apply_m:"지원", u_cal_m:"일정", u_jobs_m:"채용", u_contact_m:"연락", u_portal_m:"포털", cal_eye:"2027 학사일정", cal_t:"2027년 2월 1일, 1학기 개학", cal_d:"확인된 2027학년도 공개 일정입니다. 지원은 AMC 포털에서 언제든 온라인으로 할 수 있습니다.", cal_1_b:"2월 1일", cal_1_t:"1학기 개학", cal_1_d:"2027년 2월 1일 월요일 · 전체 학교", cal_2_b:"지금", cal_2_t:"신입생 지원 접수 중", cal_2_d:"AMC 포털 또는 입학 데스크에서 온라인 지원", cal_3_b:"1월 말", cal_3_t:"신규 가정 오리엔테이션", cal_3_d:"1학기 개학 전 — 2027년 1월 말", cal_4_b:"연중", cal_4_t:"방학 코칭 없음", cal_4_d:"교육부 지침 — 방학에는 가정 복습북만", cal_terms_h:"2027 교육부 학사 일정", cal_t1:"1학기 · 2월 1일 – 4월 30일", cal_t2:"2학기 · 5월 24일 – 8월 20일", cal_t3:"3학기 · 9월 13일 – 12월 3일", cal_note:"2027년 전체 일정(학기·공휴일·체육대회·방문일)은 AMC 포털에서 볼 수 있습니다.", cal_btn:"전체 학사일정 열기 →", adm_eye:"2027 입학 안내", adm_t:"AMC 입학 7단계", adm_d:"지원부터 개학 첫날까지 한 길로 — 현금도, 중개인도 없습니다.", adm_s1_t:"온라인 지원", adm_s1_d:"AMC 포털 또는 입학 데스크에서 지원하고 접수번호를 받습니다.", adm_s2_t:"기초 수준 확인", adm_s2_d:"영어·수학 기초 확인으로 아이에게 맞는 반과 과정을 정합니다.", adm_s3_t:"필수 동의 4종 · DPPA Cap. 97", adm_s3_d:"성적표 또는 출생증명서, 보호자 신분증, 건강·응급의료 동의, 사진·ID 동의.", adm_s4_t:"공식 은행 또는 SchoolPay", adm_s4_d:"아이의 납부 코드를 받아 공식 은행 또는 SchoolPay 전용으로 납부합니다. 학비는 올인클루시브이며 공식 영수증을 보관하세요.", adm_s5_t:"학생증 발급", adm_s5_d:"증명사진 촬영 후 디지털·실물 학생증을 발급합니다.", adm_s6_t:"기숙사 점검", adm_s6_d:"기숙생: 사감과 함께 침대 번호·매트리스·모기장을 확인합니다.", adm_s7_t:"오리엔테이션", adm_s7_d:"개학 전 신규 가정 오리엔테이션 — 출석부·침대·배식 명부·SchoolPay ID를 한 번에 맞춥니다.", adm_fee_h:"2027 공식 학비표 — 베델 중등학교 · 전원 기숙", adm_fee_d:"올인클루시브 학기 학비: O-Level 750,000 UGX · A-Level 800,000 UGX · 별도 PTA 회비 0원. 개학 전 일시납 시 -8%(690,000 / 736,000 UGX) 또는 60 / 20 / 20% 분납. 공식 은행 또는 SchoolPay 전용.", zc_t:"학교 현금 수납 금지", zc_d:"AMC 학교에서 누구에게도 현금을 내지 마세요. 모든 학비·학교 납부금은 공식 은행 또는 SchoolPay 전용으로만 결제하세요.", sg_t:"아동 보호 · 세이프가딩", sg_d:"모든 AMC 학교는 아이에게 안전한 곳입니다. 체벌 없음, 모든 채용 시 추천인·경찰 기록 확인, DPPA Cap. 97 보호를 철저히 지킵니다.", ft_map:"주바 로드변, 킬락 · 구글 지도 ↗",
    "n_adm":"입학 안내", "h_why_t":"LOW 병원을 세운 이유", "sp_home":"홈", "sp_apply":"2027 입학 지원 →", "sp_admissions":"입학 안내 보기 →", "sp_portal":"AMC 포털 열기 →", "sp_brochure_eye":"브로슈어", "sp_brochure_t":"브로슈어 · 안쪽 면", "sp_brochure_d":"아래에서 안쪽 면을 보고, 원본 크기 이미지와 PDF로 열어볼 수 있습니다.", "sp_view_full":"원본 크기로 보기 ↗", "sp_dl_pdf":"PDF 다운로드", "sp_soon_cover":"겉면과 2027년 개정판은 곧 공개됩니다.", "sp_soon_brochure":"브로슈어는 곧 공개됩니다.", "sp_soon_hosp":"2027 병원 브로슈어는 최종 검토 후 곧 공개됩니다.", "cta_join_t":"2027학년도 AMC와 함께할 준비가 되셨나요?", "cta_join_d":"2027년 2월 1일 1학기 개학입니다. AMC 포털에서 온라인으로 지원하세요 — 현금도, 중개인도 없습니다.", "jc_eye":"AMC 입학 · 2027", "jc_d":"2027년 2월 1일 1학기 개학 — 온라인으로 지원하세요. 현금은 받지 않습니다.", "jc_btn":"AMC 포털로 지원하기 ↗", "jc_q":"궁금한 점이 있으신가요?", "ic_eye":"사립 학교 · 병원", "ic_t":"학교 세 곳과 병원 한 곳, 각각의 안내 페이지", "ic_d":"먼저 여기서 둘러보고, 각 학교·병원 전용 페이지에서 교육과정·시설·입학·브로슈어를 확인하세요.", "ic_b_sum":"성장을 위한 특별한 배움터 — 킬락의 푸른 캠퍼스에서 S1~S6 전원 기숙, 과학·ICT 실습실과 미디어 수업을 제공합니다.", "ic_b_f1":"S1~S6 기숙", "ic_b_f2":"과학·ICT 실습실", "ic_b_f3":"UCE · UACE", "ic_k_sum":"유치원 K1부터 P7까지 232명의 통학·기숙 아이들이 읽기·수리·신앙의 기초를 다집니다.", "ic_k_f1":"K1~P7 · 통학/기숙", "ic_k_f2":"재학생 232명", "ic_k_f3":"매일 묵상", "ic_l_sum":"LOW 학교 하나로 묶인 유치원·초등 과정 — 작은 아이들이 홀로 몇 킬로미터를 걷지 않도록 집 가까이에 세웠습니다.", "ic_l_f1":"유치원 – P7", "ic_l_f2":"집 가까이", "ic_l_f3":"브로슈어 곧 공개", "ic_h_sum":"가까운 곳에서 나누는 따뜻한 의료 — 건물 완공, 주요 장비 입고, 2027년 2월 개원 예정입니다.", "ic_h_f1":"진료비 정가제", "ic_h_f2":"공식 영수증", "ic_h_f3":"베데스다 의료팀 · 2027년 1월", "ic_view":"자세히 보기", "zn_tag":"공식 납부 안내 — AMC SCHOOLS", "vm_priv":"사립 · 기독교 학교·병원", "vm_eye":"오시는 길", "vm_t":"킬락, 아무루 지역에서 만나요", "vm_addr":"주바 로드(니무레–굴루 도로 / A104)변, 킬락 · 우간다 북부 아무루 지역", "vm_plus":"구루(Gulu)에서 북쪽으로 약 20~29km · W49X+WJW · 킬락(Kilak)", "vm_note":"사립 기독교 학교·병원 — 구글 지도에서 핀을 열면 굴루·니무레 방면 길 안내를 볼 수 있습니다.", "vm_btn":"구글 지도에서 열기 ↗", "s1_lead":"성장을 위한 특별한 배움터 — 킬락의 푸른 캠퍼스 안에서 과학·ICT 실습실, 미디어 수업, 매일 묵상과 장학 지원이 어우러진 S1~S6 전원 기숙학교입니다.", "s1_why_eye":"왜 Bethel인가", "s1_why_1_t":"직접 해보며 배우기", "s1_why_1_d":"과학·ICT 실습실과 카메라·컴퓨터를 갖춘 미디어 수업.", "s1_why_2_t":"캠퍼스에서 함께 살고 배우기", "s1_why_2_d":"기숙사, 깨끗한 물, 비상 전등, 주야간 경비가 갖춰져 있습니다.", "s1_why_3_t":"배움을 돕는 지도", "s1_why_3_d":"Guided Prep, 시험 대비, 진로 지도와 상담.", "s1_vis":"우리의 비전", "s1_vis_d":"강한 인성과 깊은 신앙, 좋은 성적으로 크리스천 리더를 길러 냅니다.", "s1_mis":"우리의 사명", "s1_mis_d":"지성·마음·영혼을 돌보는 좋고 알맞은 교육을 베풉니다.", "s1_val":"우리의 가치", "s1_val_d":"신앙, 탁월, 정직, 절제, 섬김, 리더십", "bc_spec_h":"특별 프로그램", "s1_sp1":"정규 학기 중 저녁 Guided Prep", "s1_sp2":"진로 지도·시험 대비 워크숍", "s1_sp3":"훈련된 교사의 상담", "s2_lead":"창의력과 탄탄한 기초를 키웁니다 — K1부터 P7까지 232명의 통학·기숙 아이들이 읽기·수리·음악·성경 말씀 속에서 기쁨으로 배우며 기초를 다집니다.", "s2_why_eye":"왜 KIM’S인가", "s2_why_1_t":"K1부터 P7까지 한 학교", "s2_why_1_d":"유치원에 입학해 초등 졸업까지 한 학교에서 자랍니다.", "s2_why_2_t":"통학 또는 기숙", "s2_why_2_d":"선택할 수 있습니다. 기숙생은 저녁 학습, 깨끗한 물, 주야간 경비를 누립니다.", "s2_why_3_t":"수업 이상의 배움", "s2_why_3_d":"음악·춤·연극·운동과 함께 생활 기술·위생 교육을 배웁니다.", "lnp_est":"유치원 · 초등", "lnp_lead":"어린 학습자를 위한 LOW 학교 — 작은 아이들이 홀로 몇 킬로미터를 걸어 통학하던 길을 줄이기 위해 집 가까이에 세운 유치원·초등 과정입니다.", "lnp_about_eye":"LOW-NP 소개", "lnp_about_t":"집 가까이에서 시작하는 배움", "lnp_about_d":"LOW 유치원·초등학교(LOW-NP)는 유치원과 초등 과정을 LOW 학교 하나로 묶었습니다 — 작은 아이들이 홀로 몇 킬로미터를 걸어 통학하던 길을 줄이기 위해 집 가까이에 세웠습니다.", "lnp_about_d2":"LOW-NP는 베델 중등학교, KIM’S 유치원·초등학교, LOW 병원과 함께 아무루 지역에서 펼치는 아프리카 미션 크루세이드의 사역입니다.", "lnp_enrol_eye":"입학 안내", "lnp_enrol_t":"LOW-NP 입학 방법", "lnp_s1_t":"AMC 포털에서 지원", "lnp_s1_d":"온라인 또는 입학 데스크에서 지원하고 접수번호를 받습니다.", "lnp_s2_t":"1학기 개학 전 방문", "lnp_s2_d":"2027년 2월 1일 1학기 개학입니다. 입학팀이 아이에게 맞는 반을 확인합니다.", "lnp_s3_t":"공식 은행 또는 SchoolPay 전용 납부", "lnp_s3_d":"학비는 올인클루시브입니다. 학교에서 현금을 내지 말고 공식 은행 또는 SchoolPay로만 결제한 뒤 공식 영수증을 보관하세요.", "lnp_note":"LOW-NP의 학급·교직원·학비 세부 정보는 아직 공개되지 않았습니다 — 학교 브로슈어는 곧 공개됩니다.", "lnp_soon_t":"LOW-NP 브로슈어 곧 공개", "h_lead":"가까운 곳에서 나누는 따뜻한 의료 — LOW 병원 건물은 완공되어 대부분의 장비가 들어와 있으며, 2027년 2월 개원을 목표로 합니다.", "h_team_eye":"의료팀", "h_team_t":"베데스다 의료팀 · 2027년 1월", "h_team_d":"약 8시간 거리의 한국인 운영 병원 베데스다 의료팀이 2027년 1월 말 방문합니다.", "h_soon_t":"2027 병원 브로슈어 곧 공개",
    adm_fee_btn:'2027 학비표 전체 보기 →',
    fee_eye:'2027 학비',
    fee_h:'2027 학비 · 베델 중등학교',
    fee_chip:'전원 기숙 · 올인클루시브',
    fee_lead:'하나의 올인클루시브 학기 학비 — 별도 PTA 회비 0원. 공식 은행 또는 SchoolPay로만 납부하세요.',
    fee_cond_h:'2027 입소·재등록 필수 조건',
    fee_cond1_t:'이전 미납 완납 없이는 2027 입소 불가',
    fee_cond1_d:'2026년 및 이전 학기의 미납금을 100% 완납해야 등록 및 기숙사 입소가 가능합니다.',
    fee_cond2_t:'60% 1차 납부 없이는 입소 불가',
    fee_cond2_d:'1학기 1차 분납금(60% — O-Level 450,000 / A-Level 480,000 UGX)이 공식 은행·SchoolPay 원장에서 확인되어야 등록 및 기숙사 입소가 가능합니다.',
    fee_cond_n1:'구두 약속·송금 캡처·문자 메시지만으로는 인정되지 않습니다. 공식 은행·SchoolPay 원장에서 확인되어야 합니다(교내 현금 수납 금지).',
    fee_cond_n2:'<strong>예외:</strong> 디렉터·이사회의 서면 승인을 받은 공식 후원·장학생만 해당합니다.',
    fee_cond_n3:'이전 미납은 공식 장부·은행 입금 기록·공식 영수증으로만 확인합니다. 이견이 있으면 개학 전에 영수증을 지참해 주세요.',
    fee_cond_n4:'이 조건은 2027 재등록·기숙사 입소에만 적용되며 S4·S6 UNEB 국가시험 응시는 차단되지 않습니다.',
    fee_badge_board:'전원 기숙',
    fee_r_term:'학기',
    fee_r_year:'연간 (3학기)',
    fee_r_full:'개학 전 일시납 <i class="fee-save">-8%</i>',
    fee_o_save:'60,000 UGX 절약',
    fee_a_save:'64,000 UGX 절약',
    fee_inst_h:'무이자 3회 분납',
    fee_i1:'1차 · 등록 시',
    fee_i2:'2차',
    fee_i3:'3차',
    fee_inc_h:'학기 학비 포함 항목',
    fee_inc_sub:'올인클루시브 · 별도 PTA 회비 0원',
    fee_inc_1:'수업료',
    fee_inc_2:'기숙',
    fee_inc_3:'식사 (1일 3식)',
    fee_inc_4:'PTA (별도 회비)',
        fee_inc_6:'기본 보건실 (MoES BRMS 2026 법정 최소 항목)',
    fee_yes:'포함',
    fee_new_h:'신입생 1회성',
    fee_new_sub:'입학 시 1회',
    fee_new_1:'교복 — O-Level',
    fee_new_2:'교복 — A-Level',
    fee_new_3:'입학·학생증',
    fee_once:'1회',
    fee_new_note:'교내 시험비는 학비에 포함됩니다. UNEB 국가시험 응시료(S4·S6)는 별도입니다.',
    fee_pay_h:'납부 원칙',
    fee_pay_1:'<b>교내 현금 수납 금지</b> — 공식 학교 은행 계좌 또는 SchoolPay로만 납부하세요(공식 은행 또는 SchoolPay 전용).',
    fee_pay_2:'무이자 분납: 각 납부 기한 내 납부 시 추가 이자·수수료 0%.',
    fee_pay_3:'학비 미납을 이유로 UNEB 시험 응시를 막지 않습니다.',
    fee_health:'학생 보건: 학교는 MoES BRMS 2026에서 법적으로 요구하는 4개 항목만 제공합니다. 그 외 병원·검사·약 비용은 전액 보호자 부담입니다(AMC 병원 도보 1분 거리, 치과 없음).',
    fee_foot:'* UNEB 응시료(S4·S6)와 외부 의료비는 필요 시 별도입니다. 2027년 2월 1일 1학기 개학.',

  },
  ach: {
    u_live:'<i class="dot"></i> Term 1 Cako Feb 1, 2027 · Cone Kwan Tye',
    u_apply:'Cone Kwan', u_cal:'Kaleda 2027', u_jobs:'Tic', u_contact:'Kube', u_portal:'Portal pa Tic / Lanyodo',
    n_wel:'Kop', n_why:'Pingo AMC', n_sch:'Cukule', n_hos:'Ot Yat LOW', n_cam:'Kwo i Cukul', n_jobs:'Tic', n_con:'Gang Wa',
    sl1_k:'Kilak, Amuru · Ocako 2005', sl1_t:'Bed<br>Lakwena', sl1_d:'Tic i Amuru ki kwan, Ot Yat LOW, kanica ki pii maleng.',
    sl2_k:'Bethel Secondary · Ocako 2017', sl2_t:'Bed<br>Latela', sl2_d:'S1–S6 boarding me yubu lutino pi kwan ma ber ki kwo maleng.',
    sl3_k:'KIM’S Primary · Ocako 2006', sl3_t:'Bed<br>Lanyen', sl3_d:'K1–P7 day & boarding (lutino 232) i ot maro ki niye.',
    sl4_k:'Labs, Media & Ot Yat LOW 2027', sl4_t:'Bed<br>Lager', sl4_d:'Science, ICT, media ki kony me yoto kom bino Feb 2027.',
    cta_apply:'Cone Kombedi', cta_portal:'Yab Portal', cta_more:'Nen Mapol', cta_jobs:'Tic', cta_hosp:'Kop me Ot Yat',
    m_eye:'Tic Wa', m_t:'Miyo Kwan ma Ber i Gang pa Niye',
    m_d:'Deyo bot Lubanga, yomcwiny bot dano — me dongo lutela 100 me loko Amuru ki Uganda.',
    c1:'Lutino Kwan', c1d:'KIM’S 232 · Bethel ~150', c2:'Mwaka me Tic', c2d:'Cakke 2005 i Amuru', c3:'Ot Yat LOW', c3d:'Yabo Feb 2027',
    e1_k:'Bethel Secondary · Ocako 2017', e1_t:'Kama Ber pi Dongo', e1_d:'S1–S6 boarding i Kilak ki science/ICT labs, media ki lega nino ducu.', e1_m1:'S1–S6 Boarding', e1_m2:'Science & ICT', e1_m3:'Pe ki Cente i Office', e_btn1:'Nen Cone Kwan →',
    e2_k:'KIM’S Primary · Ocako 2006', e2_t:'Pwony ki Yomcwiny', e2_d:'Lutino 232 cakke K1 nio P7 gipwonyo kwan, namba, wer ki kop pa Baibul.', e2_m1:'K1–P7', e2_m2:'10% Discount', e2_m3:'Term 1 · Feb 1', e_btn2:'Cone pi 2027 →',
    e3_k:'Ot Yat LOW · Feb 2027', e3_t:'Kony me Yoto Kom Cok', e3_d:'Ot otum; wel yat tye ka neno ki receipt pi culo ducu. Daktari Bethesda bino Jan 2027.', e3_m1:'Wel Yat Maleng', e3_m2:'Receipt pa Ot Yat', e3_m3:'W49X+WJW · Kilak', e_btn3:'Yab AMC Portal →',
    f_name:'Sungkook Han', f_role:'Latela & Lacaki me AMC · Cakke 2005',
    f_q:'“Wacako ki tito Lok pa Lubanga. Kombedi wapwonyo jo me gang me tito gi — ki cukul, ot yat, pii maleng ki kanica.”',
    ft_bio:'Kwan, ot yat, pii maleng ki kanica i Kilak, Amuru.',
    ft_h1:'Cukule', ft_h2:'Cone', ft_h3:'Kube', ft_cash:'I cukule pa AMC: pe kijolo cente · Bank onyo SchoolPay keken ki receipt · Ot Yat LOW: cente, bank onyo mobile money ki receipt',
    ma_t:'Cone Kwan ki Tic', ma_p:'Cone ducu cito i AMC Portal.', ma_1:'Cone Latin Kwan (2027) →', ma_2:'Cone Head Teacher →',
    mp_t:'AMC Portal', mp_p:'Yab AMC App pi attendance, fees ki notices.', mp_1:'Yab AMC Portal →', mp_2:'Nen pa Lanyodo →', m_close:'Lor',
    w_eye:'Pingo AMC', w_t:'Pingo ma Lanyodo Yero AMC (8)',
    w_d:'Cukul pa Lubanga ma ber — tic ma ler, pe cente i cukul, ki report pa lutino dwe ducu.',
    w1_t:'Cukul pa Lubanga (Private Christian Academy)', w1_d:'Faith, Excellence, Integrity, Discipline, Service, Leadership — ki lega nino ducu, chapel cawa ki Baibul. Gang ducu wabikwole.',
    w2_t:'Lanyut & Library i Campus', w2_d:'Pii maleng, lanyut ma pe tok (ki generator) ki library ma pong — pi kwan me odiko.',
    w3_t:'Ot Yat LOW (Feb 2027 Target)', w3_d:'Ot otum, jami yat pol ngene tye; kitye ka gi gero yabo Feb 2027 — wel yat maleng ki receipt pi culo ducu.',
    w4_t:'NCDC-Aligned Workbooks (Planned)', w4_d:'AI-assisted, NCDC-aligned workbooks are being prepared — not yet confirmed for Term 1 2027. 100% pa wa, ayeru kede.',
    w5_t:'Pe Cente i Cukul · All-Inclusive · Bank onyo SchoolPay', w5_d:'Pi cukule pa AMC: culo acel ma yonge ki bengo onyo SchoolPay keken — pe cente i gang kwan, pe kijolo jami yonge.', w5_s:'Culo 2027: O-Level 750,000 · A-Level 800,000 UGX / term',
    w5_x:'Yot kom pa lutino: cukul miyo jami 4 keken ma cik MoES BRMS 2026 pimo. Wel ducu me ot yat, test ki yat mukene — lanyodo aye culo (ot yat AMC cok, daktari lak peke).',
    w6_t:'Report pa Lanyodo ki Lanyodo dwe ducu', w6_d:'Report dwe ducu: attendance, dong kwan, kwo maleng ki balance SchoolPay.',
    w7_t:'No Holiday Coaching (MoES Compliant)', w7_d:'Guided Prep & AI Revision ci i term-time keken; odiko — review book i gang — macalo MoES.',
    w8_t:'MoES MES/ADM/078 Transparent Fee Policy', w8_d:'Kik pa MoES (13 Oct 2026): lutino ducu ma kicoyo cigi UNEB; Head Teacher tito wel ma pe kul; nongo result ka kiculo ducu, pe ki ka mul.',
    b_eye:'Brochure 2026', b_t:'Ngec Apoka i Brochure (3)',
    b_d:'Ngec me Bethel Secondary, KIM’S Nursery & Primary ki Ot Yat LOW — ki brochure pa 2026.',
    b1_est:'Ocako 2017', b1_k:'Bethel Secondary School', b1_sub:'Boarding · Senior 1 – Senior 6 (S1–S6)',
    b1_cur:'Uganda National Curriculum — O-Level (UCE) & A-Level (UACE)',
    b1_core:'<span>English</span><span>Maths</span><span>Chemistry</span><span>Physics</span><span>History</span><span>Geography</span><span>CRE</span>',
    b1_elec:'<span>Agriculture</span><span>ICT</span><span>Entrepreneurship</span><span>Fine Art</span><span>Media</span>',
    b1_life:'Clubs: Debate, Scripture Union, Wildlife, Music & Drama · Sports: Football, Athletics, Volleyball · Leadership: Prefect Body, Student Council, Peer Mentorship',
    b1_cam:'Science & ICT labs, media class, library, ot nindo, pii maleng, lanyut (generator), security 24/7, bus (available on request, paid; not a regular or free service), kanica',
    b1_adm:'Ka PLE otum · cwano i January (S1 & S5 February) · bring PLE or UCE results',
    b1_motto:'“Be The LOVE — Give Glory To God, Make All People Happy”',
    b2_est:'Ocako 2006', b2_k:'KIM’S Nursery & Primary School', b2_sub:'Nursery – Primary 7 · Day or Boarding',
    b2_nur_h:'Nursery (K1–K3)', b2_nur:'Kwano, coyo, namba, wer ki nyig lok pa Baibul',
    b2_pri_h:'Primary (P1–P7)',
    b2_pri:'<span>English</span><span>Maths</span><span>Science</span><span>Social Studies</span><span>Religious Education</span><span>Local Language</span><span>ICT</span>',
    b2_sp_h:'Programmes mapat', b2_sp:'Lega nino ducu & Baibul · Life skills & hygiene · Wer, mamiti & drama · Evening studies (boarding only)',
    b2_life:'Music & Drama, Art, Scripture Union · Football, Athletics · Class Prefect',
    b2_cam:'Classroom mapol, library, ot nindo, pii maleng, lanyut (generator), security 24/7, football field, bus (available on request, paid; not a regular or free service), kanica · LOW Hospital cok (pl. 2027)',
    b2_adm:'Cone pi Term 1 · bring last school report · scholarships pi lutino ma ber ki jo ma ite culo',
    b2_motto:'“KIM’s LOVE — Give Glory To God, Make All People Happy”',
    b3_est:'Yabo Feb 2027', b3_k:'Ot Yat LOW', b3_sub:'Planned Opening · February 2027',
    b3_status:'Ot otum, jami yat pol ngene tye. Daktari Bethesda, ot yat Korea ma tye ~8 hour mabor, bino Jan 2027.',
    b3_cost:'Wel yat maleng ngo cik · Culo ki cente, bank onyo mobile money — nong receipt pa ot yat.',
    b3_until:'Ka ot yat pe oyabe, cit bot health centre ma cok.',
    b3_why:'Malaria ki typhoid pol i kabedo ni, ki yat tye mabor.',
    b3_motto:'“Give Glory To God, Make All People Happy”',
    bc_cur_h:'Kwan', bc_core_h:'Kwan me Cukul', bc_elec_h:'Kwan ma yero', bc_life_h:'Kwo i Cukul', bc_camp_h:'Campus', bc_status_h:'Kitye Ka Tic', bc_cost_h:'Culo', bc_until_h:'Cuk Oyi', bc_why_h:'Pingo', bc_adm_h:'Cone Kwan',
    b4_1_t:"LOW Nursery &amp; Primary School (LOW-NP)", b4_1_d:"Nursery ki primary i cukul acel pa LOW (LOW-NP) — kigero cok ki gang pi lutino matino ma bene woto kilometre pol atera.",
    b4_2_t:"LOW Vocational Programme", b4_2_d:"Programme me cik — kombedi: sewing ki media. Kitye ka yubu: carpentry ki car repair.",
    b4_3_t:'Kanica & Pii', b4_3_d:'Lego, gero kanica ki kero pii — tic kacel ki cukule ki ot yat.',
    b5_k:'Wot wa', b5_1:'Dingidi Jesus Village — ocakke ki late Pastor Jongsung Kim ki Sungkook Han',
    b5_2:'KIM’S Nursery & Primary School', b5_3:'Bethel Secondary School', b5_4:'LOW Hospital — yabo Feb (plan)',
    b5_vision:'Vision wa: coco missionari 100 me Africa',
    j_eye:'Tic i AMC', j_t:'Tic Kacel Kodi Wa', j_d:'Wapeyo jo pi Bethel Secondary, KIM’S Nursery & Primary ki Ot Yat LOW.',
    j1_role:'Head Teacher', j1_d:'Laloc pa cukul: kwan, tic, kwo ber ki tic ma ler nino ducu.',
    j2_role:'Deputy Head Teacher', j2_d:'Konyo Head Teacher i kwan, kwo pa lutino ki tic nino ducu.',
    j3_role:'Teachers', j3_d:'Lapwony pa Bethel Secondary ki KIM’S — Maths, science, lok ki humanities.',
    j4_role:'Support Staff', j4_d:'Tic ot nindo, kec, security, office ki campus.', j_apply:'Cone →',
    jd_t:'Dokument ma Myero Iter', jd_1:'NIRA National ID', jd_2:'Barua LC1 (recommendation)', jd_3:'Police criminal record clearance certificate', jd_4:'Referee 2',
    jd_5:'Teacher qualification / MoES registration (pi lapwony)',
    j_note:'Online application portal opens directly in AMC School Manager.', j_stu:'Cone Latin Kwan →', j_port:'Yab AMC Portal →',
    ma_3:'Deputy Head Teacher →', ma_4:'Teachers →', ma_5:'Support Staff →',
    u_apply_m:"Cone", u_cal_m:"Kaleda", u_jobs_m:"Tic", u_contact_m:"Kube", u_portal_m:"Portal", cal_eye:"Kaleda pa 2027", cal_t:"Term 1 Cako Feb 1, 2027", cal_d:"Nija pa 2027 ma kitye ka neno — con i AMC Portal i cawa ducu.", cal_1_b:"Feb 1", cal_1_t:"Term 1 Cako", cal_1_d:"Monday, Feb 1, 2027 · Cukule ducu", cal_2_b:"Kombedi", cal_2_t:"Cone Kwan Oyabe", cal_2_d:"Cone i AMC Portal onyo i admissions desk", cal_3_b:"Jan Mukene", cal_3_t:"Orientation pa Lanyodo Manyen", cal_3_d:"Cuk oyoo Term 1 yabo — late Jan 2027", cal_4_b:"Mwaka Ducu", cal_4_t:"Pe Coaching i Odiko", cal_4_d:"Kik pa MoES — odiko tye pi review book i gang", cal_terms_h:"Nija Term pa 2027 (MoES)", cal_t1:"Term 1 · Feb 1 – Apr 30", cal_t2:"Term 2 · May 24 – Aug 20", cal_t3:"Term 3 · Sep 13 – Dec 3", cal_note:"Kaleda ducu pa 2027 (term, holiday, sports ki visiting day) tye i AMC Portal.", cal_btn:"Yab Kaleda Ducu →", adm_eye:"Cone Kwan 2027", adm_t:"Kwan 7 me Coko i AMC", adm_d:"Yo acel cakke i application nio nino me kwongo i cukul — pe cente, pe middleman.", adm_s1_t:"Cone Online", adm_s1_d:"Cone i AMC Portal onyo admissions desk — nong application number.", adm_s2_t:"Nen Kwan Macalo", adm_s2_d:"Nen English ki Maths yomo — keto latin i class ma ber.", adm_s3_t:"Yee 4 · DPPA Cap. 97", adm_s3_d:"Report card onyo birth certificate, parent ID, health &amp; emergency consent, ki photo/ID consent.", adm_s4_t:"Bank onyo SchoolPay", adm_s4_d:"Nong payment code pa latin ka culo ki bengo onyo SchoolPay keken. Fee ducu yonge — gwok receipt pa cukul.", adm_s5_t:"ID Card pa Lanyodo", adm_s5_d:"Photo ID → digital ki printed ID card.", adm_s6_t:"Nen Ot Nindo", adm_s6_d:"Lutino ma nindo: bed number, mattress ki mosquito net — kacel ki matron/warden.", adm_s7_t:"Orientation", adm_s7_d:"Orientation pa lanyodo manyen i nino Term 1 — attendance, bed, feeding list ki SchoolPay ID kacel.", adm_fee_h:"Fee Schedule 2027 — Bethel Secondary · Boarding Only", adm_fee_d:"Culo acel ma yonge i term: O-Level 750,000 UGX · A-Level 800,000 UGX · PTA peke (UGX 0). Ka kiculo weng ka pe oyabe -8% (690,000 / 736,000 UGX) onyo 60 / 20 / 20% instalments. Official Bank onyo SchoolPay keken.", zc_t:"Pe Kiye Cente i Gang Kwan", zc_d:"Pe kiye cente i cing i gang kwan pa AMC — culo tye ki bengo onyo SchoolPay keken.", sg_t:"Kip pa Lutino (Safeguarding)", sg_d:"Cukul ducu pa AMC tye kabedo maleng pi lutino: pe kijalo, kiyero referee ki police pi tic ducu, ki kip DPPA Cap. 97.", ft_map:"I yo Juba, Kilak · Google Maps ↗",
    "n_adm":"Cone Kwan", "h_why_t":"Pingo Ot Yat LOW?", "sp_home":"Gang", "sp_apply":"Cone pi 2027 →", "sp_admissions":"Nen Cone Kwan →", "sp_portal":"Yab AMC Portal →", "sp_brochure_eye":"Brochure", "sp_brochure_t":"Brochure · Oringo iyie", "sp_brochure_d":"Nen oringo iyie piny, onyo yab image ma dongo ki PDF.", "sp_view_full":"Nen Mapol ↗", "sp_dl_pdf":"Download PDF", "sp_soon_cover":"Cover ki edition 2027 bino cok.", "sp_soon_brochure":"Brochure bino cok.", "sp_soon_hosp":"Brochure pa Ot Yat 2027 bino cok ka review otum.", "cta_join_t":"Otye ka yubu dongo i AMC pi 2027?", "cta_join_d":"Term 1 cako Feb 1, 2027. Cone online i AMC Portal — pe cente, pe middleman.", "jc_eye":"Dony i AMC · 2027", "jc_d":"Term 1 cako Feb 1, 2027 — cone online, pe cente.", "jc_btn":"Cone ki AMC Portal ↗", "jc_q":"I tye pen mo?", "ic_eye":"Cukule pa Ngom & Ot Yat Wa", "ic_t":"Cukule Adok ki Ot Yat Acel — Page pa Dok", "ic_d":"Cak kama ni, ka yab page pa cukul acel acel pi programmes, facilities, admissions ki brochure.", "ic_b_sum":"Kabedo maleng pi dongo — S1–S6 boarding i Kilak ki science/ICT labs ki media class.", "ic_b_f1":"S1–S6 Boarding", "ic_b_f2":"Science & ICT Labs", "ic_b_f3":"UCE & UACE", "ic_k_sum":"Lutino 232 day ki boarding cakke K1 nio P7 gidongo ki kwan, namba ki faith.", "ic_k_f1":"K1–P7 · Day onyo Boarding", "ic_k_f2":"Lutino 232", "ic_k_f3":"Lega nino ducu", "ic_l_sum":"Nursery ki primary i cukul acel pa LOW — kigero cok ki gang pi lutino matino ma bene woto kilometre pol atera.", "ic_l_f1":"Nursery – P7", "ic_l_f2":"Cok ki Gang", "ic_l_f3":"Brochure bino cok", "ic_h_sum":"Kony me yoto kom cok — ot otum, jami yat pol ngene tye, yabo cik pi Feb 2027.", "ic_h_f1":"Wel Yat Maleng", "ic_h_f2":"Receipt pa Ot Yat", "ic_h_f3":"Daktari Bethesda · Jan 2027", "ic_view":"Nen Mapol", "zn_tag":"OFFICIAL PAYMENT NOTICE — AMC SCHOOLS", "vm_priv":"PA NGOM · CUKULE PA KRISTO & OT YAT", "vm_eye":"Limo & Yo", "vm_t":"Nong Wa i Kilak, Amuru District", "vm_addr":"I yo Juba (Nimule–Gulu Rd / A104), Kilak · Amuru District, Northern Uganda", "vm_plus":"Ki i Gulu tung mal, cok ki 20–29 km · W49X+WJW · Kilak", "vm_note":"Cukule pa ngom pa Kristo & ot yat — yab pin i Google Maps pi yo maleng cakke Gulu onyo Nimule.", "vm_btn":"Yab i Google Maps ↗", "s1_lead":"Kabedo maleng pi dongo — campus boarding S1–S6 ma pong ki yat i Kilak, ki science/ICT labs, media class, lega nino ducu ki scholarship pi lutino ma ber.", "s1_why_eye":"Pingo Bethel?", "s1_why_1_t":"Pwony ki tic", "s1_why_1_d":"Science ki ICT labs, ki media class ki camera ki computer.", "s1_why_2_t":"Bedo ki kwan i campus", "s1_why_2_d":"Ot nindo, pii maleng, lanyut backup ki security odiko ki dyewor.", "s1_why_3_t":"Guided prep &amp; kony", "s1_why_3_d":"Guided prep, yubu exam, career guidance ki counselling.", "s1_vis":"Vision wa", "s1_vis_d":"Dongo lutela pa Kristo ma kwo ber, faith matek ki result ma ber.", "s1_mis":"Mission wa", "s1_mis_d":"Miyo kwan ma ber ki wel ma yot pi tam, cwiny ki tipo.", "s1_val":"Values wa", "s1_val_d":"Faith, Excellence, Integrity, Discipline, Service, Leadership", "bc_spec_h":"Programmes mapat", "s1_sp1":"Guided prep me odiko i term time", "s1_sp2":"Career guidance ki exam preparation workshops", "s1_sp3":"Counselling ki lapwony ma kipwony", "s2_lead":"Dongo pwony ki yomcwiny — lutino 232 day ki boarding cakke K1 nio P7 gidongo kwan, namba, wer ki Baibul.", "s2_why_eye":"Pingo KIM’S?", "s2_why_1_t":"Cukul acel cakke K1 nio P7", "s2_why_1_d":"Latin cako i nursery bedo nio cawa P7.", "s2_why_2_t":"Day onyo Boarding", "s2_why_2_d":"Yero in. Lutino ma nindo nongo evening studies, pii maleng ki security odiko ki dyewor.", "s2_why_3_t":"Mapol pon kwan keken", "s2_why_3_d":"Wer, mamiti, drama ki sports, kacel ki life skills ki hygiene.", "lnp_est":"Nursery – Primary", "lnp_lead":"Cukul pa LOW pi lutino matino — nursery ki primary kigero cok ki gang, pi lutino matino ma bene woto kilometre pol atera aga.", "lnp_about_eye":"Kop ikom LOW-NP", "lnp_about_t":"Cok ki Gang, Oyub pi Kwan", "lnp_about_d":"LOW Nursery & Primary School (LOW-NP) coko nursery ki primary i cukul acel pa LOW — kigero cok ki gang pi lutino matino ma bene woto kilometre pol atera.", "lnp_about_d2":"LOW-NP tye i tic pa Africa Mission Crusade i Amuru, kacel ki Bethel Secondary, KIM’S Nursery & Primary ki LOW Hospital.", "lnp_enrol_eye":"Cone Kwan", "lnp_enrol_t":"Yo me Cone i LOW-NP", "lnp_s1_t":"Cone i AMC Portal", "lnp_s1_d":"Cone online onyo i admissions desk — nong application number.", "lnp_s2_t":"Lim cuk oyi Term 1", "lnp_s2_d":"Term 1 cako Feb 1, 2027. Team pa admissions bifiko class ma ber pi latin.", "lnp_s3_t":"Culo ki bengo onyo SchoolPay keken", "lnp_s3_d":"Fee ducu yonge. Pe kiye cente i gang kwan — culo ki bengo onyo SchoolPay keken ka gwok receipt pa cukul.", "lnp_note":"Class, lapwony ki fee pa LOW-NP pe kitye ka tito pod — brochure bino cok.", "lnp_soon_t":"Brochure pa LOW-NP Bino Cok", "h_lead":"Kony me yoto kom cok — ot LOW Hospital otum, jami yat pol ngene tye, ki yabo cik pi Feb 2027.", "h_team_eye":"Daktari", "h_team_t":"Daktari Bethesda · Jan 2027", "h_team_d":"Daktari Bethesda, ot yat Korea ma tye ~8 hour mabor, bino Jan 2027 mukene.", "h_soon_t":"Brochure pa Ot Yat 2027 Bino Cok",
    adm_fee_btn:'Nen Fee Schedule 2027 →',
    fee_eye:'Culo me 2027',
    fee_h:'Culo cente me kwan 2027 · Bethel Secondary',
    fee_chip:'Boarding Only · Weng tye iye',
    fee_lead:'Culo acel ma yonge pi term — PTA peke (UGX 0). Culo ki bengo onyo SchoolPay keken.',
    fee_cond_h:'Cik ma myero pi 2027 Check-In &amp; Re-Enrollment',
    fee_cond1_t:'Ka arrears me kare mukato pe kiculo, pe 2027 check-in',
    fee_cond1_d:'Wel ma odong i 2026 ki term mukato myero kiculo weng ka pe i registration onyo dormitory check-in.',
    fee_cond2_t:'Ka 60% pe kiculo, pe check-in',
    fee_cond2_d:'Instalment me kwongo me Term 1 (60% — O-Level UGX 450,000 / A-Level UGX 480,000) myero kiculo ka kineno i ledger pa bengo onyo SchoolPay macalo adwogi i registration onyo dormitory check-in.',
    fee_cond_n1:'Lok ki dog, screenshot me culo, nyo SMS keken pe kikwano. Myero kineno i ledger pa bengo onyo SchoolPay (No Cash at School).',
    fee_cond_n2:'<strong>Exception:</strong> jo ma kicwako ki sponsorship onyo scholarship ma tye ki approval i nyig coco pa Director / Board keken.',
    fee_cond_n3:'Arrears me kare mukato kineno i ledger pa cukul, record pa bengo, nyo receipt keken. Ka tye akaka, kel receipt ka nino me yabo peya.',
    fee_cond_n4:'Cik ni tye pi 2027 re-enrollment ki dormitory check-in keken — S4/S6 UNEB exam pe kigengo.',
    fee_badge_board:'Boarding Only',
    fee_r_term:'Term acel',
    fee_r_year:'Wari (Term 3)',
    fee_r_full:'Culo weng ka pe oyabe <i class="fee-save">-8%</i>',
    fee_o_save:'save 60,000 UGX',
    fee_a_save:'save 64,000 UGX',
    fee_inst_h:'Instalments ma pe ki interest',
    fee_i1:'1st · Enrollment',
    fee_i2:'2nd',
    fee_i3:'3rd',
    fee_inc_h:'Jami ma tye i culo me term',
    fee_inc_sub:'Weng tye iye · PTA peke (UGX 0)',
    fee_inc_1:'Culo kwan',
    fee_inc_2:'Ot nindo',
    fee_inc_3:'Kec (3 nino acel)',
    fee_inc_4:'PTA (peke)',
        fee_inc_6:'Basic Sick Bay (MoES BRMS 2026 legal minimum)',
    fee_yes:'Tye iye',
    fee_new_h:'Lutino manyen keken',
    fee_new_sub:'Culo acel i admission',
    fee_new_1:'Uniform — O-Level',
    fee_new_2:'Uniform — A-Level',
    fee_new_3:'Admission &amp; Student ID',
    fee_once:'acel',
    fee_new_note:'Exam pa cukul tye i culo. UNEB exam fee (S4/S6) tye apart.',
    fee_pay_h:'Cik me culo',
    fee_pay_1:'<b>NO CASH AT SCHOOL</b> — culo i account pa cukul i bengo onyo SchoolPay keken (Official Bank or SchoolPay ONLY).',
    fee_pay_2:'Instalments ma pe ki interest: 0% interest ka kiculo i date ma kiketo.',
    fee_pay_3:'UNEB exam pe kigengo pi culo ma pe kiculo.',
    fee_health:'Yot kom pa lutino: cukul miyo jami 4 keken ma cik MoES BRMS 2026 pimo. Wel ducu me ot yat, test ki yat mukene — lanyodo aye culo (ot yat AMC cok, daktari lak peke).',
    fee_foot:'* UNEB exam fee (S4/S6) ki wel ot yat ma oko mite kiculo apart ka mite. Term 1 cako Feb 1, 2027.',

  }
};
function setLang(code){
  LANG = I18N[code] ? code : 'en';
  document.documentElement.lang = LANG;
  try { localStorage.setItem('amc.lang', LANG); } catch(e){}
  document.querySelectorAll('.lang-seg button, .mob-ctrls button').forEach(b=>b.classList.toggle('active', b.textContent.trim().toLowerCase()===LANG));
  const d = I18N[LANG];
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(Object.prototype.hasOwnProperty.call(d,k)) el.innerHTML=d[k]; });
}
try { const savedLang = localStorage.getItem('amc.lang'); if (savedLang && savedLang !== 'en' && I18N[savedLang]) setLang(savedLang); } catch(e){}
function openModal(kind){
  const d = I18N[LANG];
  const m = document.getElementById('modal');
  if (kind==='apply'){
    document.getElementById('mt').textContent = d.ma_t;
    document.getElementById('mp').textContent = d.ma_p;
    document.getElementById('mbtns').innerHTML = `<a class="mbtn" target="_blank" rel="noopener" href="${APP_URL}?apply=student">${d.ma_1}</a><a class="mbtn alt" target="_blank" rel="noopener" href="${APP_URL}?apply=headteacher">${d.ma_2}</a><a class="mbtn alt" target="_blank" rel="noopener" href="${APP_URL}?apply=deputyheadteacher">${d.ma_3}</a><a class="mbtn alt" target="_blank" rel="noopener" href="${APP_URL}?apply=teacher">${d.ma_4}</a><a class="mbtn alt" target="_blank" rel="noopener" href="${APP_URL}?apply=staff">${d.ma_5}</a>`;
  } else {
    document.getElementById('mt').textContent = d.mp_t;
    document.getElementById('mp').textContent = d.mp_p;
    document.getElementById('mbtns').innerHTML = `<a class="mbtn" target="_blank" href="${APP_URL}">${d.mp_1}</a><a class="mbtn alt" target="_blank" href="${APP_URL}?portal=parent">${d.mp_2}</a>`;
  }
  m.classList.add('open');
}
function closeModal(){ document.getElementById('modal').classList.remove('open'); }
