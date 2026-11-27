import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { formatRupiah, formatWeightKg, OrderEstimate } from '../utils/calculator';

interface MobileStickyBarProps {
  estimate: OrderEstimate;
}

export function MobileStickyBar({ estimate }: MobileStickyBarProps) {
  const [isSummaryVisible, setIsSummaryVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById('ringkasan-pesanan');
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsSummaryVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const summaryParts: string[] = [];
  if (estimate.billedWeightKg > 0) {
    summaryParts.push(`${formatWeightKg(estimate.billedWeightKg)} kg`);
  }
  if (estimate.satuanTotalCount > 0) {
    summaryParts.push(`${estimate.satuanTotalCount} satuan`);
  }

  const summaryText =
    summaryParts.length > 0 ? summaryParts.join(' · ') : 'Belum ada item';

  return (
    <div
      aria-hidden={isSummaryVisible}
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 transition-[transform,opacity] duration-150 ${
        isSummaryVisible
          ? 'translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-slate-500 truncate">
            Estimasi ({summaryText})
          </p>
          <p className="font-display text-lg font-bold text-slate-900 tabular-nums leading-tight">
            {formatRupiah(estimate.grandTotal)}
          </p>
        </div>

        <a
          href="#ringkasan-pesanan"
          tabIndex={isSummaryVisible ? -1 : undefined}
          className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <span>Lanjut Pesan</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
