import { useMemo, useState } from 'react';
import { Minus, Plus, Search, X } from 'lucide-react';
import {
  SATUAN_CATEGORIES,
  SATUAN_ITEMS,
  SatuanCategory,
} from '../config/laundryConfig';
import { formatRupiah } from '../utils/calculator';
import { SatuanIllustration } from './SatuanIllustration';

interface SatuanSectionProps {
  satuanQuantities: Record<string, number>;
  onChangeQuantity: (itemId: string, delta: number) => void;
}

export function SatuanSection({
  satuanQuantities,
  onChangeQuantity,
}: SatuanSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<SatuanCategory | 'Semua'>(
    'Semua'
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SATUAN_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'Semua' || item.category === activeCategory;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const totalSelectedItems = useMemo(
    () => Object.values(satuanQuantities).reduce((sum, qty) => sum + (qty > 0 ? qty : 0), 0),
    [satuanQuantities]
  );

  return (
    <section id="satuan" aria-labelledby="satuan-heading" className="scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <h2
            id="satuan-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900"
          >
            02. Katalog Laundry Satuan
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            Pilih perawatan khusus untuk {SATUAN_ITEMS.length} item satuan. Tekan{' '}
            <span className="font-semibold text-slate-800">+</span> untuk langsung
            memasukkan ke estimasi biaya.
          </p>
        </div>

        <p className="text-sm font-medium text-slate-600 tabular-nums shrink-0">
          Dipilih:{' '}
          <span className="font-bold text-sky-700">{totalSelectedItems} item</span>
        </p>
      </div>

      {/* Kolom Pencarian & Filter Kategori */}
      <div className="space-y-3 mb-5">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari barang satuan (contoh: Bedcover, Jaket, Sepatu, Helm)..."
            aria-label="Cari item laundry satuan"
            className="w-full min-h-[46px] pl-10 pr-11 py-2.5 text-sm sm:text-base text-slate-900 bg-white border border-slate-300 rounded-xl placeholder:text-slate-400 focus:outline-2 focus:outline-sky-600"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-0.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Kategori Interaktif */}
        <div
          role="group"
          aria-label="Filter kategori laundry satuan"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={activeCategory === 'Semua'}
            onClick={() => setActiveCategory('Semua')}
            className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'Semua'
                ? 'bg-sky-600 border-sky-600 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Semua ({SATUAN_ITEMS.length})
          </button>
          {SATUAN_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Daftar Item Satuan */}
      {filteredItems.length === 0 ? (
        <div className="p-8 text-center rounded-2xl border border-slate-200 bg-slate-50">
          <p className="text-sm sm:text-base font-medium text-slate-700">
            Tidak ditemukan item satuan dengan kata kunci &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('Semua');
            }}
            className="mt-3 min-h-[44px] px-4 py-2 text-sm font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-4 cursor-pointer"
          >
            Tampilkan semua {SATUAN_ITEMS.length} item
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredItems.map((item) => {
            const qty = satuanQuantities[item.id] ?? 0;
            const isSelected = qty > 0;

            return (
              <div
                key={item.id}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-colors flex flex-col xl:flex-row xl:items-center justify-between gap-3 ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50/50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SatuanIllustration itemId={item.id} />

                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                      {item.category}
                    </p>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">
                      {formatRupiah(item.price)}
                      <span className="text-xs font-normal text-slate-500"> / item</span>
                    </p>
                    {isSelected && (
                      <p className="mt-0.5 text-xs font-medium text-sky-700 tabular-nums">
                        Subtotal: {formatRupiah(qty * item.price)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Tombol Stepper Nyaman Ibu Jari (>=44px) */}
                <div className="flex items-center gap-1.5 shrink-0 self-end xl:self-center">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(item.id, -1)}
                    disabled={qty === 0}
                    aria-label={`Kurangi jumlah ${item.name}`}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span
                    aria-label={`Jumlah ${item.name}`}
                    className={`w-8 text-center text-sm font-bold tabular-nums ${
                      isSelected ? 'text-sky-700' : 'text-slate-500'
                    }`}
                  >
                    {qty}
                  </span>

                  <button
                    type="button"
                    onClick={() => onChangeQuantity(item.id, 1)}
                    aria-label={`Tambah jumlah ${item.name}`}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-sky-600 bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
