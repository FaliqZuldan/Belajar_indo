// Database lokal untuk pengembangan dan simulasi (npm run dev:db).
// Meniru cara pakai driver Neon: sql`...` dan sql.transaction([...]).
// Hanya dimuat saat mode dev, tidak ikut ke web online.
import type { NeonQueryFunction } from '@neondatabase/serverless';

type Q = { text: string; params: unknown[] };

export async function localSql(dataDir?: string) {
  const { PGlite } = await import('@electric-sql/pglite');
  const db = new PGlite(dataDir);

  const sql = ((strings: TemplateStringsArray, ...vals: unknown[]) => {
    const q: Q = { text: strings.reduce((t, s, i) => t + s + (i < vals.length ? `$${i + 1}` : ''), ''), params: vals };
    // Kueri baru dijalankan saat di-await, seperti driver Neon.
    return { ...q, then: (ok: any, err: any) => db.query(q.text, q.params).then((r) => r.rows).then(ok, err) };
  }) as any;

  sql.transaction = (queries: Q[]) =>
    db.transaction(async (tx) => {
      const out = [];
      for (const q of queries) out.push((await tx.query(q.text, q.params)).rows);
      return out;
    });

  return sql as NeonQueryFunction<false, false>;
}
