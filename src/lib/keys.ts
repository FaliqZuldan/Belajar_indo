import type { Block } from '../data/modul';

type Tasks = Extract<Block, { t: 'tasks' }>;

/** Semua blok isian (tasks) di dalam daftar blok, termasuk yang bersarang. */
export function collectTasks(blocks: Block[]): Tasks[] {
  return blocks.flatMap((b) =>
    b.t === 'tasks' ? [b] : b.t === 'section' ? collectTasks(b.blocks) : [],
  );
}

/** Kunci penyimpanan untuk setiap isian. */
export const taskKeys = (tasks: Tasks[]) =>
  tasks.flatMap((t) => t.items.map((_, i) => `${t.id}-${i + 1}`));
