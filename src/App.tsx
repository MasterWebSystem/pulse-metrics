import { useEffect, useState } from 'react';
import { Activity, Download, Plus, RotateCcw } from 'lucide-react';
import { initialTransactions, monthlyHistory } from './data/initialData';
import type { Transaction } from './types/analytics';
import { KpiGrid } from './components/KpiGrid';
import { RevenueChart } from './components/RevenueChart';
import { TransactionsTable } from './components/TransactionsTable';
import { AddTransactionModal } from './components/AddTransactionModal';

export function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('pulse_metrics_trx');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('pulse_metrics_trx', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTrx: Transaction) => {
    setTransactions((prev) => [newTrx, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleResetDemo = () => {
    setTransactions(initialTransactions);
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Название', 'Контрагент', 'Категория', 'Тип', 'Сумма', 'Статус', 'Дата'];
    const rows = transactions.map((t) => [
      t.id,
      `"${t.title}"`,
      `"${t.client}"`,
      `"${t.category}"`,
      t.type === 'income' ? 'Доход' : 'Расход',
      t.amount,
      t.status === 'completed' ? 'Проведено' : 'Ожидает',
      t.date,
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `pulse-metrics-report-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white sm:text-lg">
                Pulse<span className="text-emerald-400">Metrics</span>
              </span>
              <p className="hidden text-[11px] text-zinc-400 sm:block">
                Financial &amp; Product Analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResetDemo}
              title="Сбросить демо-данные"
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              onClick={handleExportCsv}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 sm:px-3.5 sm:text-sm"
            >
              <Download className="h-4 w-4 text-zinc-400" />
              <span className="hidden sm:inline">Экспорт CSV</span>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500 active:scale-95 sm:px-4 sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Операция</span>
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <KpiGrid transactions={transactions} />
        <RevenueChart history={monthlyHistory} transactions={transactions} />
        <TransactionsTable transactions={transactions} onDelete={handleDeleteTransaction} />
      </main>

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTransaction}
      />
    </div>
  );
}

export default App;

