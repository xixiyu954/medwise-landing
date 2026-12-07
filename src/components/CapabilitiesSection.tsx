import { ArrowUpRight } from '@phosphor-icons/react';
import { useState } from 'react';
import { SPECIALTIES, WORKBENCH_URL } from '../data/medwiseData';
import SpotlightCard from './reactbits/SpotlightCard/SpotlightCard';

const CORE_CAPABILITIES = [
  {
    index: '01',
    title: '拆解含西药成分中成药，拦住同类叠加',
    description:
      '把新癀片、强力枇杷露、北京降压 0 号、重感灵片、小儿氨酚黄那敏、牛黄解毒片里隐藏的西药成分直接拆出来，与处方西药放进同一轮比对。',
  },
  {
    index: '02',
    title: '贴合东亚人群基因位点与孕哺儿肾禁忌',
    description:
      '内置 7 项东亚高发 CPIC 药物基因组学提示（包括卡马西平 HLA-B*1502、别嘌醇 HLA-B*5801、氯吡格雷 CYP2C19 与他汀 SLCO1B1）及 22 项特殊人群禁忌。',
  },
  {
    index: '03',
    title: '排出不打架的吃药时间表与复查日程',
    description:
      '自动错开优甲乐与铁剂、钙片的螯合时段，附带漏服处理参考、做造影或拔牙前的停药提醒、11 类不良反应反向核对，以及可直接导入手机的 .ics 复查日历。',
  },
  {
    index: '04',
    title: '长辈大字打印与离线使用，不碰隐私',
    description:
      '点一下切到高对比大字版或打印排班单；支持 PWA 缓存，在医院候诊区断网照样打开。所有数据只留在当前浏览器里，没有账号系统，也不向服务器上传病历。',
  },
];

export function CapabilitiesSection() {
  const [activeDeptId, setActiveDeptId] = useState<string>(SPECIALTIES[0].id);
  const activeDept = SPECIALTIES.find((s) => s.id === activeDeptId) ?? SPECIALTIES[0];

  return (
    <section id="capabilities" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="max-w-[640px] mb-12 md:mb-16">
          <h2 className="heading-3 text-[#111312] mb-4">
            V10.0 能帮你核对的四件事
          </h2>
          <p className="body-3 text-[#4E5652]">
            每一块都只做合理用药和复诊准备相关的具体核查，不堆砌和吃药无关的功能。
          </p>
        </div>

        {/* 4 Editorial Numbered Blocks using whisper-quiet React Bits SpotlightCard (no repetitive icon-box badges) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {CORE_CAPABILITIES.map((item) => (
            <SpotlightCard
              key={item.index}
              theme="light"
              spotlightColor="#0B5D56"
              intensity={0.12}
              borderGlow={0.22}
              grain={0}
              ambient={false}
              flare={false}
              className="rounded-xl border border-[#E2E6E3] bg-white p-6 sm:p-8 editorial-card-lift"
            >
              <div className="font-mono caption-3 text-[#0B5D56] mb-5">{item.index}</div>
              <h3 className="heading-6 text-[#111312] mb-3">{item.title}</h3>
              <p className="body-6 text-[#4E5652] leading-relaxed">{item.description}</p>
            </SpotlightCard>
          ))}
        </div>

        {/* 10-Specialty Clinical Formulary Reference (real 1-line clinical notes per drug, zero empty green dots) */}
        <div className="border-t border-[#111312]/15 pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="heading-4 text-[#111312] mb-2">按科室查看已收录重点药目</h3>
              <p className="body-6 text-[#4E5652]">
                点击下面 8 组专科分类，直接看代表药品的核心注意点与禁忌。
              </p>
            </div>
            <a
              href={WORKBENCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 button-sm text-[#0B5D56] hover:text-[#084742] shrink-0"
            >
              <span>在工作台检索全部 120 项</span>
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>

          {/* Balanced 4x2 Department Grid */}
          <div
            role="tablist"
            aria-label="临床专科药目分类"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6"
          >
            {SPECIALTIES.map((dept) => {
              const selected = dept.id === activeDept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDeptId(dept.id)}
                  className={`rounded-lg border px-3 py-2.5 button-sm text-center transition-[background-color,border-color,color,transform] duration-300 ease-editorial active:scale-[0.98] min-h-[44px] cursor-pointer ${
                    selected
                      ? 'border-[#111312] bg-[#111312] text-white'
                      : 'border-[#E2E6E3] bg-white text-[#4E5652] hover:border-[#C9D1CC] hover:text-[#111312]'
                  }`}
                >
                  {dept.name}
                </button>
              );
            })}
          </div>

          {/* Active Specialty Formulary Table */}
          <div
            role="tabpanel"
            aria-label={activeDept.name}
            className="rounded-xl border border-[#E2E6E3] bg-white overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E2E6E3] bg-[#FAFAF8] px-5 py-4">
              <div className="flex items-baseline gap-3">
                <span className="title-2 text-[#111312]">{activeDept.name}</span>
                <span className="font-mono caption-4 text-[#0B5D56]">{activeDept.count}</span>
              </div>
              <p className="caption-2 text-[#4E5652]">{activeDept.guardrail}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y divide-[#E2E6E3] md:divide-y-0">
              {activeDept.drugs.map((drug, idx) => (
                <div
                  key={drug.name}
                  className={`p-5 ${
                    idx % 2 === 1 ? 'md:border-l border-[#E2E6E3]' : ''
                  } ${idx >= 2 ? 'md:border-t border-[#E2E6E3]' : ''}`}
                >
                  <div className="body-1 text-[#111312] mb-1">{drug.name}</div>
                  <p className="caption-2 text-[#4E5652] leading-relaxed">{drug.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
