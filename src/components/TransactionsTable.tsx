import React, { useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, ChevronLeft, ChevronRight, Search, Trash2 } from 'lucide-react';
import type { Transaction, TransactionType } from '../types/analytics';

interface TransactionsTableProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const ITEMS_PER_PAGE = 5;

export const TransactionsTable: React.FC<TransactionsTableProps> = ({
  transactions,
  onDelete,
}) => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (typeFilter !== 'all' && t.type !== typeFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matchTitle = t.title.toLowerCase().includes(q);
        const matchClient = t.client.toLowerCase().includes(q);
        const matchCat = t.category.toLowerCase().includes(q);
        if (!matchTitle && !matchClient && !matchCat) return false;
      }
      return true;
    });
  }, [transactions, typeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  return (
    <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-4 sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-white sm:text-lg">Журнал операций</h2>
          <p className="text-xs text-zinc-400">Найдено записей: {filtered.length}</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex rounded-xl border border-zinc-800 bg-zinc-950 p-1">
            {(
              [
                { id: 'all', label: 'Все' },
                { id: 'income', label: 'Доходы' },
                { id: 'expense', label: 'Расходы' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setTypeFilter(tab.id);
                  setPage(1);
                }}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                  typeFilter === tab.id ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Клиент или проект..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-1.5 pr-3 pl-8 text-base text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none sm:text-xs"
            />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-xs text-zinc-400">
              <th className="pb-3 font-medium">Операция / Клиент</th>
              <th className="pb-3 font-medium">Категория</th>
              <th className="pb-3 font-medium">Дата</th>
              <th className="pb-3 font-medium">Статус</th>
              <th className="pb-3 text-right font-medium">Сумма</th>
              <th className="pb-3 text-right font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-xs text-zinc-500">
                  Операций по вашему запросу не найдено
                </td>
              </tr>
            ) : (
              paginated.map((trx) => (
                <tr key={trx.id} className="group transition hover:bg-zinc-800/30">
                  <td className="py-3.5 pr-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          trx.type === 'income'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : 'bg-amber-500/10 text-amber-400'
                        }`}
                      >
                        {trx.type === 'income' ? (
                          <ArrowDownLeft className="h-4 w-4" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-white">{trx.title}</p>
                        <p className="text-xs text-zinc-400">{trx.client}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-3">
                    <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">
                      {trx.category}
                    </span>
                  </td>
                  <td className="py-3.5 pr-3 text-xs text-zinc-400">{trx.date}</td>
                  <td className="py-3.5 pr-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        trx.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-amber-500/10 text-amber-400'
                      }`}
                    >
                      {trx.status === 'completed' ? 'Проведено' : 'Ожидает'}
                    </span>
                  </td>
                  <td
                    className={`py-3.5 text-right font-mono text-sm font-bold ${
                      trx.type === 'income' ? 'text-emerald-400' : 'text-zinc-200'
                    }`}
                  >
                    {trx.type === 'income' ? '+' : '-'}
                    {trx.amount.toLocaleString('ru-RU')} ₽
                  </td>
                  <td className="py-3.5 pl-3 text-right">
                    <button
                      onClick={() => onDelete(trx.id)}
                      className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-rose-400"
                      title="Удалить запись"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-4 text-xs text-zinc-400">
          <span>
            Страница {safePage} из {totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              disabled={safePage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-zinc-800 p-1.5 text-zinc-300 hover:bg-zinc-800 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-zinc-800 p-1.5 text-zinc-300 hover:bg-zinc-800 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

