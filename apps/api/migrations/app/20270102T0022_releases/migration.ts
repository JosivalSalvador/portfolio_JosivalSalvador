#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/261569e1a420efbe194968354b28f2a7872a96af47a02c2b83971ab113b712bc/contract';
import endContract from '../../snapshots/261569e1a420efbe194968354b28f2a7872a96af47a02c2b83971ab113b712bc/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/9117fbcdbec525987b521da3a199f1bac6a467eeed183fee2379b80b69fa77fb/contract';
import startContract from '../../snapshots/9117fbcdbec525987b521da3a199f1bac6a467eeed183fee2379b80b69fa77fb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'releases',
        columns: [
          col('changelog', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('data_lancamento', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('github_release_id', 'int8', { codecRef: { codecId: 'pg/int8@1' } }),
          col('id', 'uuid', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('projeto_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('updated_at', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('versao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'releases',
        constraint: 'releases_github_release_id_key',
        columns: ['github_release_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'releases',
        index: 'releases_projeto_id_idx_6bee3f9f',
        columns: ['projeto_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'releases',
        foreignKey: {
          name: 'releases_projeto_id_fkey',
          columns: ['projeto_id'],
          references: { schema: 'public', table: 'projetos', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
