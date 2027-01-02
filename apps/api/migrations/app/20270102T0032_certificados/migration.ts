#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/261569e1a420efbe194968354b28f2a7872a96af47a02c2b83971ab113b712bc/contract';
import startContract from '../../snapshots/261569e1a420efbe194968354b28f2a7872a96af47a02c2b83971ab113b712bc/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/cdaff0b1d447ff4c14c817f69ffd3c6534abfe296c1948be14222e890fb3ff3e/contract';
import endContract from '../../snapshots/cdaff0b1d447ff4c14c817f69ffd3c6534abfe296c1948be14222e890fb3ff3e/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'CategoriaCertificado',
        members: ['FRONTEND', 'BACKEND', 'BANCO_DE_DADOS', 'DEVOPS_CLOUD', 'ARQUITETURA', 'OUTROS'],
      }),
      this.createTable({
        schema: 'public',
        table: 'certificados',
        columns: [
          col('categoria', '"CategoriaCertificado"', {
            notNull: true,
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'CategoriaCertificado' } },
          }),
          col('created_at', 'timestamptz', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('data_emissao', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('grade_curso', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('instituicao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('perfil_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('titulo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updated_at', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('url_comprovante_imagem', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('url_credencial', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'certificados_meio_de_validacao_check_5b126db9',
            sql`url_credencial IS NOT NULL OR url_comprovante_imagem IS NOT NULL`,
          ),
        ],
      }),
      this.createIndex({
        schema: 'public',
        table: 'certificados',
        index: 'certificados_perfil_id_idx_0e75ecf5',
        columns: ['perfil_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'certificados',
        foreignKey: {
          name: 'certificados_perfil_id_fkey',
          columns: ['perfil_id'],
          references: { schema: 'public', table: 'perfil', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
