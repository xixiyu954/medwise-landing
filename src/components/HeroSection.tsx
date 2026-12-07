import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import gsap from 'gsap';
import { useRef, useState } from 'react';
import { HERO_CLINICAL_CASES, WORKBENCH_URL, type ClinicalCase } from '../data/medwiseData';
import Magnet from './reactbits/Magnet/Magnet';

gsap.registerPlugin(useGSAP);

function severityBadgeStyles(severity: ClinicalCase['severity']) {
  if (severity === 'contraindicated') {
    return 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]';
  }
  if (severity === 'high') {
    return 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]';
  }
  return 'bg-[#EAF3F1] text-[#0B5D56] border-[#B7DBD5]';
}

const DOSSIER_ROWS = [
  { label: '药目覆盖', value: '10 个临床专科 · 120 种药与中成药' },
  { label: '规则护栏', value: '72 条联合禁忌 · 22 项人群与基因提醒' },
  { label: '隐私方式', value: '浏览器本地离线计算，不传服务器' },
  { label: '公开验证', value: '200 题临床测试集全通过，开源可查' },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const casePanelRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>(HERO_CLINICAL_CASES[0].id);

  const activeCase =
    HERO_CLINICAL_CASES.find((item) => item.id === selectedId) ?? HERO_CLINICAL_CASES[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          allowMotion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduce = context.conditions?.reduceMotion;
          if (reduce) {
            gsap.set('.hero-stagger, .hero-workbench', { autoAlpha: 1, y: 0 });
            return;
          }

          const tl = gsap.timeline({
            defaults: { duration: 0.65, ease: 'power3.out' },
          });

          tl.from('.hero-stagger', {
            y: 20,
            autoAlpha: 0,
            stagger: 0.07,
            clearProps: 'transform',
          }).from(
            '.hero-workbench',
            {
              y: 28,
              autoAlpha: 0,
              duration: 0.78,
              clearProps: 'transform',
            },
            '-=0.3',
          );
        },
      );
      return () => mm.revert();
    },
    { scope: heroRef },
  );

  const handleSelectCase = (id: string) => {
    if (id === selectedId) return;
    setSelectedId(id);
    if (
      casePanelRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      gsap.fromTo(
        casePanelRef.current,
        { y: 8, opacity: 0.5 },
        { y: 0, opacity: 1, duration: 0.36, ease: 'power3.out', clearProps: 'transform' },
      );
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="pt-12 pb-16 md:pt-20 md:pb-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Asymmetric 12-col Editorial Monograph Header (breaks centered AI SaaS template) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 md:pb-16 border-b border-[#E2E6E3]">
          <div className="lg:col-span-7">
            <p className="hero-stagger font-mono caption-3 text-[#0B5D56] tracking-wide mb-4">
              MEDWISE V10.0 · 家庭与慢病临床药学自查表
            </p>

            <h1 className="hero-stagger heading-1 text-[#111312] max-w-[640px] mb-5">
              把家里的药摆在一起，
              <br />
              看诊前先查一遍冲突。
            </h1>

            <p className="hero-stagger body-3 text-[#4E5652] max-w-[600px] mb-8">
              覆盖 10 个临床专科 120 种常用药，以及新癀片、强力枇杷露、北京降压 0 号等 10 类含西药中成药。打开浏览器就能离线核对，免注册，不收集病历。
            </p>

            <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Magnet padding={36} magnetStrength={6} maxOffset={5} tilt={0} scale={1}>
                <a
                  href={WORKBENCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#0B5D56] px-5 py-3 button-md text-white transition-[transform,background-color] duration-300 ease-editorial hover:bg-[#084742] active:scale-[0.98] min-h-[48px]"
                >
                  <span>打开 V10.0 审方工作台</span>
                  <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                </a>
              </Magnet>

              <a
                href="#demo"
                className="editorial-link-underline inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 button-sm text-[#111312] min-h-[44px]"
              >
                <span>先看 4 个常见踩雷例子</span>
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Editorial Spec Ledger (hairline monograph list, zero icon-box clutter) */}
          <dl className="hero-stagger lg:col-span-5 divide-y divide-[#E2E6E3] border-y border-[#E2E6E3]">
            {DOSSIER_ROWS.map((row) => (
              <div
                key={row.label}
                className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
              >
                <dt className="caption-3 text-[#6B7470] shrink-0">{row.label}</dt>
                <dd className="body-5 text-[#111312] sm:text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Live Interactive Clinical Review Sheet (styled as a real pharmacy monograph sheet) */}
        <div id="demo" className="hero-workbench pt-10 md:pt-12 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
            <h2 className="title-2 text-[#111312]">处方交叉核对示例（取自 V10.0 实测规则库）</h2>
            <p className="caption-2 text-[#6B7470]">切换下面 4 组组合，查看实际给出的预警与复诊问法</p>
          </div>

          <div className="rounded-xl border border-[#E2E6E3] bg-white overflow-hidden">
            {/* Editorial Numbered Underline Tabs */}
            <div
              role="tablist"
              aria-label="真实临床组合切换"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#E2E6E3] bg-[#F2F4F2]/60"
            >
              {HERO_CLINICAL_CASES.map((item, idx) => {
                const isSelected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCase(item.id)}
                    className={`relative flex flex-col items-start px-4 py-3.5 text-left transition-colors duration-300 ease-editorial min-h-[68px] cursor-pointer ${
                      idx > 0 ? 'border-t sm:border-t-0 sm:border-l border-[#E2E6E3]' : ''
                    } ${
                      isSelected
                        ? 'bg-white text-[#111312]'
                        : 'text-[#4E5652] hover:bg-white/70 hover:text-[#111312]'
                    }`}
                  >
                    <span className="flex items-center gap-2 caption-4 mb-1">
                      <span
                        className={`font-mono ${isSelected ? 'text-[#0B5D56]' : 'text-[#6B7470]'}`}
                      >
                        {item.num}
                      </span>
                      <span className={isSelected ? 'text-[#0B5D56]' : 'text-[#6B7470]'}>
                        {item.tag}
                      </span>
                    </span>
                    <span className="body-4 text-[#111312]">{item.label}</span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0B5D56]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Prescription Review Sheet Body */}
            <div
              ref={casePanelRef}
              role="tabpanel"
              aria-label={activeCase.label}
              className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E6E3]"
            >
              {/* Left: Inputs & Family Context */}
              <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="caption-3 text-[#6B7470] mb-4">录入药目</div>
                  <ul className="divide-y divide-[#E2E6E3] border-y border-[#E2E6E3]">
                    {activeCase.drugs.map((drug) => (
                      <li key={drug.name} className="py-3.5">
                        <div className="body-1 text-[#111312]">{drug.name}</div>
                        <div className="caption-2 text-[#6B7470] mt-0.5">{drug.role}</div>
                        {drug.hiddenNote && (
                          <div className="mt-2 inline-block rounded-md border border-[#FECACA] bg-[#FEF2F2] px-2 py-0.5 caption-4 text-[#B91C1C]">
                            {drug.hiddenNote}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="caption-3 text-[#6B7470] mb-1.5">常见发生场景</div>
                  <p className="body-6 text-[#4E5652]">{activeCase.patientContext}</p>
                </div>
              </div>

              {/* Right: Verdict, Mechanism & How to Ask the Doctor */}
              <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center rounded-md border px-2.5 py-1 caption-3 ${severityBadgeStyles(
                        activeCase.severity,
                      )}`}
                    >
                      {activeCase.severityLabel}
                    </span>
                    <span className="caption-4 text-[#6B7470]">依据：{activeCase.evidence}</span>
                  </div>

                  <h3 className="heading-6 text-[#111312] mb-4">{activeCase.headline}</h3>

                  <div className="space-y-4">
                    <div>
                      <div className="caption-3 text-[#6B7470] mb-1">药理原因</div>
                      <p className="body-6 text-[#4E5652] leading-relaxed">{activeCase.mechanism}</p>
                    </div>

                    <div className="rounded-lg border border-[#E2E6E3] bg-[#FAFAF8] p-4">
                      <div className="caption-3 text-[#0B5D56] mb-1">复诊时可以直接这样问医生</div>
                      <p className="body-5 text-[#111312] leading-relaxed">
                        {activeCase.doctorQuestion}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E2E6E3] pt-4">
                  <p className="caption-2 text-[#4E5652]">附带核对：{activeCase.scheduleHint}</p>
                  <a
                    href={WORKBENCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 button-sm text-[#0B5D56] hover:text-[#084742] shrink-0 whitespace-nowrap"
                  >
                    <span>在工作台查自己的药单</span>
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
