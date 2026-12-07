import { EVERYDAY_PITFALLS, EVIDENCE_SOURCES } from '../data/medwiseData';
import LogoLoop, { type LogoItem } from './reactbits/LogoLoop/LogoLoop';

const EVIDENCE_LOGOS: LogoItem[] = EVIDENCE_SOURCES.map((label) => ({
  title: label,
  ariaLabel: label,
  node: (
    <span className="inline-flex items-center gap-6 whitespace-nowrap caption-1 text-[#4E5652]">
      <span>{label}</span>
      <span className="text-[#C9D1CC]" aria-hidden="true">
        /
      </span>
    </span>
  ),
}));

export function EvidenceAndProblemSection() {
  return (
    <section className="pb-16 md:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1160px]">
        {/* Quiet Monograph Evidence Ticker (plain typography inside React Bits LogoLoop, zero SaaS pills) */}
        <div className="border-y border-[#E2E6E3] py-4 mb-16 md:mb-24">
          <LogoLoop
            logos={EVIDENCE_LOGOS}
            speed={28}
            direction="left"
            logoHeight={24}
            gap={24}
            pauseOnHover={true}
            hoverSpeed={0}
            fadeOut={true}
            fadeOutColor="#FAFAF8"
            scaleOnHover={false}
            ariaLabel="药懂你参考的公开临床药学文献与指南"
          />
        </div>

        {/* Clinical Bulletin Ledger — replaces generic AI 2-card Problem/Solution cliché */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="heading-3 text-[#111312]">
              三种最容易在家里吃错的情况
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="body-6 text-[#4E5652]">
              去不同科室看病，每位医生通常只能看到本科室开的药；把全部药盒摊在桌上一起查，风险才看得出来。
            </p>
          </div>
        </div>

        <div className="border-t border-[#111312]/15 divide-y divide-[#E2E6E3]">
          {EVERYDAY_PITFALLS.map((row, idx) => (
            <article
              key={row.combo}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 flex items-baseline gap-3">
                <span className="font-mono caption-3 text-[#0B5D56] shrink-0">
                  0{idx + 1}
                </span>
                <h3 className="title-2 text-[#111312]">{row.combo}</h3>
              </div>

              <div className="lg:col-span-4">
                <div className="caption-4 text-[#6B7470] mb-1">为什么容易漏掉</div>
                <p className="body-6 text-[#4E5652] leading-relaxed">{row.blindspot}</p>
              </div>

              <div className="lg:col-span-4">
                <div className="caption-4 text-[#0B5D56] mb-1">药懂你怎么核对</div>
                <p className="body-5 text-[#111312] leading-relaxed">{row.caught}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
