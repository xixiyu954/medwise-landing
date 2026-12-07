export const WORKBENCH_URL = 'https://medwise-ai.pages.dev/';
export const BACKUP_URL = 'https://xixiyu954.github.io/medwise-ai/';
export const GITHUB_URL = 'https://github.com/xixiyu954/medwise-ai';

export interface ClinicalCase {
  id: string;
  num: string;
  tag: string;
  label: string;
  severity: 'contraindicated' | 'high' | 'schedule';
  severityLabel: string;
  drugs: {
    name: string;
    role: string;
    hiddenNote?: string;
  }[];
  patientContext: string;
  headline: string;
  mechanism: string;
  doctorQuestion: string;
  evidence: string;
  scheduleHint: string;
}

export const HERO_CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'xinhuang-aspirin',
    num: '01',
    tag: '中成药含西药',
    label: '阿司匹林 + 新癀片',
    severity: 'contraindicated',
    severityLabel: '高危重叠 · 同类叠加',
    drugs: [
      { name: '阿司匹林肠溶片', role: '心血管长期抗血小板用药' },
      {
        name: '新癀片',
        role: '咽痛、牙痛或关节肿痛常备中成药',
        hiddenNote: '说明书标注含西药吲哚美辛（NSAID）',
      },
    ],
    patientContext: '老人平时吃阿司匹林，喉咙痛或关节肿痛时家里顺手加了新癀片',
    headline: '新癀片里含有吲哚美辛，和阿司匹林同吃等于叠加两种非甾体抗炎药',
    mechanism:
      '吲哚美辛与阿司匹林都会削弱胃黏膜保护，同时叠加不仅明显抬高消化道出血风险，还可能削弱阿司匹林原本的抗血小板效果。',
    doctorQuestion:
      '“我长期在吃阿司匹林，这两天想缓解咽痛或肿痛，新癀片是不是不合适？可以换成哪种不含 NSAID 的药？”',
    evidence: 'NMPA 公开说明书 · AGS Beers 2023',
    scheduleHint: '若同时吃沙坦类降压药和利尿剂，会一并触发三联伤肾提醒',
  },
  {
    id: 'paxlovid-atorvastatin',
    num: '02',
    tag: '抗病毒强抑制',
    label: 'Paxlovid + 阿托伐他汀',
    severity: 'high',
    severityLabel: '强酶抑制 · 需停药核对',
    drugs: [
      { name: '奈玛特韦/利托那韦片', role: '5 日口服抗病毒疗程' },
      { name: '阿托伐他汀钙片', role: '长期降脂稳斑用药' },
    ],
    patientContext: '常年服他汀的慢病患者，感染后准备开具 5 天抗病毒疗程',
    headline: '利托那韦会强力阻断 CYP3A4 代谢酶，导致阿托伐他汀在体内蓄积',
    mechanism:
      '经 CYP3A4 代谢的他汀遇到利托那韦后血药浓度会成倍升高，短期内就可能出现肌肉酸痛、肌酸激酶上升甚至横纹肌溶解。',
    doctorQuestion:
      '“我平时每天吃阿托伐他汀，吃这 5 天 Paxlovid 期间要不要先暂停他汀，停药后隔几天恢复？”',
    evidence: 'OpenFDA 黑框警示 · Liverpool COVID DDI',
    scheduleHint: '同时建议把氨氯地平、氯吡格雷和抗凝药一起给医生过目',
  },
  {
    id: 'levothyroxine-iron',
    num: '03',
    tag: '孕期服药间隔',
    label: '优甲乐 + 孕期补铁',
    severity: 'schedule',
    severityLabel: '吸收受阻 · 需错开 4 小时',
    drugs: [
      { name: '左甲状腺素钠片（优甲乐）', role: '妊娠期甲减替代治疗' },
      { name: '多糖铁复合物 / 富马酸亚铁', role: '孕期纠正缺铁性贫血' },
    ],
    patientContext: '怀孕后早上顺手把优甲乐和铁剂、钙片一起吞下，复查甲功反复不达标',
    headline: '铁离子会在胃肠道与左甲状腺素结合，直接把药效拉低',
    mechanism:
      '二价铁、钙制剂都会和左甲状腺素形成难吸收的螯合物，导致真正吸收入血的甲状腺素不够，TSH 迟迟降不下来。',
    doctorQuestion:
      '“我最近同时在补铁和吃优甲乐，已经改成早起空腹和午饭后错开 4 小时以上，下次什么时间复查甲功比较合适？”',
    evidence: 'NMPA 药品说明书 · 妊娠期甲状腺疾病指引',
    scheduleHint: '排班参考：07:00 空腹温水服优甲乐，12:30 午饭后服铁剂',
  },
  {
    id: 'timolol-asthma',
    num: '04',
    tag: '滴眼液全身吸收',
    label: '噻吗洛尔滴眼液 + 哮喘史',
    severity: 'contraindicated',
    severityLabel: '人群禁忌 · 局部也会入血',
    drugs: [
      { name: '马来酸噻吗洛尔滴眼液', role: '青光眼降眼压眼药水' },
      { name: '布地奈德福莫特罗吸入剂', role: '支气管哮喘长期控制' },
    ],
    patientContext: '看眼科时没提起自己有老哮喘，拿了常用的降眼压眼药水回家点',
    headline: '滴眼液会顺着鼻泪管吸收入血，非选择性 β 阻滞剂可能诱发哮喘发作',
    mechanism:
      '噻吗洛尔经结膜和鼻黏膜吸收后直接进入全身循环，对气道 β2 受体产生阻滞，哮喘和慢阻肺人群使用存在明确诱发支气管痉挛风险。',
    doctorQuestion:
      '“我既往有支气管哮喘病史，噻吗洛尔滴眼液说明书写了禁用，能不能改用拉坦前列素这类不影响气道的降眼压眼药水？”',
    evidence: 'NMPA 公开说明书 · 青光眼临床用药共识',
    scheduleHint: '多种眼药水需间隔 5 至 10 分钟；多数瓶装开封满 28 天应丢弃',
  },
];

export const EVIDENCE_SOURCES = [
  'NMPA 公开药品说明书',
  'OpenFDA FAERS 不良事件库',
  'CPIC 东亚人群药物基因组学',
  'AGS Beers 2023 老年用药标准',
  'NCCN 肿瘤支持治疗指引',
  'HL7 FHIR R4 数据导出标准',
  'ClinicalTrials.gov 公开临床试验',
];

export interface EverydayPitfall {
  combo: string;
  blindspot: string;
  caught: string;
}

export const EVERYDAY_PITFALLS: EverydayPitfall[] = [
  {
    combo: '退烧药或慢病西药 + 家用中成药',
    blindspot: '药盒正面写着清热、止咳、降压，很少有人翻到成分表第二行去认里面的吲哚美辛、对乙酰氨基酚或罂粟壳。',
    caught: '拆出新癀片、重感灵片、北京降压 0 号、小儿氨酚黄那敏、强力枇杷露、牛黄解毒片等 10 类隐含成分，自动与西药交叉比对。',
  },
  {
    combo: '眼科滴眼液 / 鼻喷雾剂 / 外用药膏',
    blindspot: '大家习惯把滴眼液和药膏当成局部外用，看诊时往往漏报，也不注意羟甲唑啉连用超 7 天会引起药物性鼻炎反跳。',
    caught: '把外用与局部制剂纳入同一套禁忌网：核查噻吗洛尔哮喘禁忌、他克莫司软膏遇酒潮红，以及滴眼液开封 28 天效期。',
  },
  {
    combo: '跨科室长程慢病 + 定期注射或检查',
    blindspot: '骨科打的半年一针、内分泌吃的二甲双胍、心内吃的抗栓药分散在不同病历本里，做增强 CT 或拔牙前很容易漏停药。',
    caught: '同步提醒地舒单抗每 6 个月严禁延迟注射防反跳骨折、含碘造影前暂停二甲双胍，以及围术期和拔牙前的停药核对点。',
  },
];

export const TAGLINE_SEGMENTS = [
  '家里老人同时吃着五六种药，又顺手加了一盒中成药。',
  '说明书印得密密麻麻，哪些不能一起吃、哪些必须隔开四小时，普通人很难靠翻纸条查全。',
  '药懂你把公开说明书和指南里的交叉禁忌整理成离线核查表，',
  '不替医生下诊断，只在去医院前帮你把容易漏掉的风险标出来。',
];

export interface SpecialtyDrugEntry {
  name: string;
  note: string;
}

export interface SpecialtyItem {
  id: string;
  name: string;
  count: string;
  guardrail: string;
  drugs: SpecialtyDrugEntry[];
}

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'tcm-hidden',
    name: '含西药中成药',
    count: '10 类高频',
    guardrail: '拆解隐蔽复方西药，拦截同类叠加过量、消化道出血与儿童孕哺禁用',
    drugs: [
      { name: '新癀片', note: '含吲哚美辛，忌叠加阿司匹林、布洛芬或华法林' },
      { name: '强力枇杷露', note: '含罂粟壳阿片成分，儿童、孕妇与哺乳期禁用' },
      { name: '北京降压 0 号', note: '四联复方含氢氯噻嗪、氨苯蝶啶与利血平' },
      { name: '重感灵片', note: '含安乃近与氯苯那敏，忌重复服退烧复方感冒药' },
      { name: '小儿氨酚黄那敏', note: '含对乙酰氨基酚，严防与泰诺林退烧药叠加超量' },
      { name: '牛黄解毒片', note: '含雄黄（硫化砷），孕哺童禁用且忌久服或配铁剂' },
    ],
  },
  {
    id: 'cardio',
    name: '心内抗栓降压',
    count: '24 种',
    guardrail: '核查双抗出血、他汀肌毒、高血钾与 CYP2C19 / SLCO1B1 基因位点',
    drugs: [
      { name: '华法林', note: '窄治疗窗，受多种抗生素、NSAID 与富含维 K 饮食影响' },
      { name: '利伐沙班', note: '强 CYP3A4 抑制剂同服升高出血风险，需看 eGFR 调量' },
      { name: '氯吡格雷', note: '遇奥美拉唑或 CYP2C19 慢代谢可能削弱抗血小板药效' },
      { name: '阿托伐他汀', note: '避开西柚汁及强酶抑制剂，出现肌痛及时查肌酸激酶' },
      { name: '沙库巴曲缬沙坦', note: '严禁与普利类降压药联用，换药须留足 36 小时洗脱期' },
      { name: '螺内酯', note: '联用沙坦类或补钾剂易致高钾血症，需定期复查血钾' },
    ],
  },
  {
    id: 'endo-uro',
    name: '内分泌与泌尿',
    count: '18 种',
    guardrail: '覆盖造影暂停二甲双胍、甲功螯合错峰与 HLA-B*5801 严重皮疹提醒',
    drugs: [
      { name: '二甲双胍', note: '做含碘增强造影前后按医嘱暂停，eGFR 低于 30 禁用' },
      { name: '左甲状腺素钠', note: '晨起空腹温水单服，与铁剂、钙片至少隔开 4 小时' },
      { name: '别嘌醇', note: '东亚人群初服前建议核对 HLA-B*5801 基因防剥脱性皮炎' },
      { name: '达格列净', note: '生病高热脱水或手术前需关注酮症酸中毒风险并遵医嘱暂停' },
      { name: '司美格鲁肽', note: '每周固定日注射，延缓胃排空可能影响部分口服药吸收节奏' },
      { name: '坦索罗辛', note: '白内障术前应提前告知眼科医师，防范术中虹膜松弛' },
    ],
  },
  {
    id: 'obgyn-bone',
    name: '妇产与骨科注射',
    count: '14 种',
    guardrail: '盯紧妊娠安全降压、保胎药酶诱导失效与抗骨松注射反跳骨折红线',
    drugs: [
      { name: '地舒单抗（普罗力）', note: '每 6 个月按期注射，延迟易诱发反跳性椎体骨折；重度 CKD 防低钙' },
      { name: '唑来膦酸（密固达）', note: 'eGFR 低于 35 禁用；拔牙或种植牙前须评估颌骨坏死风险' },
      { name: '黄体酮 / 地屈孕酮', note: '口服黄体酮远离高脂餐防头晕，遇强酶诱导剂可能削弱保胎' },
      { name: '拉贝洛尔', note: '妊娠期常用降压方案之一，需结合心率与哮喘病史核对' },
      { name: '戊酸雌二醇', note: '直接拮抗他莫昔芬抗肿瘤作用，围术期需评估静脉血栓风险' },
      { name: '左炔诺孕酮', note: '联用利福平、卡马西平等强酶诱导剂可能导致紧急避孕失败' },
    ],
  },
  {
    id: 'ent-eye-derm',
    name: '眼科耳鼻喉皮肤',
    count: '12 种',
    guardrail: '补齐滴眼液全身吸收禁忌、开封 28 天效期与鼻喷反跳盲区',
    drugs: [
      { name: '噻吗洛尔滴眼液', note: '经鼻泪管入血可诱发哮喘与心动过缓，哮喘史禁用' },
      { name: '拉坦前列素滴眼液', note: '建议每晚睡前滴用，多数开封满 28 天后需更换新瓶' },
      { name: '羟甲唑啉鼻喷雾剂', note: '连续使用不超过 7 天以防药物性鼻炎反跳；6 岁以下禁用' },
      { name: '他克莫司软膏', note: '局部外涂期间饮酒仍可能诱发涂药部位明显面部潮红灼热' },
      { name: '糠酸莫米松乳膏', note: '避免长期大面积厚涂于面部或皮肤褶皱，注意局部萎缩风险' },
      { name: '左氧氟沙星滴眼液', note: '多种眼药水合用时至少错开 5 至 10 分钟，先滴水剂后涂眼膏' },
    ],
  },
  {
    id: 'infection',
    name: '感染与抗病毒',
    count: '14 种',
    guardrail: '排查 Paxlovid 强酶抑制、头孢双硫仑反应与喹诺酮金属离子螯合',
    drugs: [
      { name: 'Paxlovid', note: '强抑制 CYP3A4，开药前必须把全部慢病药逐一交叉筛查' },
      { name: '头孢哌酮舒巴坦', note: '用药期间及停药后 7 天内严禁饮酒或含酒精食物防双硫仑反应' },
      { name: '左氧氟沙星', note: '避开钙铁锌铝剂至少 2 小时；关注跟腱炎及 QT 间期延长' },
      { name: '克拉霉素', note: '强抑制 CYP3A4，忌与辛伐他汀、秋水仙碱及多种抗心律失常药同服' },
      { name: '伏立康唑', note: '窄治疗窗抗真菌药，代谢交互密集且需警惕光敏皮疹与视觉异常' },
      { name: '奥司他韦', note: '流感症状出现 48 小时内启动获益最大，随餐服用可减轻胃部不适' },
    ],
  },
  {
    id: 'neuro-psych',
    name: '精神神经与镇痛',
    count: '14 种',
    guardrail: '核查 HLA-B*1502、5 羟色胺综合征、CYP1A2 休克交互与跌倒风险',
    drugs: [
      { name: '卡马西平', note: '东亚人群起始前必查 HLA-B*1502 基因，防范 SJS/TEN 重症药疹' },
      { name: '替扎尼定', note: '严禁与环丙沙星或氟伏沙明同服，可能引发严重低血压与昏睡' },
      { name: '曲马多', note: '联用抗抑郁药升高 5 羟色胺综合征与癫痫阈值降低风险' },
      { name: '舍曲林 / 艾司西酞普兰', note: '合并阿司匹林或 NSAID 抬高消化道出血倾向，不宜突然停药' },
      { name: '佐匹克隆', note: '老年 Beers 清单重点关注药物，需防夜间起身跌倒与次日嗜睡' },
      { name: '布洛芬', note: '避免与阿司匹林同服拮抗抗栓，肾功能不全或消化道溃疡慎用' },
    ],
  },
  {
    id: 'resp-gi-onc',
    name: '呼吸消化与肿瘤',
    count: '14 种',
    guardrail: '防范甲氨蝶呤每日误服、PPI 代谢干扰与免疫抑制剂血药波动',
    drugs: [
      { name: '甲氨蝶呤（风湿免疫）', note: '必须每周固定一天服用，绝对不可误当每日一次口服' },
      { name: '他莫昔芬', note: '避开强 CYP2D6 抑制剂（如帕罗西汀、氟西汀）与雌激素制剂' },
      { name: '环孢素 / 他克莫司', note: '严禁同服西柚汁或圣约翰草，血药浓度波动直接关乎排异与肾毒' },
      { name: '奥美拉唑', note: '长期服氯吡格雷者建议和医生商量改换对 CYP2C19 影响更小的 PPI' },
      { name: '孟鲁司特', note: '关注夜间睡前服用规律及少数人群可能出现的情绪或睡眠变化' },
      { name: '布地奈德福莫特罗', note: '每次吸入后务必清水彻底漱口吐出，预防口腔念珠菌感染' },
    ],
  },
];

export const VERIFIED_METRICS = [
  { value: 120, unit: '种', label: '临床常用药与含西药中成药', detail: '覆盖 10 个临床科室与家庭药箱高频品种' },
  { value: 72, unit: '条', label: '联合用药冲突规则', detail: '逐条附药理机制与公开说明书来源' },
  { value: 22, unit: '项', label: '人群与东亚基因护栏', detail: '含 7 项东亚高频 CPIC 基因与孕哺儿肾禁忌' },
  { value: 200, unit: '题', label: '公开自动化临床验证集', detail: '22 个安全维度 100% 通过，仓库内可直接复跑' },
];

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: '把正在吃和准备吃的药一起勾上',
    description:
      '按名称搜索或从 10 个专科里直接点选。西药、滴眼液、软膏和手边常备的中成药放在同一张清单里，再顺手补上孕哺、儿童体重、肾功能 eGFR 或已知基因型。',
  },
  {
    num: '02',
    title: '浏览器在本地直接交叉核对',
    description:
      '所有 120 药规则和人群护栏都在当前设备内存里执行：标出红线禁忌、同类重复成分、必须错开的服药间隔，以及饮食和开封效期盲区。',
  },
  {
    num: '03',
    title: '带着排班表和问题清单去复诊',
    description:
      '可切换长辈大字版打印，或导出慢病复查 .ics 日历与标准 HL7 FHIR R4 记录。不用背专业名词，复诊时直接递给医师或药师核对。',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: '查出来有红色预警，我可以立刻把药停了吗？',
    a: '不要自己直接停用慢病处方药（比如阿司匹林、降压药、他汀、抗凝药或抗癫痫药）。药懂你整理的是公开说明书与指南中的风险提示，正确做法是把标红的两味药记下来，尽快带着清单找开方医生或医院药学门诊确认换药或停药方案。',
  },
  {
    q: '我填的药单、化验单和家人档案会被上传到后台吗？',
    a: '不会。整套审方规则库和排班计算都打包在静态网页里，直接在您的手机或电脑浏览器运行，没有账号体系，也没有收集病历的后端数据库。默认关闭本地存储；哪怕您主动开了“本机暂存”，数据也只留在自己的浏览器里，点一下顶部“清空”就能抹掉。',
  },
  {
    q: '为什么要专门单列“含西药成分中成药”？',
    a: '临床上很常见的一类吃错药，就是家里人把中成药当成“温和调理、不冲突”的药顺手加进去。实际上新癀片含吲哚美辛、北京降压 0 号含四种西药、重感灵片含安乃近、小儿氨酚黄那敏含对乙酰氨基酚、强力枇杷露含罂粟壳。把隐含成分直接摊开核对，能拦住很多不必要的重叠过量。',
  },
  {
    q: '家里老人用手机看不清小字，或者在医院地下室没信号怎么办？',
    a: '工作台顶部有专门的“长辈大字”开关和打印版排班视图，方便把吃药时间表打印出来贴在药盒旁。同时支持 PWA 离线缓存：平时联网打开一次后添加到主屏幕，在医院候诊区信号不好时照样能打开查。',
  },
  {
    q: '有没有收费项？规则库准不准、能不能自己检查？',
    a: '免费使用，也没有付费解锁的隐藏规则。全部代码、120 项药库数据以及 200 题自动化测试集（eval_benchmark_200.csv）都公开在 GitHub 仓库里，任何人都可以直接核对每一条规则的来源，也可以提出补充和纠错。',
  },
  {
    q: '如果已经出现喘不上气、胸痛、黑便或全身起水疱皮疹，先查这个吗？',
    a: '绝对不要等网页查。一旦出现呼吸困难、喉咙发紧、突发胸痛、黑便呕血、大面积皮疹水疱或意识模糊，请马上停止可疑新服的非必需药物，直接去急诊或拨打 120。',
  },
  {
    q: '目前有哪些没覆盖到的地方？',
    a: '药懂你现在收录的是 10 个临床专科里最常见的 120 种药与 10 类含西药中成药，不是囊括所有上市药品的全库药典；中药汤剂个体化配伍也不在核查范围内。清单里搜不到的药，请一定以原包装说明书和执业药师当面审核为准。',
  },
];
