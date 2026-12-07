import { ArrowUpRight, CaretDown, ShieldPlus, X } from '@phosphor-icons/react';
import { useState } from 'react';
import { BACKUP_URL, FAQ_ITEMS, GITHUB_URL, WORKBENCH_URL } from '../data/medwiseData';
import Magnet from './reactbits/Magnet/Magnet';

type LegalModalType = 'privacy' | 'compliance' | null;

export function FaqAndFinalCtaSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <>
      {/* Plain Q&A Section */}
      <section id="faq" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="mx-auto max-w-[1160px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <h2 className="heading-3 text-[#111312] mb-4">常见疑问</h2>
            <p className="body-6 text-[#4E5652]">
              关于诊疗边界、数据隐私、覆盖局限和开源校验的问题，直接说清楚。
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E6E3] border-y border-[#E2E6E3]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const answerId = `faq-panel-${idx}`;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-4 text-left py-1 min-h-[44px] cursor-pointer"
                  >
                    <span className="title-2 text-[#111312]">{item.q}</span>
                    <span
                      className={`shrink-0 text-[#4E5652] transition-transform duration-300 ease-editorial ${
                        isOpen ? 'rotate-180 text-[#0B5D56]' : 'rotate-0'
                      }`}
                    >
                      <CaretDown size={18} weight="bold" aria-hidden="true" />
                    </span>
                  </button>
                  <div
                    id={answerId}
                    hidden={!isOpen}
                    className="pt-3 pr-8 body-6 text-[#4E5652] leading-relaxed"
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Direct Launch Close (zero fake static newsletter box) */}
      <section className="pb-20 md:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1160px] border-t border-[#111312]/15 pt-14 md:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h2 className="heading-2 text-[#111312] mb-4">
                下次加药或复诊前，
                <br />
                先打开查一遍。
              </h2>
              <p className="body-3 text-[#4E5652] max-w-[540px]">
                完全免费且代码开源，不用注册手机号，也不上传个人病历。点右侧按钮直接进入 V10.0 工作台。
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center lg:justify-end gap-3">
              <Magnet padding={36} magnetStrength={6} maxOffset={5} tilt={0} scale={1}>
                <a
                  href={WORKBENCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#0B5D56] px-5 py-3 button-md text-white transition-[transform,background-color] duration-300 ease-editorial hover:bg-[#084742] active:scale-[0.98] min-h-[48px] whitespace-nowrap"
                >
                  <span>打开 V10.0 审方工作台</span>
                  <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                </a>
              </Magnet>

              <a
                href={BACKUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E6E3] bg-white px-4 py-3 button-sm text-[#111312] transition-[background-color,border-color,transform] duration-300 ease-editorial hover:bg-[#F2F4F2] active:scale-[0.98] min-h-[48px] whitespace-nowrap"
              >
                <span>备用镜像地址</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E6E3] bg-[#FAFAF8] py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1160px] flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0B5D56] text-white">
                <ShieldPlus size={15} weight="bold" aria-hidden="true" />
              </span>
              <span className="title-4 text-[#111312]">药懂你 MedWise V10.0</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 caption-1 text-[#4E5652]">
              <a
                href={WORKBENCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111312] transition-colors"
              >
                审方工作台
              </a>
              <a
                href={BACKUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111312] transition-colors"
              >
                GitHub Pages 镜像
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111312] transition-colors"
              >
                开源仓库与测试集
              </a>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#111312] transition-colors cursor-pointer"
              >
                隐私说明
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('compliance')}
                className="hover:text-[#111312] transition-colors cursor-pointer"
              >
                非诊疗边界
              </button>
            </div>
          </div>

          <div className="border-t border-[#E2E6E3] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 caption-5 text-[#6B7470]">
            <p>
              本工具依据 NMPA 公开说明书、OpenFDA、CPIC、AGS Beers 2023 及 NCCN 公开资料整理，仅作合理用药科普与就医沟通参考，不替代执业医师与药师诊疗。
            </p>
            <p className="shrink-0">MIT 开源许可</p>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-[520px] rounded-xl border border-[#E2E6E3] bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 id="legal-modal-title" className="heading-6 text-[#111312]">
                {legalModal === 'privacy' ? '隐私与本地运行说明' : '非诊疗合规边界'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="关闭窗口"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E6E3] text-[#4E5652] hover:text-[#111312] cursor-pointer"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="space-y-3 body-6 text-[#4E5652] leading-relaxed">
                <p>
                  药懂你所有审方规则与计算均在您的设备浏览器中完成，无需注册账号，也没有用于收集个人用药记录的远程服务器数据库。
                </p>
                <p>
                  工作台默认不保存输入内容；仅当您手动打开“本机暂存”开关时，数据才会暂存于您当前浏览器本地存储，并可随时一键清空。
                </p>
              </div>
            ) : (
              <div className="space-y-3 body-6 text-[#4E5652] leading-relaxed">
                <p>
                  页面展示的所有冲突提醒、人群护栏与排班建议均整理自公开药品说明书与权威指南，仅用于看诊前梳理用药问题。
                </p>
                <p>
                  任何停药、换药或加减剂量都必须由执业医师或临床药师面诊决定；出现胸痛、呼吸困难、过敏水肿、黑便或大面积皮疹等紧急症状请立即就医或拨打 120。
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg bg-[#111312] px-4 py-2 button-sm text-white hover:bg-[#0B5D56] transition-colors cursor-pointer min-h-[40px]"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
