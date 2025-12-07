import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Category, TransactionType } from '../types';
import { Card } from '../components/Card';

type RecurringPayment = {
  id: number;
  type: TransactionType;
  category: { id: number; name: string };
  amount: number;
  note?: string;
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY';
  nextRun: string;
  active: boolean;
};

export const RecurringPage = () => {
  const [list, setList] = useState<RecurringPayment[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    type: 'EXPENSE' as TransactionType,
    categoryId: 0,
    amount: '',
    note: '',
    frequency: 'MONTHLY',
    nextRun: ''
  });

  const load = async () => {
    const [recRes, catRes] = await Promise.all([
      api.get('/api/recurring'),
      api.get('/api/categories')
    ]);
    setList(recRes.data || []);
    setCategories(catRes.data || []);
    if (catRes.data?.length && form.categoryId === 0) {
      setForm((f) => ({ ...f, categoryId: catRes.data[0].id }));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/api/recurring', {
      type: form.type,
      categoryId: Number(form.categoryId),
      amount: Number(form.amount),
      note: form.note,
      frequency: form.frequency,
      nextRun: form.nextRun
    });
    await load();
  };

  const remove = async (id: number) => {
    await api.delete(`/api/recurring/${id}`);
    await load();
  };

  return (
    <div className="space-y-4">
      <Card title="Add Recurring Payment">
        <form className="grid gap-3 md:grid-cols-3" onSubmit={create}>
          <select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as TransactionType })}>
            <option value="EXPENSE">Expense</option>
            <option value="INCOME">Income</option>
          </select>
          <select
            className="input"
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            className="input"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <select
            className="input"
            value={form.frequency}
            onChange={(e) => setForm({ ...form, frequency: e.target.value })}
          >
            <option value="DAILY">Daily</option>
            <option value="WEEKLY">Weekly</option>
            <option value="MONTHLY">Monthly</option>
          </select>
          <input
            className="input"
            placeholder="Next Run (YYYY-MM-DD)"
            value={form.nextRun}
            onChange={(e) => setForm({ ...form, nextRun: e.target.value })}
          />
          <input
            className="input md:col-span-3"
            placeholder="Note"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
          <div className="md:col-span-3 flex justify-end">
            <button className="btn-primary" type="submit">
              Save
            </button>
          </div>
        </form>
      </Card>

      <Card title="Recurring Payments">
        <div className="space-y-3">
          {list.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-lg border border-white/5 px-3 py-2 text-sm">
              <div>
                <div className="font-semibold text-slate-200">{r.category.name}</div>
                <div className="text-xs text-slate-500">
                  {r.type} · {r.frequency} · Next {r.nextRun}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={r.type === 'EXPENSE' ? 'badge-expense' : 'badge-income'}>${r.amount.toFixed(2)}</span>
                <button className="text-rose-400 text-xs" onClick={() => remove(r.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
          {list.length === 0 && <div className="text-slate-500 text-sm">No recurring payments yet.</div>}
        </div>
      </Card>
    </div>
  );
};
