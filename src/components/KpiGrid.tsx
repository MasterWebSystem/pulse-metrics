import React from 'react';
import { ArrowDownRight, ArrowUpRight, CreditCard, DollarSign, TrendingUp, Wallet } from 'lucide-react';
import type { Transaction } from '../types/analytics';

interface KpiGridProps {
  transactions: Transaction[];
}

export const KpiGrid: React.FC<KpiGridProps> = ({ transactions }) => {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalIncome - totalExpense;

  const incomeList = transactions.filter((t) => t.type === 'income');
  const avgCheck = incomeList.length > 0 ? Math.round(totalIncome / incomeList.length) : 0;

  const cards = [
    {
      label: 'Общая выручка',
      value: `${totalIncome.toLocaleString('ru-RU')} ₽`,
      delta: '+18.4%',
      positive: true,
      icon: DollarSign,
      accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      label: 'Операционные расходы',
      value: `${totalExpense.toLocaleString('ru-RU')} ₽`,
      delta: '-4.2%',
      positive: true,
      icon: CreditCard,
      accent: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    },
    {
      label: 'Чистая прибыль',
      value: `${netProfit.toLocaleString('ru-RU')} ₽`,
      delta: netProfit >= 0 ? '+24.1%' : '-12.0%',
      positive: netProfit >= 0,
      icon: Wallet,
      accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    },
    {
      label: 'Средний чек проекта',
      value: `${avgCheck.toLocaleString('ru-RU')} ₽`,
      delta: '+9.5%',
      positive: true,
      icon: TrendingUp,
      accent: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-5 transition hover:border-zinc-700"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-400">{card.label}</span>
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${card.accent}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {card.value}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold ${
                  card.positive
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-rose-500/10 text-rose-400'
                }`}
              >
                {card.positive ? (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5" />
                )}
                {card.delta}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

