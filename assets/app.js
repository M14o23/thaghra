(() => {
'use strict';
const T = {
en: {
  tagline:'Exploited CVEs, mitigated', nav_latest:'Latest CVEs', 
  
  eyebrow:'Updated', h1:'New exploited CVEs. And <em>how to mitigate</em> them.',
  sub:'Every vulnerability attackers are using right now, with the fixed version, the vendor guidance and what to do until you update.',
  search_ph:'Search by CVE, vendor or product', search_btn:'Search',
  st_total:'exploited CVEs tracked', st_month:'added this month', st_year:'added this year', st_ransom:'linked to ransomware',
  latest_h:'Exploited CVEs and public exploits', latest_p:'Vulnerabilities attackers are using, or whose exploit code is public. Open any of them for the fix.',
  f_all:'All', f_critical:'Critical', f_noauth:'No login needed', f_fix:'Fix available', f_nca:'Saudi NCA alert',
  showing:(a,b)=>`Showing ${a} of ${b}`, sort_new:'Newest first', sort_cvss:'Highest CVSS', sort_epss:'Highest EPSS', 
  view:'Mitigation →', more:'Show more', empty:'Nothing matches. Try a vendor name or a CVE number.',
  fix_yes:'Fix available', fix_no:'No fixed version listed', ransom:'Ransomware', added:'Exploited since', due:'Due', overdue:d=>`Overdue ${d}d`, today:'Due today', left:d=>`${d}d left`,
  how_h:'How it works', how_p:'Three steps, repeated every day.',
  
  
  
  
  
  
  crumb:'Latest CVEs', exploited:'Exploited in the wild', t_expl:'Exploitation', t_expl_v:'Confirmed', t_expl_s:d=>`Since ${d}`,
  t_cvss:'CVSS', t_epss:'EPSS', t_epss_s:p=>`Higher than ${p}% of all CVEs`, na:'n/a', no_score:'No score published',
  mit_h:'Mitigation', mit_s:'What to do, in order',
  m_patch:'Patch to a fixed version', m_patch_sol:'The fixed versions are in the vendor text in the next step.', m_patch_none:'No fixed version has been announced yet. Check the vendor advisory below.',
  m_vendor:'Vendor guidance', m_sol:'Solution', m_wk:'Workaround', m_wk_none:'The vendor states there is no workaround. Patching is the only fix.',
  m_vendor_none:'The vendor has not published a written solution or workaround. See their advisory.',
  m_interim:'Until you patch', m_interim_from:'General guidance from Thaghra, based on how the attack works. It is not vendor text.',
  g_net:'Take the affected interface off the internet. Limit it to a management network or a VPN.',
  g_noauth:'An attacker needs no account, so network access rules are your only barrier until the patch is in.',
  g_auth:'The attacker needs an account first. Review admin and service accounts, rotate shared passwords and enforce MFA.',
  g_ui:'The attack needs a user to do something. Warn the people who use this product.',
  g_local:'It needs local access. Start with shared hosts and anything reachable over remote desktop.',
  g_adj:'It needs access to the same network segment. Segment the affected devices away from user networks.',
  g_hunt:'It is being exploited now. Check logs for compromise from before you patched. A patch does not remove an attacker who is already in.',
  
  open_adv:'Open vendor advisory', 
  aff_h:'Affected versions', aff_p:'Product', aff_r:'Affected', aff_f:'Fixed in', aff_none:'No version data has been published.',
  facts_h:'Facts', k_vendor:'Vendor', k_product:'Product', k_pub:'Published', k_upd:'Record updated', k_added:'Exploitation confirmed', k_ransom:'Ransomware use', k_cna:'Assigned by', k_vector:'Vector',
  known:'Known', unknown:'Unknown', ssvc_h:'Exploitation assessment', ssvc_e:'Exploitation', ssvc_a:'Automatable', ssvc_t:'Technical impact',
  cwe_h:'Weakness', refs_h:'References', prev:'← Newer', next:'Older →', notfound:'This CVE is not in the current data set.', back:'Back to the list',
  src_note:'Technical text is shown in English as published.',
  nca_h:'Saudi National Cybersecurity Authority', nca_exact:'Alert issued by the NCA for the same vendor advisory', nca_none:'No NCA alert linked to this CVE in the alerts we have collected.', nca_no:'Warning number', nca_open:'Open the alert on nca.gov.sa', nca_chip:'NCA alert',
  ecc_h:'Related controls (ECC)', ecc_from:'Mapping by Thaghra between the mitigation steps and the Essential Cybersecurity Controls (ECC-2:2024). Not an official NCA classification.',
  by:'Prepared by', by_name:'Mohammed Alharthi', ex_h:'Public exploit code', ex_from:'Exploit code for this CVE is public, so expect more attackers to try it.', ex_chip:'Public exploit', gh_h:'Fixed package versions',
  title_home:'Thaghra · Exploited CVEs and how to fix them', meta_desc:'Exploited vulnerabilities with the fixed version, what to do until you update, Saudi NCA alerts and a report for management.',
  err_net:'Could not load this CVE right now. Check your connection and try again.', retry:'Try again', csv:'Export CSV', 
  ab_h:'About Thaghra', ab_p:'What this site is, what is exact in it and what is an estimate.',
  ab1_h:'What it is', ab1:'Thaghra is a personal project by Mohammed Alharthi. It puts what a security team needs about a vulnerability on one page: is it exploited, which version fixes it, what to do until you update, and what to tell management.',
  ab2_h:'What is exact', ab2:'Descriptions, affected and fixed versions, severity scores and vendor solutions are shown as they were published in the official record of each CVE and in the vendor advisory.',
  ab3_h:'What is an estimate', ab3d:'Steps under "Until you update" are general guidance based on how the attack works, not vendor text.',
  ab4_h:'Before you change anything', ab4:'Read the vendor advisory and test the update first. This site helps you decide faster. It does not replace the vendor or your change process.',
  ab5_h:'Your data', ab5:'No account and no tracking. Your product list and the name on your report are saved in this browser only.',
  ab6_h:'Contact', ab6:'Found a mistake or have an idea? Message me on LinkedIn.',
  nav_about:'About', rss:'RSS', s1_h:'New exploited CVEs, every day', s1_p:'Every day the site picks up the vulnerabilities attackers have started using.', s2_h:'We enrich each CVE', s2_p:'Affected and fixed versions, the vendor solution and workaround, severity scores and Saudi NCA alerts.', s3_h:'You get the mitigation', s3_p:'Which version to update to, what the vendor recommends, and what to do until you update.',
  f_kev:'Exploited in attacks', f_ex:'Public exploit code',
  rep_sign1:'Prepared by', rep_sign2:'Reviewed by', rep_sign3:'Approved by', rep_sign_d:'Name, signature and date',
  nav_all:'All CVEs', nav_my:'My products', nav_stats:'Statistics', loading:'Loading…', home_all:'Search the full repository →', 
  all_h:'All CVEs', all_p:'Every published CVE, searchable.', all_sub:(n,d)=>`${n} CVEs, updated ${d}. Open any CVE for its details and fix.`, all_years:'All years', all_months:'All months', all_kev:'Exploited only', all_need_q:'Type at least 3 characters, then press Search, to search all years.', all_prog:(a,b,n)=>`Searching ${a} of ${b} months · ${n} matches`, all_none:'The repository index is not built yet. Run: python tools/build_index.py', all_ph:'Search by CVE number, vendor, product or keyword', sev_all:'Any severity',
  not_kev:'No known exploitation', t_notkev_v:'Not listed', t_notkev_s:'No exploitation recorded so far', t_pub:'Published', 
  prio:{now:'Act now', week:'This week', month:'Within 30 days', plan:'Next maintenance cycle'}, prio_from:'Priority is a fixed rule by Thaghra: exploited, or EPSS of 50% or more = act now. CVSS 9 or more, EPSS 10% or more, or remote attack without login = this week. CVSS 7 or more = within 30 days.',
  imp_h:'Preliminary expected impact of applying the fix', imp_from:'The preliminary expected impact is a first estimate by Thaghra from the product type. It is not vendor text. Confirm it in the vendor advisory before you schedule.', imp_restart:'Restart', imp_down:'Downtime', imp_win:'Suggested window', imp_vendor:'The vendor text for this CVE mentions a restart or reboot.',
  imp:{net:['Device reboot, in most firmware updates','About 10 to 30 minutes per device. Close to zero with an HA pair updated one node at a time','After working hours, in an approved change window'],
    virt:['Host reboot for ESXi, service restart for vCenter','About 20 to 40 minutes per host. Workloads keep running if virtual machines are moved first','One host at a time, after working hours'],
    os:['Reboot, in most cases','About 10 to 20 minutes per server. Clusters can be updated one node at a time','The monthly patch window, or an emergency window if it is exploited'],
    app:['Service restart, in most cases','About 5 to 30 minutes of interruption for the users of this system','After working hours. Take a backup or snapshot first'],
    client:['Only the application restarts','No service downtime. Users reopen the application','Any time, pushed through endpoint management'],
    lib:['No restart of its own. Applications that include it must be rebuilt and redeployed','Depends on the release process of each application','With the next release, or an emergency release if it is exploited'],
    unknown:['Cannot be told from the product type','Check the vendor advisory','Agree a change window after reading the advisory']},
  rep_btn:'Management report',
  my_h:'My products', my_p:'Pick the products you run. You see only the CVEs that affect them, and you get a report you can take to management. Your list stays in this browser.', my_pick:'Choose your products', my_ph:'Type a vendor or product, for example fortinet or exchange', my_sel:'Your products', my_none_sel:'Nothing selected yet.', my_allof:v=>`All ${v} products`, my_allp:'all products', my_period:'Period', my_p12:'Published in the last 12 months', my_p24:'Published in the last 24 months', my_tot:'CVEs affecting your products', my_kev:'Exploited', my_crit:'Critical', my_high:'High', my_empty:'No CVEs for your products in this period.', my_start:'Add at least one product to see its CVEs.', my_clear:'Clear all', my_vendors:'Vendors', my_products:'Products', my_nores:'No vendor or product with that name.',
  rep_h:'Vulnerability remediation report', rep_scope_my:(p,m)=>`Scope: ${p}. CVEs published in the last ${m} months.`, rep_scope_all:p=>`Scope: ${p}. All published CVEs.`, my_pall:'All years', my_p60:'Published in the last 5 years', rep_scope_one:'Scope: one CVE.', rep_date:'Report date', rep_for:'Prepared for', rep_org_ph:'Organisation or department', rep_print:'Print or save as PDF', rep_back:'← Back',
  rep_t_total:'Items in this report', rep_t_now:'Act now', rep_t_week:'This week', rep_t_restart:'Need a restart or outage', rep_sum:'Summary for management',
  rep_s1:(n,k)=>`${n} ${n === 1 ? 'vulnerability affects' : 'vulnerabilities affect'} the products in scope. ${k} ${k === 1 ? 'is' : 'are'} being exploited by attackers now.`, rep_s2:(a,b)=>`${a} need action now and ${b} within a week.`, rep_s3:n=>`${n} of the fixes are expected to need a restart or a short outage, so they need an approved maintenance window.`, rep_s4:'Decision needed: approve the maintenance windows below and name an owner for each item.', rep_top:(a,b)=>`This report lists the ${a} highest-priority items out of ${b}.`,
  rep_c_cve:'CVE and product', rep_c_sev:'Severity', rep_c_prio:'Priority', rep_c_act:'Required action', rep_c_imp:'Preliminary expected impact', rep_upd:'Update to', rep_adv:'Follow the vendor advisory', rep_notes:'How to read this report', rep_empty:'Nothing to report. Add your products in My products first.', rep_building:(a,b)=>`Building the report · ${a} of ${b}`, rep_interim:'Until the update is applied',
  sx_h:'Statistics', sx_p:'Counts across every published CVE.', sx_prod:'Products with the most CVEs', sx_vend:'Vendors with the most CVEs', sx_year:'CVEs published per year', sx_kvend:'Vendors with the most exploited CVEs', sx_kprod:'Products with the most exploited CVEs', sx_t_total:'CVEs in the repository', sx_t_kev:'Exploited', sx_t_this:y=>`Published in ${y}`,
  sev:{CRITICAL:'Critical',HIGH:'High',MEDIUM:'Medium',LOW:'Low'},
},
ar: {
  tagline:'الثغرات المستغلة وطريقة الحماية منها', nav_latest:'آخر الثغرات', 
  
  eyebrow:'آخر تحديث', h1:'أحدث الثغرات المستغلة، و<em>طريقة الحماية</em> منها.',
  sub:'كل ثغرة يستغلها المهاجمون حالياً، ومعها الإصدار الآمن وتوصيات الشركة المصنّعة وما تفعله قبل التحديث.',
  search_ph:'ابحث برقم الثغرة (CVE) أو اسم الشركة أو المنتج', search_btn:'بحث',
  st_total:'ثغرة مستغلة فعلياً', st_month:'أضيفت هذا الشهر', st_year:'أضيفت هذه السنة', st_ransom:'استُخدمت في هجمات الفدية',
  latest_h:'الثغرات المستغلة والتي لها كود استغلال', latest_p:'ثغرات يستغلها المهاجمون فعلياً، أو كود استغلالها منشور للعامة. اضغط على أي ثغرة لعرض الحل.',
  f_all:'الكل', f_critical:'حرجة', f_noauth:'لا تحتاج تسجيل دخول', f_fix:'يوجد تحديث', f_nca:'نبّهت عليها الهيئة (NCA)',
  showing:(a,b)=>`عرض ${a} من ${b}`, sort_new:'الأحدث أولاً', sort_cvss:'الأعلى خطورة (CVSS)', sort_epss:'الأعلى احتمالاً (EPSS)', 
  view:'عرض الحل ←', more:'عرض المزيد', empty:'لا توجد نتائج. جرّب اسم شركة أو رقم ثغرة.',
  fix_yes:'يوجد تحديث', fix_no:'لا يوجد تحديث معلن', ransom:'هجمات فدية', added:'مستغلة منذ', due:'المهلة', overdue:d=>`انتهت منذ ${d} يوم`, today:'المهلة اليوم', left:d=>`باقي ${d} يوم`,
  how_h:'كيف تعمل الخدمة', how_p:'ثلاث خطوات تتكرر كل يوم.',
  
  
  
  
  
  
  crumb:'آخر الثغرات', exploited:'مستغلة فعلياً', t_expl:'الاستغلال', t_expl_v:'مؤكد', t_expl_s:d=>`منذ ${d}`,
  t_cvss:'درجة الخطورة CVSS', t_epss:'احتمال الاستغلال EPSS', t_epss_s:p=>`أعلى من ${p}% من جميع الثغرات`, na:'غير متوفر', no_score:'لم تُنشر درجة',
  mit_h:'الحل وطريقة الحماية', mit_s:'الخطوات بالترتيب',
  m_patch:'حدّث إلى الإصدار الآمن', m_patch_sol:'الإصدارات الآمنة مذكورة في توصيات الشركة في الخطوة التالية.', m_patch_none:'لم يُعلن إصدار آمن حتى الآن. راجع نشرة الشركة في الأسفل.',
  m_vendor:'توصيات الشركة المصنّعة', m_sol:'الحل', m_wk:'حل مؤقت', m_wk_none:'الشركة تؤكد أنه لا يوجد حل مؤقت. التحديث هو الحل الوحيد.',
  m_vendor_none:'الشركة لم تنشر حلاً أو حلاً مؤقتاً مكتوباً. راجع نشرتها الأمنية.',
  m_interim:'قبل التحديث', m_interim_from:'إرشادات عامة من موقع ثغرة حسب طريقة الهجوم، وليست من نص الشركة.',
  g_net:'امنع الوصول إلى الواجهة المتأثرة من الإنترنت، واجعلها متاحة من شبكة الإدارة أو عبر VPN فقط.',
  g_noauth:'المهاجم لا يحتاج حساباً، لذلك تقييد الوصول من الشبكة هو الحماية الوحيدة حتى يتم التحديث.',
  g_auth:'المهاجم يحتاج حساباً أولاً. راجع حسابات المديرين وحسابات الخدمات، وغيّر كلمات المرور المشتركة، وفعّل التحقق الثنائي.',
  g_ui:'الهجوم يحتاج تفاعلاً من المستخدم. نبّه مستخدمي المنتج.',
  g_local:'الهجوم يحتاج وصولاً إلى الجهاز نفسه. ابدأ بالأجهزة المشتركة والأجهزة المتاحة عبر الاتصال عن بعد.',
  g_adj:'الهجوم يحتاج وصولاً إلى نفس الشبكة. افصل الأجهزة المتأثرة عن شبكات المستخدمين.',
  g_hunt:'الثغرة تُستغل حالياً. راجع السجلات (Logs) بحثاً عن أي اختراق حصل قبل التحديث، فالتحديث لا يُخرج مهاجماً دخل مسبقاً.',
  
  open_adv:'افتح نشرة الشركة', 
  aff_h:'الإصدارات المتأثرة', aff_p:'المنتج', aff_r:'الإصدار المتأثر', aff_f:'الإصدار الآمن', aff_none:'لا توجد بيانات إصدارات منشورة.',
  facts_h:'معلومات الثغرة', k_vendor:'الشركة', k_product:'المنتج', k_pub:'تاريخ النشر', k_upd:'آخر تحديث للسجل', k_added:'تأكد الاستغلال', k_ransom:'استخدامها في الفدية', k_cna:'الجهة المسجِّلة', k_vector:'طريقة الهجوم',
  known:'مؤكد', unknown:'غير معروف', ssvc_h:'تقييم الاستغلال', ssvc_e:'الاستغلال', ssvc_a:'قابلة للأتمتة', ssvc_t:'الأثر التقني',
  cwe_h:'نوع الخلل', refs_h:'المراجع', prev:'→ الأحدث', next:'الأقدم ←', notfound:'هذه الثغرة غير موجودة في البيانات الحالية.', back:'العودة إلى القائمة',
  src_note:'النصوص التقنية معروضة بالإنجليزية كما نُشرت.',
  nca_h:'الهيئة الوطنية للأمن السيبراني', nca_exact:'تنبيه صادر عن الهيئة لنفس نشرة الشركة', nca_none:'لم نجد تنبيهاً من الهيئة مرتبطاً بهذه الثغرة في التنبيهات التي جمعناها.', nca_no:'رقم التنبيه', nca_open:'افتح التنبيه في موقع الهيئة', nca_chip:'تنبيه NCA',
  ecc_h:'الضوابط المرتبطة (ECC)', ecc_from:'ربط من موقع ثغرة بين خطوات الحل والضوابط الأساسية للأمن السيبراني. ليس تصنيفاً رسمياً من الهيئة.',
  by:'من إعداد', by_name:'محمد الحارثي', ex_h:'كود استغلال منشور', ex_from:'كود استغلال هذه الثغرة منشور للعامة، فتوقّع محاولات أكثر من المهاجمين.', ex_chip:'كود استغلال منشور', gh_h:'الإصدارات الآمنة للمكتبات',
  title_home:'ثغرة · الثغرات المستغلة وطريقة الحماية منها', meta_desc:'الثغرات المستغلة مع الإصدار الآمن، وما تفعله قبل التحديث، وتنبيهات الهيئة الوطنية للأمن السيبراني، وتقرير جاهز للإدارة.',
  err_net:'تعذّر تحميل تفاصيل الثغرة الآن. تأكد من الاتصال وحاول مرة ثانية.', retry:'حاول مرة ثانية', csv:'تصدير CSV', 
  ab_h:'عن موقع ثغرة', ab_p:'ما هو الموقع، وما الدقيق فيه وما التقديري.',
  ab1_h:'ما هو', ab1:'ثغرة مشروع شخصي من إعداد محمد الحارثي. يجمع في صفحة واحدة ما يحتاجه فريق الأمن عن الثغرة: هل تُستغل، وما الإصدار الآمن، وماذا تفعل قبل التحديث، وماذا تقول للإدارة.',
  ab2_h:'ما هو دقيق', ab2:'الوصف والإصدارات المتأثرة والآمنة ودرجات الخطورة وحلول الشركات معروضة كما نُشرت في السجل الرسمي لكل ثغرة وفي نشرة الشركة المصنّعة.',
  ab3_h:'ما هو تقديري', ab3d:'خطوات «قبل التحديث» إرشادات عامة حسب طريقة الهجوم، وليست من نص الشركة.',
  ab4_h:'قبل أي تغيير', ab4:'اقرأ نشرة الشركة وجرّب التحديث أولاً. الموقع يساعدك تقرر أسرع، ولا يغني عن الشركة المصنّعة ولا عن إجراءات التغيير عندك.',
  ab5_h:'بياناتك', ab5:'لا يوجد حساب ولا تتبع. قائمة منتجاتك واسم الجهة في التقرير محفوظان في متصفحك فقط.',
  ab6_h:'للتواصل', ab6:'وجدت خطأ أو عندك فكرة؟ راسلني على لينكدإن.',
  nav_about:'عن الموقع', rss:'RSS', s1_h:'الثغرات المستغلة الجديدة كل يوم', s1_p:'كل يوم يلتقط الموقع الثغرات التي بدأ المهاجمون يستغلونها.', s2_h:'نضيف تفاصيل كل ثغرة', s2_p:'الإصدارات المتأثرة والآمنة، وحل الشركة والحل المؤقت، ودرجات الخطورة، وتنبيهات الهيئة الوطنية للأمن السيبراني.', s3_h:'تحصل على الحل', s3_p:'إلى أي إصدار تحدّث، وماذا توصي الشركة، وماذا تفعل قبل التحديث.',
  f_kev:'مستغلة في هجمات', f_ex:'لها كود استغلال منشور',
  rep_sign1:'أعدّه', rep_sign2:'راجعه', rep_sign3:'اعتمده', rep_sign_d:'الاسم والتوقيع والتاريخ',
  nav_all:'كل الثغرات', nav_my:'منتجاتي', nav_stats:'الإحصائيات', loading:'جارٍ التحميل…', home_all:'ابحث في المستودع الكامل ←', 
  all_h:'كل الثغرات', all_p:'كل الثغرات المنشورة، مع البحث.', all_sub:(n,d)=>`${n} ثغرة، آخر تحديث ${d}. افتح أي ثغرة لعرض تفاصيلها وحلها.`, all_years:'كل السنوات', all_months:'كل الشهور', all_kev:'المستغلة فقط', all_need_q:'اكتب 3 أحرف على الأقل ثم اضغط بحث للبحث في كل السنوات.', all_prog:(a,b,n)=>`جارٍ البحث: ${a} من ${b} شهر · ${n} نتيجة`, all_none:'فهرس المستودع لم يُبنَ بعد. شغّل: python tools/build_index.py', all_ph:'ابحث برقم الثغرة أو الشركة أو المنتج أو كلمة', sev_all:'كل درجات الخطورة',
  not_kev:'لا يوجد استغلال معروف', t_notkev_v:'غير مدرجة', t_notkev_s:'لم يُسجَّل استغلال حتى الآن', t_pub:'تاريخ النشر', 
  prio:{now:'فوراً', week:'هذا الأسبوع', month:'خلال 30 يوماً', plan:'ضمن الصيانة الدورية'}, prio_from:'الأولوية قاعدة ثابتة من موقع ثغرة: الثغرة المستغلة أو التي احتمال استغلالها (EPSS) 50% أو أكثر = فوراً. درجة CVSS 9 أو أكثر، أو EPSS 10% أو أكثر، أو هجوم عن بعد بدون تسجيل دخول = هذا الأسبوع. درجة CVSS 7 أو أكثر = خلال 30 يوماً.',
  imp_h:'التأثير المتوقع المبدئي عند تطبيق التحديث', imp_from:'التأثير المتوقع المبدئي تقدير أولي من موقع ثغرة حسب نوع المنتج، وليس من نص الشركة. تأكد منه في نشرة الشركة المصنّعة قبل تحديد الموعد.', imp_restart:'إعادة التشغيل', imp_down:'مدة التوقف', imp_win:'الوقت المقترح', imp_vendor:'نص الشركة عن هذه الثغرة يذكر إعادة تشغيل.',
  imp:{net:['إعادة تشغيل الجهاز في أغلب تحديثات النظام (Firmware)','من 10 إلى 30 دقيقة لكل جهاز تقريباً. وقريب من الصفر إذا كان الجهاز ضمن زوج HA ويُحدَّث كل جهاز لوحده','خارج وقت الدوام، ضمن نافذة تغيير معتمدة'],
    virt:['إعادة تشغيل الخادم المضيف في ESXi، وإعادة تشغيل الخدمة في vCenter','من 20 إلى 40 دقيقة لكل خادم مضيف تقريباً. الأنظمة تبقى تعمل إذا نُقلت الأجهزة الافتراضية أولاً','خادم مضيف واحد في كل مرة، خارج وقت الدوام'],
    os:['إعادة تشغيل في أغلب الحالات','من 10 إلى 20 دقيقة لكل خادم تقريباً. الأنظمة العنقودية (Cluster) تُحدَّث خادماً بعد خادم','نافذة التحديثات الشهرية، أو نافذة طارئة إذا كانت الثغرة مستغلة'],
    app:['إعادة تشغيل الخدمة في أغلب الحالات','انقطاع من 5 إلى 30 دقيقة تقريباً على مستخدمي هذا النظام','خارج وقت الدوام. خذ نسخة احتياطية أو Snapshot قبل التحديث'],
    client:['إعادة تشغيل البرنامج فقط','لا يوجد توقف للخدمة. المستخدم يعيد فتح البرنامج','في أي وقت، عن طريق نظام إدارة الأجهزة'],
    lib:['لا تحتاج إعادة تشغيل بنفسها. الأنظمة التي تستخدمها تحتاج إعادة بناء ونشر','يعتمد على طريقة النشر في كل نظام','مع الإصدار القادم، أو إصدار طارئ إذا كانت الثغرة مستغلة'],
    unknown:['لا يمكن تحديده من نوع المنتج','راجع نشرة الشركة المصنّعة','اتفق على نافذة التغيير بعد قراءة النشرة']},
  rep_btn:'تقرير للإدارة',
  my_h:'منتجاتي', my_p:'اختر المنتجات الموجودة عندك، لتظهر لك الثغرات التي تخصها فقط، مع تقرير جاهز تعرضه على الإدارة. قائمتك تبقى محفوظة في متصفحك فقط.', my_pick:'اختر منتجاتك', my_ph:'اكتب اسم الشركة أو المنتج بالإنجليزية، مثل fortinet أو exchange', my_sel:'منتجاتك', my_none_sel:'لم تختر شيئاً بعد.', my_allof:v=>`كل منتجات ${v}`, my_allp:'كل المنتجات', my_period:'الفترة', my_p12:'المنشورة خلال آخر 12 شهراً', my_p24:'المنشورة خلال آخر 24 شهراً', my_tot:'ثغرات تخص منتجاتك', my_kev:'مستغلة فعلياً', my_crit:'حرجة', my_high:'عالية', my_empty:'لا توجد ثغرات لمنتجاتك في هذه الفترة.', my_start:'أضف منتجاً واحداً على الأقل لعرض ثغراته.', my_clear:'حذف الكل', my_vendors:'الشركات', my_products:'المنتجات', my_nores:'لا توجد شركة أو منتج بهذا الاسم.',
  rep_h:'تقرير معالجة الثغرات', rep_scope_my:(p,m)=>`النطاق: ${p}. الثغرات المنشورة خلال آخر ${m} شهراً.`, rep_scope_all:p=>`النطاق: ${p}. كل الثغرات المنشورة.`, my_pall:'كل السنوات', my_p60:'المنشورة خلال آخر 5 سنوات', rep_scope_one:'النطاق: ثغرة واحدة.', rep_date:'تاريخ التقرير', rep_for:'مُعدّ لـ', rep_org_ph:'اسم الجهة أو الإدارة', rep_print:'طباعة أو حفظ PDF', rep_back:'→ رجوع',
  rep_t_total:'عدد البنود في التقرير', rep_t_now:'فوراً', rep_t_week:'هذا الأسبوع', rep_t_restart:'تحتاج إعادة تشغيل أو توقف', rep_sum:'ملخص للإدارة',
  rep_s1:(n,k)=>`عدد الثغرات التي تخص المنتجات في النطاق: ${n}. منها ${k} يستغلها المهاجمون حالياً.`, rep_s2:(a,b)=>`${a} تحتاج إجراءً فورياً، و${b} خلال أسبوع.`, rep_s3:n=>`${n} من التحديثات يُتوقع أن تحتاج إعادة تشغيل أو توقفاً قصيراً، لذلك تحتاج نافذة صيانة معتمدة.`, rep_s4:'القرار المطلوب: اعتماد نوافذ الصيانة في الجدول، وتحديد مسؤول عن كل بند.', rep_top:(a,b)=>`التقرير يعرض أعلى ${a} بنداً في الأولوية من أصل ${b}.`,
  rep_c_cve:'الثغرة والمنتج', rep_c_sev:'الخطورة', rep_c_prio:'الأولوية', rep_c_act:'الإجراء المطلوب', rep_c_imp:'التأثير المتوقع المبدئي', rep_upd:'التحديث إلى', rep_adv:'اتبع نشرة الشركة المصنّعة', rep_notes:'كيف تقرأ هذا التقرير', rep_empty:'لا يوجد ما يُعرض. أضف منتجاتك في صفحة منتجاتي أولاً.', rep_building:(a,b)=>`جارٍ إعداد التقرير · ${a} من ${b}`, rep_interim:'قبل تطبيق التحديث',
  sx_h:'الإحصائيات', sx_p:'أرقام من كل الثغرات المنشورة.', sx_prod:'أكثر المنتجات ثغرات', sx_vend:'أكثر الشركات ثغرات', sx_year:'الثغرات المنشورة في كل سنة', sx_kvend:'أكثر الشركات في الثغرات المستغلة', sx_kprod:'أكثر المنتجات في الثغرات المستغلة', sx_t_total:'ثغرة في المستودع', sx_t_kev:'مستغلة فعلياً', sx_t_this:y=>`منشورة في ${y}`,
  sev:{CRITICAL:'حرجة',HIGH:'عالية',MEDIUM:'متوسطة',LOW:'منخفضة'},
}};

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => /^https?:\/\//i.test(u) ? esc(u) : '#';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SEV = {CRITICAL:'var(--crit)', HIGH:'var(--high)', MEDIUM:'var(--med)', LOW:'var(--low)'};
const S = {lang: localStorage.getItem('thaghra.lang') || 'en', filter:'all', q:'', sort:'new', shown:12, data:null, live:{}, fail:{}, extra:{}, brief:[], exSet:new Set(), kev:null,
  all:{y:null, m:null, q:'', sev:'all', kev:false, shown:50}, my:(() => { try { return JSON.parse(localStorage.getItem('thaghra.my') || '[]'); } catch (e) { return []; } })(), mySet:new Set(), myN:0, myShown:50};
const t = k => T[S.lang][k];
const fmtDate = d => { if (!d) return t('na'); const x = new Date(d + 'T00:00:00Z'); return isNaN(x) ? d : x.toLocaleDateString(S.lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'}); };
const daysTo = d => { if (!d) return null; const now = new Date(); const a = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()); return Math.round((Date.parse(d + 'T00:00:00Z') - a) / 864e5); };
const dueText = d => { const n = daysTo(d); if (n === null) return t('na'); return n < 0 ? t('overdue')(-n) : n === 0 ? t('today') : t('left')(n); };
const title = it => it.title || it.name || (it.vendor ? prod(it) : it.id);
const hasFix = it => it.fixed.length > 0 || (it.solutions || []).length > 0;
const pct = p => Math.min(99, Math.floor(p * 100));
const prod = it => !it.vendor ? it.product : it.product.toLowerCase().startsWith(it.vendor.toLowerCase()) ? it.product : it.vendor + ' ' + it.product;
const vec = it => (it.cvss && it.cvss.vector) || '';
const has = (it, re) => re.test(vec(it));
const FILTERS = {
  all: () => true,
  kev: it => !!it.kev,
  ex: it => S.exSet.has(it.id),
  critical: it => it.cvss && it.cvss.severity === 'CRITICAL',
  noauth: it => has(it, /AV:N/) && has(it, /PR:N/),
  fix: hasFix,
  nca: it => (it.nca || []).length > 0,
};
const ICON = {
  all:'<path d="M4 6h16M4 12h16M4 18h16"/>', kev:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>', ex:'<path d="M8 6l-5 6 5 6M16 6l5 6-5 6M13 4l-2 16"/>', critical:'<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
  due:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', noauth:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7-2.6"/>',
  fix:'<path d="M5 12l5 5 9-10"/>', nca:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
};
const svg = (p, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

const when = it => (it.kev ? it.kev.added : it.published) || '';
function items() {
  const q = S.q.trim().toLowerCase();
  let a = S.data.items.concat(S.brief).filter(FILTERS[S.filter]);
  if (q) a = a.filter(it => [it.id, it.vendor, it.product, title(it), it.name].join(' ').toLowerCase().includes(q));
  const by = {
    new: (x, y) => when(y).localeCompare(when(x)),
    cvss: (x, y) => ((y.cvss && y.cvss.score) || 0) - ((x.cvss && x.cvss.score) || 0),
    epss: (x, y) => ((y.epss && y.epss.score) || 0) - ((x.epss && x.epss.score) || 0),
    due: (x, y) => (x.kev.due || '9').localeCompare(y.kev.due || '9'),
  };
  return a.slice().sort(by[S.sort]);
}

function card(it, i) {
  const sv = it.cvss ? it.cvss.severity : '';
  return `<a class="card" href="#/cve/${esc(it.id)}" style="--i:${Math.min(i, 12)};${sv ? `--sev:${SEV[sv]}` : ''}">
    <div>
      <div class="l1"><span class="cid">${esc(it.id)}</span>${sv ? `<span class="chip sev">${esc(t('sev')[sv])}</span>` : ''}<span class="chip">${esc(it.vendor)}</span></div>
      <h3 class="src">${esc(title(it))}</h3>
      <p class="src">${esc(it.summary || it.description)}</p>
      <div class="meta">
        ${it.kev ? `<span class="chip red">${esc(t('exploited'))}</span>` : ''}
        ${S.exSet.has(it.id) ? `<span class="chip dark">${esc(t('ex_chip'))}</span>` : ''}
        ${it.kev ? `<span class="chip ${hasFix(it) ? 'ok' : ''}">${hasFix(it) ? svg(ICON.fix, 13) + esc(t('fix_yes')) : esc(t('fix_no'))}</span>` : ''}
        ${it.kev && it.kev.ransomware === 'Known' ? `<span class="chip dark">${esc(t('ransom'))}</span>` : ''}
        ${(it.nca || []).length ? `<span class="chip nca">${esc(t('nca_chip'))}</span>` : ''}
        <span class="chip">${it.kev ? esc(t('added')) + ' ' : ''}${esc(fmtDate(when(it)))}</span>
      </div>
    </div>
    <div class="side">
      <div class="score">${it.cvss ? it.cvss.score.toFixed(1) : '–'}<small>CVSS${it.epss ? ` · EPSS ${(it.epss.score * 100).toFixed(it.epss.score < .1 ? 1 : 0)}%` : ''}</small></div>
      <span class="go">${esc(t('view'))}</span>
    </div></a>`;
}

function listHTML() {
  const a = items();
  if (!a.length) return `<div class="empty">${esc(t('empty'))}</div>`;
  const cut = a.slice(0, S.shown);
  return `<div class="cards">${cut.map(card).join('')}</div>${a.length > cut.length ? `<div class="more"><button class="btn ghost" id="more" type="button">${esc(t('more'))} (${a.length - cut.length})</button></div>` : ''}`;
}
function listHead() { const a = items(); return esc(t('showing')(Math.min(S.shown, a.length), a.length)); }

function home() {
  const d = S.data, st = d.stats, all = d.items.concat(S.brief);
  const vendors = [...new Set(all.map(x => x.vendor))].slice(0, 5);
  return `
<section class="hero">
  <div class="rings"><i></i><i></i><i></i><i></i><b></b><s style="left:22%;top:30%"></s><s style="left:76%;top:22%;animation-delay:1.2s"></s><s style="left:68%;top:72%;animation-delay:2.1s"></s><s style="left:14%;top:68%;animation-delay:.6s"></s></div>
  <div class="wrap">
    <span class="eyebrow"><span class="dot"></span>${esc(t('eyebrow'))} <span class="mono">${esc(d.generated)}</span></span>
    <h1>${t('h1')}</h1>
    <p>${esc(t('sub'))}</p>
    <form class="search" id="search" role="search">
      ${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 20)}
      <input id="q" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(t('search_ph'))}" value="${esc(S.q)}" aria-label="${esc(t('search_ph'))}">
      <button class="btn" type="submit">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 16)}<span>${esc(t('search_btn'))}</span></button>
    </form>
    <div class="hints">${vendors.map(v => `<button type="button" data-hint="${esc(v)}">${esc(v)}</button>`).join('')}</div>
  </div>
</section>
<section class="stats"><div class="wrap stats-in">
  <div class="stat"><b data-count="${st.kev_total}">0</b><span>${esc(t('st_total'))}</span></div>
  <div class="stat"><b data-count="${st.added_month}">0</b><span>${esc(t('st_month'))}</span></div>
  <div class="stat"><b data-count="${st.added_year}">0</b><span>${esc(t('st_year'))}</span></div>
  <div class="stat"><b data-count="${st.ransomware}">0</b><span>${esc(t('st_ransom'))}</span></div>
</div></section>
<section class="sec" id="latest"><div class="wrap">
  <div class="sec-h" data-rv><h2>${esc(t('latest_h'))}</h2><p>${esc(t('latest_p'))}</p></div>
  <div class="board">
    <div class="tabs" role="tablist">${Object.keys(FILTERS).map(k => `<button class="tab" role="tab" type="button" data-f="${k}" aria-selected="${S.filter === k}"><span class="ic">${svg(ICON[k])}</span>${esc(t('f_' + k))}<span class="n">${all.filter(FILTERS[k]).length}</span></button>`).join('')}</div>
    <div>
      <div class="list-h"><span id="count">${listHead()}</span>
        <select id="sort" aria-label="Sort">${['new', 'cvss', 'epss'].map(k => `<option value="${k}" ${S.sort === k ? 'selected' : ''}>${esc(t('sort_' + k))}</option>`).join('')}</select></div>
      <div id="list">${listHTML()}</div>
      <div class="more"><a class="btn ghost" href="#/all">${esc(t('home_all'))}</a></div>
    </div>
  </div>
</div></section>
<section class="sec band" id="how"><div class="wrap">
  <div class="sec-h" data-rv><h2>${esc(t('how_h'))}</h2><p>${esc(t('how_p'))}</p></div>
  <div class="steps">${[1, 2, 3].map(n => `<div class="step" data-rv style="transition-delay:${n * 80}ms"><span class="num">0${n}</span><h3>${esc(t('s' + n + '_h'))}</h3><p>${esc(t('s' + n + '_p'))}</p></div>`).join('')}</div>
</div></section>`;
}

const ECC = {
  '2-10-3-3': ['Vulnerabilities remediation based on their classification and the associated cyber risks.', 'معالجة الثغرات حسب تصنيفها والمخاطر المرتبطة بها.'],
  '2-10-3-4': ['Patch management to remediate vulnerabilities, verified in a non-production environment before being applied.', 'إدارة التحديثات والإصلاحات لمعالجة الثغرات، مع التحقق منها في بيئة غير الإنتاج قبل تطبيقها.'],
  '2-10-3-5': ['Communication and subscription with trusted resources for new and up-to-date vulnerabilities.', 'الاشتراك والتواصل مع مصادر موثوقة لمعرفة الثغرات الجديدة.'],
  '2-5-3-1': ['Logical or physical isolation and segmentation of network segments, using firewall and defense-in-depth.', 'العزل والتقسيم المنطقي أو المادي لأجزاء الشبكة باستخدام جدار الحماية.'],
  '2-5-3-5': ['Restricting and managing network services, protocols, and ports.', 'تقييد وإدارة خدمات وبروتوكولات ومنافذ الشبكة.'],
  '2-2-3-2': ['Multi-factor authentication for remote access and for privileged accounts.', 'التحقق متعدد العناصر للدخول عن بعد وللحسابات ذات الصلاحيات العالية.'],
  '2-2-3-4': ['Privileged access management.', 'إدارة الصلاحيات الهامة والحساسة.'],
  '2-12-3-4': ['Continuous monitoring of cybersecurity event logs.', 'المراقبة المستمرة لسجلات أحداث الأمن السيبراني.'],
  '2-13-3-3': ['Reporting cybersecurity incidents to the NCA.', 'إبلاغ الهيئة عن حوادث الأمن السيبراني.'],
};
const ECC_OF = {patch: ['2-10-3-4', '2-10-3-3'], vendor: ['2-10-3-5'], g_net: ['2-5-3-1', '2-5-3-5'], g_adj: ['2-5-3-1'], g_noauth: ['2-5-3-5'], g_auth: ['2-2-3-2', '2-2-3-4'], g_hunt: ['2-12-3-4', '2-13-3-3']};
const ECC_URL = 'https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/';
const eccChips = ids => `<div class="eccs">${ids.map(i => `<span class="ecc" title="${esc(ECC[i][S.lang === 'ar' ? 1 : 0])}">ECC ${i}</span>`).join('')}</div>`;
function guidance(it) {
  const g = [];
  if (has(it, /AV:N/)) g.push('g_net');
  if (has(it, /AV:A/)) g.push('g_adj');
  if (has(it, /AV:[LP]/)) g.push('g_local');
  if (has(it, /PR:N/) && has(it, /AV:N/)) g.push('g_noauth');
  if (has(it, /PR:[LH]/)) g.push('g_auth');
  if (has(it, /UI:[RPA]/)) g.push('g_ui');
  if (it.kev) g.push('g_hunt');
  return g;
}

function detail(id) {
  const all = S.data.items, i = all.findIndex(x => x.id === id), it = findItem(id);
  if (!it && S.fail[id]) return `<section class="detail"><div class="wrap"><div class="empty">${esc(t('err_net'))}<div class="more"><button class="btn" type="button" data-retry="${esc(id)}">${esc(t('retry'))}</button></div></div></div></section>`;
  if (!it && S.live[id] !== false) return `<section class="detail"><div class="wrap">${empty(t('loading'))}</div></section>`;
  if (!it) return `<section class="detail"><div class="wrap"><div class="empty">${esc(t('notfound'))}<div class="more"><a class="btn" href="#/">${esc(t('back'))}</a></div></div></div></section>`;
  const sv = it.cvss ? it.cvss.severity : '', sevc = sv ? SEV[sv] : 'var(--ink)';
  const kev = it.kev, n = kev ? daysTo(kev.due) : null, adv = it.vendor_advisories || [];
  const sol = it.solutions || [], wk = (it.workarounds || []).filter(x => !/^(none|n\/a|no workaround)/i.test(x.trim())), wkNone = (it.workarounds || []).length > 0 && !wk.length;
  const gl = guidance(it), gEcc = [...new Set(gl.flatMap(k => ECC_OF[k] || []))];
  const eccAll = [...new Set([...ECC_OF.patch, ...ECC_OF.vendor, ...gEcc])];
  const nca = it.nca || [], ar = S.lang === 'ar';
  const ncaPanel = `<div class="panel ncap"><h2>${svg(ICON.nca)}${esc(t('nca_h'))}</h2><div class="body">${nca.length ? `<div class="from">${esc(t('nca_exact'))}</div>` + nca.map(a => `<div class="ncaa"><div class="l1"><b>${esc(ar ? a.title_ar : a.title_en)}</b>${a.severity ? `<span class="chip sev" style="--sev:${SEV[a.severity] || 'var(--ink2)'}">${esc(t('sev')[a.severity] || a.severity)}</span>` : ''}</div><div class="meta2">${esc(t('nca_no'))}: <span class="mono">${esc(a.number)}</span> · ${esc(fmtDate(a.date))}</div><p ${ar ? 'dir="rtl"' : 'class="src"'}>${esc(ar ? a.body_ar : a.body_en)}</p><p ${ar ? 'dir="rtl"' : 'class="src"'}>${esc(ar ? a.advice_ar : a.advice_en)}</p>${(a.urls || []).length ? `<div class="refs" style="margin-top:8px">${a.urls.slice(0, 3).map(u => `<a href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a>`).join('')}</div>` : ''}<a class="btn ghost" href="https://nca.gov.sa/${ar ? 'ar' : 'en'}/cert/${encodeURIComponent(a.id)}/" target="_blank" rel="noopener noreferrer">${esc(t('nca_open'))} ↗</a></div>`).join('') : `<p class="note" style="margin:0">${esc(t('nca_none'))}</p>`}</div></div>`;
  const eccPanel = `<div class="panel"><h2>${esc(t('ecc_h'))}<small>ECC-2:2024</small></h2><div class="body"><div class="from">${esc(t('ecc_from'))}</div><dl class="eccl">${eccAll.map(i => `<dt class="mono">${i}</dt><dd>${esc(ECC[i][ar ? 1 : 0])}</dd>`).join('')}</dl><a class="btn ghost" style="margin-top:14px" href="${ECC_URL}" target="_blank" rel="noopener noreferrer">ECC · nca.gov.sa ↗</a></div></div>`;
  let step = 0; const num = () => ++step;
  const steps = [];
  steps.push(`<div class="mstep"><span class="n">${num()}</span><div><h3>${esc(t('m_patch'))}</h3>${it.fixed.length ? `<div class="fixes">${it.fixed.map(f => `<span class="fix">${esc(f)}</span>`).join('')}</div>` : `<p>${esc(sol.length ? t('m_patch_sol') : t('m_patch_none'))}</p>`}${eccChips(ECC_OF.patch)}</div></div>`);
  steps.push(`<div class="mstep"><span class="n">${num()}</span><div><h3>${esc(t('m_vendor'))}</h3>${sol.map(x => `<div class="quote src"><b>${esc(t('m_sol'))}:</b> ${esc(x)}</div>`).join('')}${wk.map(x => `<div class="quote src"><b>${esc(t('m_wk'))}:</b> ${esc(x)}</div>`).join('')}${wkNone ? `<p>${esc(t('m_wk_none'))}</p>` : ''}${!sol.length && !wk.length && !wkNone ? `<p>${esc(t('m_vendor_none'))}</p>` : ''}${adv.length ? `<div class="fixes">${adv.map(u => `<a class="btn ghost" href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${esc(t('open_adv'))} ↗</a>`).join('')}</div>` : ''}${eccChips(ECC_OF.vendor)}</div></div>`);
  steps.push(`<div class="mstep"><span class="n">${num()}</span><div><h3>${esc(t('m_interim'))}</h3><div class="from">${esc(t('m_interim_from'))}</div><ul>${gl.map(k => `<li>${esc(t(k))}</li>`).join('')}</ul>${eccChips(gEcc)}</div></div>`);
  const ss = it.ssvc || {};
  return `<section class="detail"><div class="wrap">
  <div class="crumb"><a href="#/">${esc(t('crumb'))}</a><span>/</span><span class="mono">${esc(it.id)}</span></div>
  <div class="d-head" style="--sev:${sevc}">
    <div>
      <div class="d-chips">${kev ? `<span class="chip red">${esc(t('exploited'))}</span>` : `<span class="chip">${esc(t('not_kev'))}</span>`}${sv ? `<span class="chip sev">${esc(t('sev')[sv])}</span>` : ''}${prioChip(it)}${kev && kev.ransomware === 'Known' ? `<span class="chip dark">${esc(t('ransom'))}</span>` : ''}<span class="chip ${hasFix(it) ? 'ok' : ''}">${esc(hasFix(it) ? t('fix_yes') : t('fix_no'))}</span></div>
      <h1 class="src"><span class="cid">${esc(it.id)}</span><br>${esc(title(it))}</h1>
      <p class="src">${esc(it.description || it.summary)}</p>
      ${S.lang === 'ar' ? `<div class="note">${esc(t('src_note'))}</div>` : ''}
    </div>
    <div class="d-actions">
      ${adv[0] ? `<a class="btn" href="${safeUrl(adv[0])}" target="_blank" rel="noopener noreferrer">${esc(t('open_adv'))} ↗</a>` : ''}
      <a class="btn ghost" href="#/report/${esc(it.id)}">${esc(t('rep_btn'))}</a>
    </div>
  </div>
  <div class="triage">
    ${kev ? `<div class="tile" style="--sev:var(--red2)"><small>${esc(t('t_expl'))}</small><b>${esc(t('t_expl_v'))}</b><span>${esc(t('t_expl_s')(fmtDate(kev.added)))}</span></div>` : `<div class="tile"><small>${esc(t('t_expl'))}</small><b>${esc(t('t_notkev_v'))}</b><span>${esc(t('t_notkev_s'))}</span></div>`}
    <div class="tile" style="--sev:${sevc}"><small>${esc(t('t_cvss'))}${it.cvss ? ' ' + esc(it.cvss.version) : ''}</small><b>${it.cvss ? it.cvss.score.toFixed(1) : '–'}</b><span>${it.cvss ? esc(t('sev')[sv] || sv) : esc(t('no_score'))}</span><div class="meter"><i data-w="${it.cvss ? it.cvss.score * 10 : 0}"></i></div></div>
    <div class="tile" style="--sev:var(--ink)"><small>${esc(t('t_epss'))}</small><b>${it.epss ? (it.epss.score * 100).toFixed(it.epss.score < .1 ? 2 : 1) + '%' : '–'}</b><span>${it.epss ? esc(t('t_epss_s')(pct(it.epss.percentile))) : esc(t('no_score'))}</span><div class="meter"><i data-w="${it.epss ? pct(it.epss.percentile) : 0}"></i></div></div>
    <div class="tile" style="--sev:var(--ink)"><small>${esc(t('t_pub'))}</small><b style="font-size:20px">${esc(fmtDate(it.published))}</b><span>${esc(it.assigner || '')}</span></div>
  </div>
  <div class="d-grid">
    <div>
      <div class="panel mit"><h2>${svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>')}${esc(t('mit_h'))}<small>${esc(t('mit_s'))}</small></h2><div class="body">${steps.join('')}</div></div>
      ${impactPanel(it)}
      <div class="panel"><h2>${esc(t('aff_h'))}</h2><div class="body">${it.affected.length ? `<table class="src"><thead><tr><th>${esc(t('aff_p'))}</th><th>${esc(t('aff_r'))}</th><th>${esc(t('aff_f'))}</th></tr></thead><tbody>${it.affected.map(a => `<tr><td>${esc(a.product)}</td><td class="mono">${esc(a.range)}</td><td>${a.fixed ? `<span class="fix">${esc(a.fixed)}</span>` : '–'}</td></tr>`).join('')}</tbody></table>` : `<p class="note" style="margin:0">${esc(t('aff_none'))}</p>`}</div></div>
    </div>
    <div>
      ${ncaPanel}
      <div id="xtra"></div>
      <div class="panel"><h2>${esc(t('facts_h'))}</h2><div class="body"><dl class="kv">
        <dt>${esc(t('k_vendor'))}</dt><dd>${esc(it.vendor)}</dd><dt>${esc(t('k_product'))}</dt><dd>${esc(it.product)}</dd>
        <dt>${esc(t('k_pub'))}</dt><dd>${esc(fmtDate(it.published))}</dd><dt>${esc(t('k_upd'))}</dt><dd>${esc(fmtDate(it.updated))}</dd>
        ${kev ? `<dt>${esc(t('k_added'))}</dt><dd>${esc(fmtDate(kev.added))}</dd>
        <dt>${esc(t('k_ransom'))}</dt><dd>${esc(kev.ransomware === 'Known' ? t('known') : t('unknown'))}</dd>` : ''}
        ${it.assigner ? `<dt>${esc(t('k_cna'))}</dt><dd>${esc(it.assigner)}</dd>` : ''}
        ${vec(it) ? `<dt>${esc(t('k_vector'))}</dt><dd class="mono" style="font-size:11.5px;font-weight:500">${esc(vec(it))}</dd>` : ''}
      </dl></div></div>
      ${Object.keys(ss).length ? `<div class="panel"><h2>${esc(t('ssvc_h'))}</h2><div class="body"><dl class="kv"><dt>${esc(t('ssvc_e'))}</dt><dd>${esc(ss.Exploitation || '–')}</dd><dt>${esc(t('ssvc_a'))}</dt><dd>${esc(ss.Automatable || '–')}</dd><dt>${esc(t('ssvc_t'))}</dt><dd>${esc(ss['Technical Impact'] || '–')}</dd></dl></div></div>` : ''}
      ${eccPanel}
      ${it.cwe.length ? `<div class="panel"><h2>${esc(t('cwe_h'))}</h2><div class="body src">${it.cwe.map(c => `<div><a class="cid" href="https://cwe.mitre.org/data/definitions/${esc(c.id.replace('CWE-', ''))}.html" target="_blank" rel="noopener noreferrer">${esc(c.id)}</a> ${esc(c.name)}</div>`).join('')}</div></div>` : ''}
      ${it.references.length ? `<div class="panel"><h2>${esc(t('refs_h'))}</h2><div class="body refs">${it.references.map(r => `<a href="${safeUrl(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.url)}</a>`).join('')}</div></div>` : ''}
    </div>
  </div>
  <div class="pager">${i < 0 ? '' : i > 0 ? `<a class="btn ghost" href="#/cve/${esc(all[i - 1].id)}">${esc(t('prev'))} <span class="mono">${esc(all[i - 1].id)}</span></a>` : '<span></span>'}${i >= 0 && i < all.length - 1 ? `<a class="btn ghost" href="#/cve/${esc(all[i + 1].id)}"><span class="mono">${esc(all[i + 1].id)}</span> ${esc(t('next'))}</a>` : ''}</div>
</div></section>`;
}

/* ---------- repository, my products, report, statistics ---------- */
const J = {};
const load = (k, url) => J[k] || (J[k] = fetch(url).then(r => r.ok ? r.json() : null).catch(() => null));
const loadMeta = () => load('meta', 'data/index/meta.json');
const monthUrl = (y, m) => `data/index/${y}/${m}.json`;
const loadMonth = (y, m, keep = true) => (keep ? load(y + '-' + m, monthUrl(y, m)) : fetch(monthUrl(y, m)).then(r => r.ok ? r.json() : null).catch(() => null)).then(x => x || []);
const loadKev = () => load('kev', 'data/kev.json').then(d => { if (d && !S.kev) { S.kev = {}; for (const v of d.vulnerabilities) S.kev[v.cveID] = v; } return S.kev || {}; });
const loadNca = () => load('nca', 'data/nca.json').then(d => d ? d.alerts : []);
const sevOf = s => s == null ? '' : s >= 9 ? 'CRITICAL' : s >= 7 ? 'HIGH' : s >= 4 ? 'MEDIUM' : 'LOW';
const nice = vp => { const [v, p = ''] = vp.split(':'); const a = v.replace(/_/g, ' '), b = p.replace(/_/g, ' '); return !b || b === '*' ? a : b.startsWith(a) ? b : a + ' ' + b; };
const num = n => Number(n).toLocaleString('en-US');
const empty = s => `<div class="empty">${esc(s)}</div>`;
const SEARCH = '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>';
const findItem = id => S.data.items.find(x => x.id === id) || S.live[id] || null;
const normUrl = u => String(u).trim().toLowerCase().replace(/[?#].*$/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');

function buildItem(id, rec, kevMap, alerts, ep) {
  const c = rec.containers || {}, cna = c.cna || {}, adps = c.adp || [], meta = rec.cveMetadata || {}, k = kevMap[id];
  const isEn = d => (d.lang || 'en').toLowerCase().startsWith('en');
  const en = a => { const x = (a || []).find(d => isEn(d) && d.value); return x ? x.value.trim() : ''; };
  const texts = a => (a || []).filter(d => isEn(d) && (d.value || '').trim()).map(d => d.value.trim().replace(/[ \t]+/g, ' '));
  const cvssFrom = ms => { for (const m of ms || []) for (const key of ['cvssV4_0', 'cvssV3_1', 'cvssV3_0', 'cvssV2_0']) { const x = m[key]; if (x && x.baseScore != null) return {version: x.version || key.slice(5).replace('_', '.'), score: +x.baseScore, severity: (x.baseSeverity || '').toUpperCase(), vector: x.vectorString || ''}; } return null; };
  let cv = cvssFrom(cna.metrics);
  if (!cv) for (const a of adps) { cv = cvssFrom(a.metrics); if (cv) break; }
  if (cv && !cv.severity) cv.severity = sevOf(cv.score);
  const rows = [], fixed = [];
  for (const a of cna.affected || []) {
    let name = [a.vendor, a.product].filter(x => x && x !== 'n/a').join(' ');
    if ((a.product || '').toLowerCase().startsWith((a.vendor || '~').toLowerCase())) name = a.product;
    for (const v of a.versions || []) {
      if (v.status !== 'affected') continue;
      const ver = v.version || '', fx = v.lessThan || '', le = v.lessThanOrEqual || ''; let rng, fix = '';
      if (fx && fx !== '*' && fx !== 'unspecified') { rng = ['0', 'unspecified', ''].includes(ver) ? `before ${fx}` : `${ver} before ${fx}`; fix = fx; }
      else if (le) rng = ['0', ''].includes(ver) ? `through ${le}` : `${ver} through ${le}`;
      else rng = ver;
      rows.push({product: name, range: rng, fixed: fix}); if (fix) fixed.push(name + ' ' + fix);
    }
  }
  const cwe = [];
  for (const p of cna.problemTypes || []) for (const d of p.descriptions || []) if (d.cweId) cwe.push({id: d.cweId, name: (d.description || '').replace(/^CWE-\d+:?\s*/, '').trim()});
  const refs = (cna.references || []).filter(r => r.url).map(r => ({url: r.url, tags: r.tags || []}));
  let ssvc = {};
  for (const a of adps) for (const m of a.metrics || []) { const o = m.other || {}; if (o.type === 'ssvc' && !Object.keys(ssvc).length) for (const opt of (o.content || {}).options || []) Object.assign(ssvc, opt); }
  const first = (cna.affected || [])[0] || {};
  const notes = k ? String(k.notes || '').split(/[;\s]+/).filter(u => /^https?:/.test(u) && !/nvd\.nist\.gov|cisa\.gov/.test(u)) : [];
  const adv = notes.length ? notes : refs.filter(r => r.tags.includes('vendor-advisory')).map(r => r.url).slice(0, 3);
  const e = ep && ep.data && ep.data[0];
  const it = {
    id, live: true, vendor: k ? k.vendorProject : (first.vendor && first.vendor !== 'n/a' ? first.vendor : ''), product: k ? k.product : (first.product && first.product !== 'n/a' ? first.product : ''),
    name: k ? k.vulnerabilityName : '', title: cna.title || '', summary: k ? k.shortDescription : '', description: en(cna.descriptions),
    published: (meta.datePublished || '').slice(0, 10), updated: (meta.dateUpdated || '').slice(0, 10), assigner: meta.assignerShortName || '',
    cvss: cv, cwe, ssvc, affected: rows.slice(0, 40), fixed: [...new Set(fixed)].slice(0, 20), solutions: texts(cna.solutions), workarounds: texts(cna.workarounds),
    kev: k ? {added: k.dateAdded, due: k.dueDate, ransomware: k.knownRansomwareCampaignUse || 'Unknown', action: String(k.requiredAction || '').replace(/[^\x20-\x7e]+/g, "'")} : null,
    vendor_advisories: adv, references: refs.slice(0, 12), epss: e ? {score: +e.epss, percentile: +e.percentile, date: e.date || ''} : null,
  };
  const mine = new Set([...adv, ...refs.map(r => r.url)].map(normUrl));
  it.nca = alerts.filter(a => (a.cves || []).includes(id) || (a.urls || []).some(u => mine.has(normUrl(u)))).slice(0, 4);
  return it;
}
async function ensureItem(id) {
  if (findItem(id) || S.live[id] === false || S.fail[id]) return;
  try {
    const [rec, kev, alerts, ep] = await Promise.all([
      fetch('https://cveawg.mitre.org/api/cve/' + encodeURIComponent(id)).then(r => r.ok ? r.json() : r.status === 404 ? false : null).catch(() => null),
      loadKev(), loadNca(),
      fetch('https://api.first.org/data/v1/epss?cve=' + encodeURIComponent(id)).then(r => r.ok ? r.json() : null).catch(() => null)]);
    if (rec === null) S.fail[id] = true; else S.live[id] = rec && rec.containers ? buildItem(id, rec, kev, alerts, ep) : false;
  } catch (err) { S.fail[id] = true; }
}
function rowItem(r) {
  const k = (S.kev || {})[r[0]], p = (r[4] || '').split('|')[0] || ':';
  return {id: r[0], vendor: k ? k.vendorProject : p.split(':')[0].replace(/_/g, ' '), product: k ? k.product : (p.split(':')[1] || '').replace(/_/g, ' '), name: k ? k.vulnerabilityName : '', title: '', summary: '', description: r[3],
    published: r[2], updated: '', assigner: '', cvss: r[1] != null ? {version: '', score: r[1], severity: sevOf(r[1]), vector: ''} : null, cwe: [], ssvc: {}, affected: [], fixed: [], solutions: [], workarounds: [],
    kev: k ? {added: k.dateAdded, due: k.dueDate, ransomware: k.knownRansomwareCampaignUse || 'Unknown', action: k.requiredAction || ''} : null, vendor_advisories: [], references: [], epss: null, nca: []};
}

function priority(it) {
  const s = it.cvss ? it.cvss.score : 0, e = it.epss ? it.epss.score : 0;
  if (it.kev || e >= .5) return 'now';
  if (s >= 9 || e >= .1 || (s >= 7 && has(it, /AV:N/) && has(it, /PR:N/))) return 'week';
  return s >= 7 ? 'month' : 'plan';
}
const PRIO_C = {now: 'var(--red2)', week: 'var(--high)', month: 'var(--med)', plan: 'var(--low)'};
const prioChip = it => { const p = priority(it); return `<span class="chip sev" style="--sev:${PRIO_C[p]}">${esc(t('prio')[p])}</span>`; };

const IMPACT_RE = [
  ['net', /forti|pan-os|globalprotect|sonicos|sonicwall|\bsma\b|ios[ _]xe|cisco ios|adaptive security|\basa\b|firepower|secure firewall|junos|big-ip|netscaler|citrix adc|gateway|firewall|router|switch|vpn|connect secure|policy secure|firmware|nx-os|routeros|access point|wireless|email security|\besg\b|appliance|camera|\bnas\b|\bdir-|archer|ubiquiti|mikrotik|zyxel|d-link|tp-link|draytek/],
  ['virt', /esxi|vcenter|vsphere|hyper-v|xenserver|proxmox|vmware/],
  ['client', /chrome|chromium|\bedge\b|firefox|safari|webkit|\boffice\b|\bword\b|\bexcel\b|outlook|acrobat|reader|zoom|teams|winrar|7-zip|flash player|internet explorer|thunderbird|vlc/],
  ['os', /windows|linux kernel|\bkernel\b|macos|mac os|\bios\b|ipados|android|red hat enterprise|ubuntu|debian|suse|win32k|\blinux\b/],
  ['lib', /log4j|struts|spring|openssl|library|plugin|\bsdk\b|framework|package|module|\bnpm\b|\.js\b|laravel|django|rails|react|langflow/],
  ['app', /exchange|sharepoint|confluence|jira|gitlab|jenkins|\bsap\b|weblogic|tomcat|apache|nginx|sql|mysql|postgres|wordpress|drupal|joomla|veeam|manageengine|zimbra|crushftp|moveit|server|manager|center|console|portal|\bcms\b|\berp\b|papercut|ivanti|sysaid|teamcity|coldfusion|commvault|backup|oracle|citrix|service|vbulletin|forum|webmail|roundcube|\bcrm\b|grafana|kibana|elasticsearch|redis|mongodb|nextcloud|owncloud|zabbix|nagios|splunk|cacti|craft|magento|web/],
];
function impact(it) {
  const s = (it.vendor + ' ' + it.product + ' ' + title(it)).toLowerCase();
  const hit = IMPACT_RE.find(x => x[1].test(s));
  const said = /\b(reboot|restart|reload)(s|ed|ing)?\b/i.test([...(it.solutions || []), ...(it.workarounds || []), it.description || ''].join(' '));
  const kind = hit ? hit[0] : 'unknown';
  return {kind, said, outage: said || ['net', 'virt', 'os', 'app'].includes(kind)};
}
const impactPanel = it => { const m = impact(it), x = t('imp')[m.kind];
  return `<div class="panel"><h2>${svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}${esc(t('imp_h'))}</h2><div class="body"><div class="from">${esc(t('imp_from'))}</div><dl class="kv imp"><dt>${esc(t('imp_restart'))}</dt><dd>${esc(x[0])}</dd><dt>${esc(t('imp_down'))}</dt><dd>${esc(x[1])}</dd><dt>${esc(t('imp_win'))}</dt><dd>${esc(x[2])}</dd></dl>${m.said ? `<p class="said">${esc(t('imp_vendor'))}</p>` : ''}</div></div>`; };

async function extras(id) {
  if (!S.extra[id]) {
    const [ex, gh] = await Promise.all([load('exploits', 'data/exploits.json'), fetch('https://api.github.com/advisories?cve_id=' + encodeURIComponent(id)).then(r => r.ok ? r.json() : []).catch(() => [])]);
    const pk = [];
    for (const a of Array.isArray(gh) ? gh : []) for (const v of a.vulnerabilities || []) if (v.package && v.package.name) pk.push({name: v.package.name, eco: v.package.ecosystem || '', range: v.vulnerable_version_range || '', fix: v.first_patched_version || ''});
    S.extra[id] = {ex: (ex || {})[id] || null, pk: pk.slice(0, 12)};
  }
  const box = $('#xtra'), x = S.extra[id]; if (!box || route().id !== id) return;
  const links = x.ex ? [x.ex.n ? ['Nuclei template', 'https://github.com/projectdiscovery/nuclei-templates/blob/main/' + x.ex.n] : null, ...(x.ex.m || []).map(m => ['Metasploit module', 'https://github.com/rapid7/metasploit-framework/blob/master' + (m[0] === '/' ? m : '/' + m)]), ...(x.ex.e || []).map(e => ['Exploit-DB ' + e, 'https://www.exploit-db.com/exploits/' + e])].filter(Boolean) : [];
  box.innerHTML = (links.length ? `<div class="panel"><h2>${svg(ICON.critical)}${esc(t('ex_h'))}</h2><div class="body"><p class="said" style="margin:0 0 10px">${esc(t('ex_from'))}</p><div class="refs">${links.map(l => `<a href="${safeUrl(l[1])}" target="_blank" rel="noopener noreferrer">${esc(l[0])} ↗</a>`).join('')}</div></div></div>` : '')
    + (x.pk.length ? `<div class="panel"><h2>${esc(t('gh_h'))}</h2><div class="body"><table class="src"><thead><tr><th>${esc(t('aff_p'))}</th><th>${esc(t('aff_r'))}</th><th>${esc(t('aff_f'))}</th></tr></thead><tbody>${x.pk.map(v => `<tr><td>${esc(v.name)}<br><span class="mut">${esc(v.eco)}</span></td><td class="mono">${esc(v.range)}</td><td>${v.fix ? `<span class="fix">${esc(v.fix)}</span>` : '–'}</td></tr>`).join('')}</tbody></table></div></div>` : '');
  const chips = $('.d-chips'); if (links.length && chips && !$('.exchip', chips)) chips.insertAdjacentHTML('beforeend', `<span class="chip dark exchip">${esc(t('ex_chip'))}</span>`);
}

function csvDown(name, rows) {
  const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
  const out = [['CVE', 'CVSS', 'Severity', 'Published', 'Product', 'Exploited', 'Summary'].join(',')].concat(rows.map(r => [r[0], r[1] ?? '', sevOf(r[1]) || '', r[2], nice((r[4] || '').split('|')[0]), S.kev && S.kev[r[0]] ? 'yes' : 'no', q(r[3])].map((v, i) => i === 6 ? v : q(v)).join(',')));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + out.join('\r\n')], {type: 'text/csv;charset=utf-8'})); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* All CVEs */
function rrow(r, mine) {
  const sv = sevOf(r[1]), k = S.kev && S.kev[r[0]], ps = r[4] ? r[4].split('|') : [];
  const p = (mine === true && ps.find(vp => S.mySet.has(vp) || S.mySet.has(vp.split(':')[0] + ':*'))) || ps[0] || '';
  return `<a class="rrow" href="#/cve/${esc(r[0])}" style="${sv ? `--sev:${SEV[sv]}` : ''}"><span class="cid">${esc(r[0])}</span><span class="rs">${r[1] != null ? r[1].toFixed(1) : '–'}</span><span class="rp">${p ? `<b class="cap">${esc(nice(p))}</b>` : ''}${k ? `<span class="chip red">${esc(t('exploited'))}</span>` : ''}<span class="src rd">${esc(r[3])}</span></span><span class="rdate">${esc(fmtDate(r[2]))}</span></a>`;
}
const lastMonth = yo => Object.keys(yo.months || {}).sort().pop() || '01';
const monthName = m => new Date(Date.UTC(2000, +m - 1, 1)).toLocaleDateString(S.lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', {month: 'long', timeZone: 'UTC'});
function allView() {
  const A = S.all;
  return `<section class="detail"><div class="wrap">
  <div class="sec-h"><h2>${esc(t('all_h'))}</h2><p id="all-sub">${esc(t('all_p'))}</p></div>
  <form class="search" id="asearch" role="search" style="margin-top:0">${svg(SEARCH, 20)}<input id="aq" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(t('all_ph'))}" value="${esc(A.q)}" aria-label="${esc(t('all_ph'))}"><button class="btn" type="submit">${svg(SEARCH, 16)}<span>${esc(t('search_btn'))}</span></button></form>
  <div class="tools"><select id="ay" aria-label="Year"></select><select id="am" aria-label="Month"></select>
    <select id="asev" aria-label="Severity">${['all', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(k => `<option value="${k}" ${A.sev === k ? 'selected' : ''}>${esc(k === 'all' ? t('sev_all') : t('sev')[k])}</option>`).join('')}</select>
    <label class="ck"><input type="checkbox" id="akev" ${A.kev ? 'checked' : ''}> ${esc(t('all_kev'))}</label></div>
  <div class="list-h"><span id="acount"></span><button class="btn ghost sm" id="acsv" type="button">${esc(t('csv'))}</button></div>
  <div id="alist">${empty(t('loading'))}</div>
  </div></section>`;
}
let allTok = 0;
async function allRun() {
  const tok = ++allTok, A = S.all, [meta] = await Promise.all([loadMeta(), loadKev()]);
  if (tok !== allTok || !$('#alist')) return;
  if (!meta) { $('#alist').innerHTML = empty(t('all_none')); return; }
  const years = meta.years.slice().sort((a, b) => b.year - a.year);
  if (A.y == null) { A.y = String(years[0].year); A.m = lastMonth(years[0]); }
  const yo = years.find(y => String(y.year) === A.y), months = yo ? Object.keys(yo.months).sort().reverse() : [];
  $('#all-sub').textContent = t('all_sub')(num(meta.total), meta.generated.slice(0, 10));
  $('#ay').innerHTML = `<option value="all">${esc(t('all_years'))}</option>` + years.map(y => `<option value="${y.year}">${y.year} (${num(y.count)})</option>`).join(''); $('#ay').value = A.y;
  $('#am').innerHTML = `<option value="all">${esc(t('all_months'))}</option>` + months.map(m => `<option value="${m}">${esc(monthName(m))} (${num(yo.months[m])})</option>`).join(''); $('#am').value = A.y === 'all' ? 'all' : A.m; $('#am').disabled = A.y === 'all';
  const q = A.q.trim().toLowerCase(), q2 = q.replace(/\s+/g, '_');
  let need = [];
  if (A.y === 'all') {
    if (q.length < 3 && !A.kev) { $('#acount').textContent = ''; $('#alist').innerHTML = empty(t('all_need_q')); return; }
    for (const y of years) for (const m of Object.keys(y.months).sort().reverse()) need.push([y.year, m]);
  } else need = (A.m === 'all' ? months : [A.m]).map(m => [A.y, m]);
  const ok = r => (!q || (r[0] + ' ' + r[3] + ' ' + r[4]).toLowerCase().includes(q) || r[4].includes(q2)) && (A.sev === 'all' || sevOf(r[1]) === A.sev) && (!A.kev || S.kev[r[0]]);
  let rows = [];
  for (let i = 0; i < need.length; i += 6) {
    const part = await Promise.all(need.slice(i, i + 6).map(n => loadMonth(n[0], n[1], A.y !== 'all')));
    if (tok !== allTok || !$('#alist')) return;
    for (const p of part) for (const r of p) if (ok(r)) rows.push(r);
    if (need.length > 12) $('#acount').textContent = t('all_prog')(Math.min(i + 6, need.length), need.length, num(rows.length));
  }
  A.rows = rows; allPaint();
}
function allPaint() {
  const A = S.all, rows = A.rows || [], cut = rows.slice(0, A.shown);
  $('#acount').textContent = t('showing')(num(cut.length), num(rows.length));
  $('#alist').innerHTML = rows.length ? `<div class="rrows">${cut.map(r => rrow(r)).join('')}</div>${rows.length > cut.length ? `<div class="more"><button class="btn ghost" id="amore" type="button">${esc(t('more'))} (${num(rows.length - cut.length)})</button></div>` : ''}` : empty(t('empty'));
}

/* My products */
const saveMy = () => localStorage.setItem('thaghra.my', JSON.stringify(S.my));
const myHit = r => { if (!r[4]) return false; for (const vp of r[4].split('|')) if (S.mySet.has(vp) || S.mySet.has(vp.split(':')[0] + ':*')) return true; return false; };
const rank = r => ((S.kev || {})[r[0]] ? 0 : r[1] >= 9 ? 1 : r[1] >= 7 ? 2 : 3);
async function myRows() {
  const [list] = await Promise.all([load('vendors', 'data/vendors.json'), loadKev()]);
  S.mySet = new Set(S.my);
  if (!list || !S.my.length) return [];
  const vs = [...new Set(S.my.map(x => x.split(':')[0]))], parts = await Promise.all(vs.map(v => { const n = list.findIndex(x => x[0] === v); return n < 0 ? [] : load('v' + n, 'data/v/' + n + '.json').then(r => r || []); }));
  let cut = '';
  if (S.myN) { const d = new Date(); d.setMonth(d.getMonth() - S.myN); cut = d.toISOString().slice(0, 10); }
  const seen = new Set(), rows = [];
  vs.forEach((v, k) => { for (const r of parts[k]) {
    if (r[2] < cut || seen.has(r[0])) continue;
    const hit = S.mySet.has(v + ':*') ? r[3].split('|')[0] : r[3].split('|').find(p => S.mySet.has(v + ':' + p));
    if (hit === undefined) continue;
    seen.add(r[0]); rows.push([r[0], r[1], r[2], '', v + ':' + hit]);
  } });
  return rows.sort((a, b) => rank(a) - rank(b) || b[2].localeCompare(a[2]) || (b[1] || 0) - (a[1] || 0));
}
function myView() {
  return `<section class="detail"><div class="wrap">
  <div class="sec-h"><h2>${esc(t('my_h'))}</h2><p>${esc(t('my_p'))}</p></div>
  <div class="panel"><h2>${esc(t('my_pick'))}</h2><div class="body mypick">
    <div><input id="vq" class="inp" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(t('my_ph'))}" aria-label="${esc(t('my_ph'))}"><div id="vres" class="pick"></div></div>
    <div><div class="from" style="margin:0 0 8px">${esc(t('my_sel'))}</div><div id="vsel" class="pick"></div></div>
  </div></div>
  <div class="tools"><select id="myn" aria-label="${esc(t('my_period'))}">${[[0, 'my_pall'], [12, 'my_p12'], [24, 'my_p24'], [60, 'my_p60']].map(x => `<option value="${x[0]}" ${S.myN === x[0] ? 'selected' : ''}>${esc(t(x[1]))}</option>`).join('')}</select>
    <button class="btn ghost" id="mycsv" type="button">${esc(t('csv'))}</button>
    <a class="btn" id="myrep" href="#/report">${svg('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>', 16)}${esc(t('rep_btn'))}</a></div>
  <div id="mysum"></div><div id="mylist">${empty(t('loading'))}</div>
  </div></section>`;
}
function mySel() {
  $('#vsel').innerHTML = S.my.length ? S.my.map(vp => `<span class="chip sel"><span class="cap">${esc(nice(vp))}</span>${vp.endsWith(':*') ? ` · ${esc(t('my_allp'))}` : ''}<button type="button" data-del="${esc(vp)}" aria-label="Remove">×</button></span>`).join('') + `<button type="button" class="pk ghost" data-clear="1">${esc(t('my_clear'))}</button>` : `<span class="note" style="margin:0">${esc(t('my_none_sel'))}</span>`;
}
let myTok = 0;
async function myRun() {
  const tok = ++myTok; mySel();
  if (!S.my.length) { $('#mysum').innerHTML = ''; $('#mylist').innerHTML = empty(t('my_start')); return; }
  const rows = await myRows();
  if (tok !== myTok || !$('#mylist')) return;
  S.myRowsCache = rows;
  const kev = rows.filter(r => S.kev[r[0]]).length, crit = rows.filter(r => r[1] >= 9).length, high = rows.filter(r => r[1] >= 7 && r[1] < 9).length;
  $('#mysum').innerHTML = `<div class="triage"><div class="tile"><small>${esc(t('my_tot'))}</small><b>${num(rows.length)}</b></div><div class="tile" style="--sev:var(--red2)"><small>${esc(t('my_kev'))}</small><b>${num(kev)}</b></div><div class="tile" style="--sev:var(--crit)"><small>${esc(t('my_crit'))}</small><b>${num(crit)}</b></div><div class="tile" style="--sev:var(--high)"><small>${esc(t('my_high'))}</small><b>${num(high)}</b></div></div>`;
  const cut = rows.slice(0, S.myShown);
  $('#mylist').innerHTML = rows.length ? `<div class="rrows">${cut.map(r => rrow(r, true)).join('')}</div>${rows.length > cut.length ? `<div class="more"><button class="btn ghost" id="mymore" type="button">${esc(t('more'))} (${num(rows.length - cut.length)})</button></div>` : ''}` : empty(t('my_empty'));
}
async function vendorSearch(q) {
  const box = $('#vres'); q = q.trim().toLowerCase().replace(/\s+/g, '_');
  if (q.length < 2) { box.innerHTML = ''; return; }
  const list = await load('vendors', 'data/vendors.json');
  if (!list || !$('#vres') || $('#vq').value.trim().toLowerCase().replace(/\s+/g, '_') !== q) return;
  const vs = list.filter(v => v[0].includes(q)).slice(0, 8), ps = [];
  for (const v of list) { for (const p of v[2]) if (p[0].includes(q)) ps.push([v[0] + ':' + p[0], p[1]]); }
  ps.sort((a, b) => b[1] - a[1]);
  box.innerHTML = (vs.length ? `<div class="from">${esc(t('my_vendors'))}</div>` + vs.map(v => `<button type="button" class="pk" data-v="${esc(v[0])}"><span class="cap">${esc(v[0].replace(/_/g, ' '))}</span><em>${num(v[1])}</em></button>`).join('') : '')
    + (ps.length ? `<div class="from">${esc(t('my_products'))}</div>` + ps.slice(0, 14).map(p => `<button type="button" class="pk" data-add="${esc(p[0])}"><span class="cap">${esc(nice(p[0]))}</span><em>${num(p[1])}</em></button>`).join('') : '')
    || `<span class="note" style="margin:0">${esc(t('my_nores'))}</span>`;
}
async function vendorOpen(v) {
  const list = await load('vendors', 'data/vendors.json'), row = (list || []).find(x => x[0] === v);
  if (!row || !$('#vres')) return;
  $('#vres').innerHTML = `<button type="button" class="pk strong" data-add="${esc(v)}:*"><span class="cap">${esc(t('my_allof')(v.replace(/_/g, ' ')))}</span><em>${num(row[1])}</em></button>` + row[2].map(p => `<button type="button" class="pk" data-add="${esc(v + ':' + p[0])}"><span class="cap">${esc(p[0].replace(/_/g, ' '))}</span><em>${num(p[1])}</em></button>`).join('');
}

/* Management report */
function reportView(id) {
  return `<section class="detail report"><div class="wrap">
  <div class="rbar noprint"><a class="btn ghost" href="${id ? '#/cve/' + esc(id) : '#/my'}">${esc(t('rep_back'))}</a><button class="btn" id="print" type="button">${svg('<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>', 16)}${esc(t('rep_print'))}</button></div>
  <div id="rbody">${empty(t('loading'))}</div></div></section>`;
}
let repTok = 0;
async function reportRun(id) {
  const tok = ++repTok; let list = [], total = 0;
  if (id) { await ensureItem(id); const it = findItem(id); list = it ? [it] : []; total = list.length; }
  else {
    const rows = await myRows(); total = rows.length; const top = rows.slice(0, 20);
    for (let i = 0; i < top.length; i += 4) {
      if (tok !== repTok || !$('#rbody')) return;
      $('#rbody').innerHTML = empty(t('rep_building')(Math.min(i + 4, top.length), top.length));
      await Promise.all(top.slice(i, i + 4).map(r => ensureItem(r[0])));
    }
    list = top.map(r => findItem(r[0]) || rowItem(r));
  }
  if (tok !== repTok || !$('#rbody')) return;
  if (!list.length) { $('#rbody').innerHTML = empty(t('rep_empty')); return; }
  const ord = {now: 0, week: 1, month: 2, plan: 3};
  list.sort((a, b) => ord[priority(a)] - ord[priority(b)] || ((b.cvss && b.cvss.score) || 0) - ((a.cvss && a.cvss.score) || 0));
  const c = k => list.filter(x => priority(x) === k).length, kev = list.filter(x => x.kev).length, out = list.filter(x => impact(x).outage).length;
  const today = new Date().toISOString().slice(0, 10), ar = S.lang === 'ar';
  const scope = id ? t('rep_scope_one') : (S.myN ? t('rep_scope_my') : t('rep_scope_all'))(S.my.map(x => nice(x).replace(/\b[a-z]/g, c => c.toUpperCase())).join(', '), S.myN);
  const act = it => (it.fixed.length ? `<b>${esc(t('rep_upd'))}:</b> <span class="mono">${esc(it.fixed.slice(0, 4).join(' · '))}${it.fixed.length > 4 ? ' …' : ''}</span>` : `<b>${esc(t('rep_adv'))}</b>`)
    + (it.vendor_advisories[0] ? `<br><a class="lnk" href="${safeUrl(it.vendor_advisories[0])}" target="_blank" rel="noopener noreferrer">${esc(normUrl(it.vendor_advisories[0]).split('/')[0])} ↗</a>` : '');
  const imp = it => { const m = impact(it), x = t('imp')[m.kind]; return `<b>${esc(x[0])}</b><br>${esc(x[1])}<br><span class="mut">${esc(t('imp_win'))}: ${esc(x[2])}</span>${m.said ? `<br><span class="said">${esc(t('imp_vendor'))}</span>` : ''}`; };
  const one = id && list[0];
  $('#rbody').innerHTML = `
  <div class="rhead"><div><small>Thaghra${ar ? ' · ثغرة' : ''}</small><h1>${esc(t('rep_h'))}</h1><p>${esc(scope)}</p></div>
    <div class="rmeta"><div><span>${esc(t('rep_date'))}</span><b>${esc(fmtDate(today))}</b></div><label><span>${esc(t('rep_for'))}</span><input id="rorg" type="text" value="${esc(localStorage.getItem('thaghra.org') || '')}" placeholder="${esc(t('rep_org_ph'))}"><b class="rorgp" id="rorgp">${esc(localStorage.getItem('thaghra.org') || '')}</b></label></div></div>
  <div class="triage"><div class="tile"><small>${esc(t('rep_t_total'))}</small><b>${num(list.length)}</b></div><div class="tile" style="--sev:var(--red2)"><small>${esc(t('rep_t_now'))}</small><b>${num(c('now'))}</b></div><div class="tile" style="--sev:var(--high)"><small>${esc(t('rep_t_week'))}</small><b>${num(c('week'))}</b></div><div class="tile"><small>${esc(t('rep_t_restart'))}</small><b>${num(out)}</b></div></div>
  <h2 class="rh">${esc(t('rep_sum'))}</h2>
  <ul class="rsum"><li>${esc(t('rep_s1')(list.length, kev))}</li><li>${esc(t('rep_s2')(c('now'), c('week')))}</li><li>${esc(t('rep_s3')(out))}</li><li>${esc(t('rep_s4'))}</li>${total > list.length ? `<li>${esc(t('rep_top')(list.length, num(total)))}</li>` : ''}</ul>
  <table class="rt"><colgroup><col style="width:20%"><col style="width:11%"><col style="width:11%"><col style="width:29%"><col style="width:29%"></colgroup><thead><tr><th>${esc(t('rep_c_cve'))}</th><th>${esc(t('rep_c_sev'))}</th><th>${esc(t('rep_c_prio'))}</th><th>${esc(t('rep_c_act'))}</th><th>${esc(t('rep_c_imp'))}</th></tr></thead><tbody>
  ${list.map(it => { const sv = it.cvss ? it.cvss.severity : ''; return `<tr><td><a class="cid" href="#/cve/${esc(it.id)}">${esc(it.id)}</a><br><b class="cap">${esc(it.vendor ? prod(it) : '')}</b>${it.kev ? `<br><span class="chip red">${esc(t('exploited'))}</span>` : ''}</td><td>${sv ? `<span class="chip sev" style="--sev:${SEV[sv]}">${esc(t('sev')[sv])}</span><br>` : ''}<span class="mut">CVSS ${it.cvss ? it.cvss.score.toFixed(1) : '–'}</span></td><td>${prioChip(it)}</td><td>${act(it)}</td><td>${imp(it)}</td></tr>`; }).join('')}
  </tbody></table>
  ${one ? `<h2 class="rh">${esc(t('rep_interim'))}</h2><ul class="rsum">${guidance(one).map(k => `<li>${esc(t(k))}</li>`).join('')}</ul>` : ''}
  <h2 class="rh">${esc(t('rep_notes'))}</h2>
  <ul class="rsum small"><li>${esc(t('prio_from'))}</li><li>${esc(t('imp_from'))}</li></ul>
  <div class="rsign">${['rep_sign1', 'rep_sign2', 'rep_sign3'].map(k => `<div><span>${esc(t(k))}</span><i></i><em>${esc(t('rep_sign_d'))}</em></div>`).join('')}</div>
  <div class="rfoot"><span>Thaghra${ar ? ' · ثغرة' : ''}</span><span>${esc(fmtDate(today))}</span></div>`;
}

/* About */
function aboutView() {
  const sec = (h, body) => `<div class="panel"><h2>${esc(t(h))}</h2><div class="body">${body}</div></div>`, p = k => `<p class="abp">${esc(t(k))}</p>`;
  return `<section class="detail"><div class="wrap" style="max-width:860px"><div class="sec-h"><h2>${esc(t('ab_h'))}</h2><p>${esc(t('ab_p'))}</p></div>
  ${sec('ab1_h', p('ab1'))}${sec('ab2_h', p('ab2'))}
  ${sec('ab3_h', `<ul class="rsum"><li>${esc(t('prio_from'))}</li><li>${esc(t('imp_from'))}</li><li>${esc(t('ab3d'))}</li><li>${esc(t('ecc_from'))}</li></ul>`)}
  ${sec('ab4_h', p('ab4'))}${sec('ab5_h', p('ab5'))}
  ${sec('ab6_h', p('ab6') + `<a class="btn" style="margin-top:14px" href="https://www.linkedin.com/in/mohammed-t-alharthi/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>`)}
  </div></section>`;
}

/* Statistics */
function statsView() {
  return `<section class="detail"><div class="wrap"><div class="sec-h"><h2>${esc(t('sx_h'))}</h2><p>${esc(t('sx_p'))}</p></div><div id="sbody">${empty(t('loading'))}</div></div></section>`;
}
const hbars = arr => { const max = Math.max(1, ...arr.map(x => x[1])); return `<div class="hbs">${arr.map(x => `<div class="hb"><span class="cap">${esc(x[0])}</span><i><b style="width:${(x[1] / max * 100).toFixed(1)}%"></b></i><em>${num(x[1])}</em></div>`).join('')}</div>`; };
async function statsRun() {
  const [st, kev] = await Promise.all([load('stats', 'data/stats.json'), loadKev()]);
  if (!$('#sbody')) return;
  if (!st) { $('#sbody').innerHTML = empty(t('all_none')); return; }
  const kv = {}, kp = {};
  for (const v of Object.values(kev)) { kv[v.vendorProject] = (kv[v.vendorProject] || 0) + 1; const p = v.product.toLowerCase().startsWith(v.vendorProject.toLowerCase()) ? v.product : v.vendorProject + ' ' + v.product; kp[p] = (kp[p] || 0) + 1; }
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
  const years = st.years.slice().sort((a, b) => a.year - b.year), ymax = Math.max(...years.map(y => y.count)), last = years[years.length - 1];
  const panel = (h, body, note) => `<div class="panel"><h2>${esc(h)}</h2><div class="body">${note ? `<div class="from" style="margin-bottom:12px">${esc(note)}</div>` : ''}${body}</div></div>`;
  $('#sbody').innerHTML = `
  <div class="triage t3"><div class="tile"><small>${esc(t('sx_t_total'))}</small><b>${num(st.total)}</b></div><div class="tile" style="--sev:var(--red2)"><small>${esc(t('sx_t_kev'))}</small><b>${num(Object.keys(kev).length)}</b></div><div class="tile"><small>${esc(t('sx_t_this')(last.year))}</small><b>${num(last.count)}</b></div></div>
  ${panel(t('sx_year'), `<div class="yrs">${years.map(y => `<div class="yr" title="${y.year}: ${num(y.count)}"><em>${y.count >= 1000 ? Math.round(y.count / 1000) + 'k' : y.count}</em><i style="height:${Math.max(2, y.count / ymax * 100).toFixed(1)}%"></i><span>${String(y.year).slice(2)}</span></div>`).join('')}</div>`)}
  <div class="sgrid">
    ${panel(t('sx_prod'), hbars(st.products.slice(0, 20).map(x => [nice(x[0]), x[1]])))}
    ${panel(t('sx_vend'), hbars(st.vendors.slice(0, 20).map(x => [x[0].replace(/_/g, ' '), x[1]])))}
    ${panel(t('sx_kprod'), hbars(top(kp, 15)))}
    ${panel(t('sx_kvend'), hbars(top(kv, 15)))}
  </div>`;
}

function count(el) {
  const end = +el.dataset.count, f = v => Math.round(v).toLocaleString('en-US');
  if (calm) { el.textContent = f(end); return; }
  const t0 = performance.now(), dur = 1100;
  const tick = now => { const p = Math.min(1, (now - t0) / dur); el.textContent = f(end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
let watch = [];
function scan() { const h = innerHeight; watch = watch.filter(el => { if (!el.isConnected) return false; const r = el.getBoundingClientRect(); if (r.top < h * .95 && r.bottom > 0) { el.classList.add('in'); if (el.dataset.count) count(el); return false; } return true; }); }
addEventListener('scroll', () => requestAnimationFrame(scan), {passive: true}); addEventListener('resize', scan);

function chrome() {
  const d = S.data, first = d.items[0];
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  const md = $('meta[name=description]'); if (md) md.content = t('meta_desc');
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === S.lang));
}

function route() {
  const h = location.hash.replace(/^#\/?/, ''); let m;
  if ((m = h.match(/^cve\/(CVE-\d{4}-\d+)$/i))) return {v: 'cve', id: m[1].toUpperCase()};
  if ((m = h.match(/^report(?:\/(CVE-\d{4}-\d+))?$/i))) return {v: 'report', id: m[1] ? m[1].toUpperCase() : ''};
  return ['all', 'my', 'stats', 'about'].includes(h) ? {v: h} : {v: 'home', go: h};
}
const VIEWS = {about: aboutView, cve: r => detail(r.id), all: allView, my: myView, stats: statsView, report: r => reportView(r.id), home};
const AFTER = {all: allRun, my: myRun, stats: statsRun, report: r => reportRun(r.id), cve: r => { if (findItem(r.id)) extras(r.id); if (!findItem(r.id) && S.live[r.id] !== false && !S.fail[r.id]) ensureItem(r.id).then(() => { const now = route(); if (now.v === 'cve' && now.id === r.id) render(true); }); }};
const TITLES = {about: 'ab_h', all: 'nav_all', my: 'nav_my', stats: 'nav_stats', report: 'rep_h'};
let lastView = '';
function render(keepScroll) {
  const r = route(), app = $('#app');
  const paint = () => {
    chrome();
    app.innerHTML = VIEWS[r.v](r);
    document.title = r.v === 'cve' ? `${r.id} · Thaghra` : TITLES[r.v] ? `${t(TITLES[r.v])} · Thaghra` : t('title_home');
    $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (r.v === 'home' ? '' : r.v)));
    if (AFTER[r.v]) AFTER[r.v](r);
    watch = $$('[data-rv],[data-count]', app); scan(); setTimeout(scan, 150);
    setTimeout(() => $$('.meter i', app).forEach(m => m.style.width = m.dataset.w + '%'), 80);
    if (!keepScroll) {
      const target = r.v === 'home' && r.go && document.getElementById(r.go);
      if (target) target.scrollIntoView({behavior: 'instant', block: 'start'}); else scrollTo({top: 0, behavior: 'instant'});
    }
  };
  const key = r.v + (r.id || '');
  if (document.startViewTransition && !calm && lastView && lastView !== key) { const vt = document.startViewTransition(paint); vt.ready.catch(() => {}); vt.finished.catch(() => {}); } else paint();
  lastView = key;
}
function refreshList() { $('#list').innerHTML = listHTML(); $('#count').textContent = T[S.lang].showing(Math.min(S.shown, items().length), items().length); $$('.tab').forEach(b => b.setAttribute('aria-selected', b.dataset.f === S.filter)); }

document.addEventListener('click', e => {
  const lang = e.target.closest('[data-lang]');
  if (lang) { S.lang = lang.dataset.lang; localStorage.setItem('thaghra.lang', S.lang); render(true); return; }
  const tab = e.target.closest('[data-f]');
  if (tab) { S.filter = tab.dataset.f; S.shown = 12; refreshList(); return; }
  const hint = e.target.closest('[data-hint]');
  if (hint) { S.q = hint.dataset.hint; $('#q').value = S.q; S.filter = 'all'; S.shown = 12; refreshList(); $('#latest').scrollIntoView({behavior: calm ? 'auto' : 'smooth'}); return; }
  if (e.target.closest('#more')) { S.shown += 12; refreshList(); return; }
  if (e.target.closest('#amore')) { S.all.shown += 50; allPaint(); return; }
  if (e.target.closest('#mymore')) { S.myShown += 50; myRun(); return; }
  if (e.target.closest('#print')) { window.print(); return; }
  const rt = e.target.closest('[data-retry]');
  if (rt) { delete S.fail[rt.dataset.retry]; render(true); return; }
  if (e.target.closest('#mycsv')) { csvDown('thaghra-my-products.csv', S.myRowsCache || []); return; }
  if (e.target.closest('#acsv')) { csvDown('thaghra-cves.csv', (S.all.rows || []).slice(0, 5000)); return; }
  const pv = e.target.closest('[data-v]');
  if (pv) { vendorOpen(pv.dataset.v); return; }
  const add = e.target.closest('[data-add]');
  if (add) { if (!S.my.includes(add.dataset.add)) { S.my.push(add.dataset.add); saveMy(); S.myShown = 50; myRun(); } return; }
  const del = e.target.closest('[data-del]');
  if (del) { S.my = S.my.filter(x => x !== del.dataset.del); saveMy(); myRun(); return; }
  if (e.target.closest('[data-clear]')) { S.my = []; saveMy(); myRun(); return; }
  const go = e.target.closest('[data-go]');
  if (go && route().v === 'home') { e.preventDefault(); history.replaceState(null, '', '#/' + go.dataset.go); document.getElementById(go.dataset.go).scrollIntoView({behavior: calm ? 'auto' : 'smooth'}); }
});
let deb = 0;
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'q') { S.q = e.target.value; S.shown = 12; refreshList(); }
  if (id === 'aq') { S.all.q = e.target.value; if (S.all.y !== 'all') { clearTimeout(deb); deb = setTimeout(() => { S.all.shown = 50; allRun(); }, 280); } }
  if (id === 'vq') { clearTimeout(deb); deb = setTimeout(() => vendorSearch(e.target.value), 200); }
  if (id === 'rorg') { localStorage.setItem('thaghra.org', e.target.value); $('#rorgp').textContent = e.target.value; }
});
document.addEventListener('change', e => {
  const id = e.target.id, A = S.all;
  if (id === 'sort') { S.sort = e.target.value; refreshList(); }
  if (id === 'ay') { A.y = e.target.value; A.m = 'all'; A.shown = 50; allRun(); }
  if (id === 'am') { A.m = e.target.value; A.shown = 50; allRun(); }
  if (id === 'asev') { A.sev = e.target.value; A.shown = 50; allRun(); }
  if (id === 'akev') { A.kev = e.target.checked; A.shown = 50; allRun(); }
  if (id === 'myn') { S.myN = +e.target.value; S.myShown = 50; myRun(); }
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'search' && e.target.id !== 'asearch') return; e.preventDefault();
  const home = e.target.id === 'search', raw = (home ? S.q : S.all.q).trim(), q = raw.toUpperCase();
  if (/^CVE-\d{4}-\d+$/.test(q)) { location.hash = '#/cve/' + q; return; }
  if (!home) { S.all.shown = 50; allRun(); return; }
  if (items().length) $('#latest').scrollIntoView({behavior: calm ? 'auto' : 'smooth'});
  else { S.all.q = raw; S.all.y = 'all'; S.all.m = 'all'; location.hash = '#/all'; }
});
addEventListener('hashchange', () => render(false));

fetch('data/cves.json', {cache: 'no-store'}).then(r => r.json()).then(d => {
  S.data = d; render(false);
  const cap = x => x.replace(/_/g, ' ').replace(/\b[a-z]/g, c => c.toUpperCase());
  const paintList = () => { if (route().v === 'home' && $('#list')) { refreshList(); $$('.tab').forEach(b => { const n = $('.n', b); if (n) n.textContent = num(d.items.concat(S.brief).filter(FILTERS[b.dataset.f]).length); }); } };
  fetch('data/kevlist.json').then(r => r.ok ? r.json() : []).then(l => {
    const have = new Set(d.items.map(x => x.id));
    S.brief = l.filter(x => !have.has(x.id)); paintList();
    return fetch('data/exlist.json').then(r => r.ok ? r.json() : []);
  }).then(rows => {
    const have = new Set(d.items.concat(S.brief).map(x => x.id));
    S.exSet = new Set(rows.map(r => r[0]));
    S.brief = S.brief.concat(rows.filter(r => !have.has(r[0])).map(r => { const [v, pr = ''] = (r[4].split('|')[0] || '').split(':'); return {id: r[0], vendor: cap(v), product: cap(pr), name: '', title: v ? cap(nice(v + ':' + pr)) : '', summary: r[3], published: r[2], cvss: r[1] != null ? {score: r[1], severity: sevOf(r[1]), vector: ''} : null, epss: null, kev: null, fixed: [], solutions: [], nca: [], brief: true}; }));
    paintList();
  }).catch(() => {});
})
  .catch(() => { $('#app').innerHTML = '<section class="detail"><div class="wrap"><div class="empty">Could not load the data. Refresh the page.<br><span dir="rtl">تعذّر تحميل البيانات. حدّث الصفحة.</span></div></div></section>'; });
})();
