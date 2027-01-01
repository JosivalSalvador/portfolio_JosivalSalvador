#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0265803b8f7d063b972abdc145c7780094f9532fff0a5021f157c461bdc5a622/contract';
import startContract from '../../snapshots/0265803b8f7d063b972abdc145c7780094f9532fff0a5021f157c461bdc5a622/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/9117fbcdbec525987b521da3a199f1bac6a467eeed183fee2379b80b69fa77fb/contract';
import endContract from '../../snapshots/9117fbcdbec525987b521da3a199f1bac6a467eeed183fee2379b80b69fa77fb/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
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
        typeName: 'CategoriaTecnologia',
        members: ['FRONTEND', 'BACKEND', 'BANCO_DE_DADOS', 'DEVOPS_FERRAMENTAS'],
      }),
      this.createTable({
        schema: 'public',
        table: 'projeto_tecnologias',
        columns: [
          col('projeto_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('tecnologia_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['projeto_id', 'tecnologia_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'projetos',
        columns: [
          col('created_at', 'timestamptz', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('decisoes_tecnologicas', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('desafios_e_solucoes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('descricao_detalhada', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('destaque', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('github_repo_name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('notas_arquitetura', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('perfil_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('resumo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('slug', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('titulo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updated_at', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('url_capa', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('url_deploy', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('url_repositorio', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'tecnologias',
        columns: [
          col('categoria', '"CategoriaTecnologia"', {
            notNull: true,
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'CategoriaTecnologia' } },
          }),
          col('created_at', 'timestamptz', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('id', 'uuid', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('nome', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updated_at', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('url_icone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'projetos',
        constraint: 'projetos_slug_key',
        columns: ['slug'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'projetos',
        constraint: 'projetos_github_repo_name_key',
        columns: ['github_repo_name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'tecnologias',
        constraint: 'tecnologias_nome_key',
        columns: ['nome'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'projeto_tecnologias',
        index: 'projeto_tecnologias_projeto_id_idx_6bee3f9f',
        columns: ['projeto_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'projeto_tecnologias',
        index: 'projeto_tecnologias_tecnologia_id_idx_5ddb7173',
        columns: ['tecnologia_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'projetos',
        index: 'projetos_perfil_id_idx_0e75ecf5',
        columns: ['perfil_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'projeto_tecnologias',
        foreignKey: {
          name: 'projeto_tecnologias_projeto_id_fkey',
          columns: ['projeto_id'],
          references: { schema: 'public', table: 'projetos', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'projeto_tecnologias',
        foreignKey: {
          name: 'projeto_tecnologias_tecnologia_id_fkey',
          columns: ['tecnologia_id'],
          references: { schema: 'public', table: 'tecnologias', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'projetos',
        foreignKey: {
          name: 'projetos_perfil_id_fkey',
          columns: ['perfil_id'],
          references: { schema: 'public', table: 'perfil', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
