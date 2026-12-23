import React, { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { Transaction, TransactionStatus, TransactionType } from '../types/analytics';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (trx: Transaction) => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [category, setCategory] = useState('Веб-разработка');
  const [type, setType] = useState<TransactionType>('income');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<TransactionStatus>('completed');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const numAmount = Number(amount);
    if (!title.trim() || !client.trim() || !numAmount || numAmount <= 0) {
      setError('Заполните название, контрагента и корректную сумму');
      return;
    }

    const newTrx: Transaction = {
      id: `TRX-${Date.now().toString().slice(-4)}`,
      title: title.trim(),
      client: client.trim(),
      category,
      type,
      amount: numAmount,
      status,
      date: new Date().toISOString().slice(0, 10),
    };

    onAdd(newTrx);
    setTitle('');
    setClient('');
    setAmount('');
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-2xl sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
          <h3 className="text-lg font-bold text-white">Новая финансовая операция</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-1">
            <button
              type="button"
              onClick={() => setType('income')}
              className={`rounded-lg py-2 text-xs font-semibold transition ${
                type === 'income' ? 'bg-emerald-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              + Доход
            </button>
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`rounded-lg py-2 text-xs font-semibold transition ${
                type === 'expense' ? 'bg-amber-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              − Расход
            </button>
          </div>

          <div>
            <label className="mb-1 block text-xs text-zinc-400">Название операции *</label>
            <input
              type="text"
              placeholder="Например: Верстка лендинга"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-base text-white focus:border-emerald-500 focus:outline-none sm:text-sm"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Клиент / Сервис *</label>
              <input
                type="text"
                placeholder="ООО «Вектор»"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-base text-white focus:border-emerald-500 focus:outline-none sm:text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-400">Сумма (₽) *</label>
              <input
                type="number"
                placeholder="50000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-base text-white focus:border-emerald-500 focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Категория</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-base text-white focus:border-emerald-500 focus:outline-none sm:text-sm"
              >
                <option value="Веб-разработка">Веб-разработка</option>
                <option value="Дизайн">Дизайн</option>
                <option value="Боты и автоматизация">Боты и автоматизация</option>
                <option value="Инфраструктура">Инфраструктура</option>
                <option value="Маркетинг">Маркетинг</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-400">Статус</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TransactionStatus)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-base text-white focus:border-emerald-500 focus:outline-none sm:text-sm"
              >
                <option value="completed">Проведено</option>
                <option value="pending">Ожидает</option>
              </select>
            </div>
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            Добавить в дашборд
          </button>
        </form>
      </div>
    </div>
  );
};

