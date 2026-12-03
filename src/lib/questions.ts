import { babList, evaluasi, refleksi } from '../data/modul';
import { collectTasks } from './keys';

export interface QItem { key: string; label: string; }
export interface QGroup { title: string; items: QItem[]; }

/** Daftar seluruh isian modul, dikelompokkan per bab. Dipakai di halaman Jawabanku dan halaman guru. */
export function questionGroups(): QGroup[] {
  const fromTasks = (tasks: ReturnType<typeof collectTasks>) =>
    tasks.flatMap((t) => t.items.map((q, i) => ({ key: `${t.id}-${i + 1}`, label: `${t.title} · ${i + 1}. ${q}` })));

  return [
    ...babList.map((b) => ({ title: `Bab ${b.no}. ${b.title}`, items: fromTasks(collectTasks(b.blocks)) })),
    { title: 'Evaluasi Akhir', items: fromTasks(evaluasi.tasks) },
    {
      title: 'Refleksi Diri',
      items: [
        ...refleksi.pernyataan.map((p, i) => ({ key: `refleksi-cek-${i + 1}`, label: p })),
        ...refleksi.pertanyaan.map((q, i) => ({ key: `refleksi-${i + 1}`, label: q })),
      ],
    },
  ];
}

export const allQuestionKeys = () => questionGroups().flatMap((g) => g.items.map((i) => i.key));
