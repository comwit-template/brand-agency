/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { ImageAsset } from '@/lib/image'
import type { InquiryStatus, SiteContent, WorkInput } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 회사 정보와 화면 문구. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  owner: text('owner').notNull(),
  businessNumber: text('business_number').notNull(),
  address: text('address').notNull(),
  hours: text('hours').notNull(),
  /** 첫 화면, 스튜디오, 문의에서 고르는 답. */
  page: text('page', { mode: 'json' }).$type<Omit<SiteContent, 'company'>>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 작업. position 이 작은 것부터 보이고, 맨 앞 작업이 첫 화면에 걸린다. */
export const works = sqliteTable(
  'works',
  {
    id: text('id').primaryKey(),
    position: integer('position').notNull(),
    title: text('title').notNull(),
    field: text('field').notNull(),
    summary: text('summary').notNull(),
    scope: text('scope', { mode: 'json' }).$type<string[]>().notNull(),
    task: text('task').notNull(),
    process: text('process').notNull(),
    result: text('result').notNull(),
    cover: text('cover', { mode: 'json' }).$type<ImageAsset>().notNull(),
    /** 휴대폰에서 대신 쓰는 세로 사진. */
    coverTall: text('cover_tall', { mode: 'json' }).$type<ImageAsset>(),
    drafts: text('drafts', { mode: 'json' }).$type<WorkInput['drafts']>().notNull(),
    photos: text('photos', { mode: 'json' }).$type<WorkInput['photos']>().notNull(),
    /** 실제 고객이 아닌 견본 작업. */
    fictional: integer('fictional', { mode: 'boolean' }).notNull(),
    published: integer('published', { mode: 'boolean' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
    deletedAt: integer('deleted_at', { mode: 'timestamp_ms' }),
  },
  (t) => [
    index('works_public_idx').on(t.published, t.deletedAt, t.position, t.id),
    index('works_position_idx').on(t.deletedAt, t.position, t.id),
  ],
)

/** 프로젝트 문의. 개인정보라서 지울 때는 사진과 함께 완전히 지운다. */
export const inquiries = sqliteTable(
  'inquiries',
  {
    id: text('id').primaryKey(),
    services: text('services', { mode: 'json' }).$type<string[]>().notNull(),
    budget: text('budget').notNull(),
    timing: text('timing').notNull(),
    company: text('company').notNull(),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    note: text('note').notNull(),
    /** 보고 온 작업. 나중에 작업을 고치거나 지워도 제목은 남는다. */
    workId: text('work_id'),
    workTitle: text('work_title'),
    photos: text('photos', { mode: 'json' }).$type<ImageAsset[]>().notNull(),
    status: text('status').$type<InquiryStatus>().notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('inquiries_status_idx').on(t.status, t.createdAt),
    index('inquiries_created_idx').on(t.createdAt),
    index('inquiries_phone_idx').on(t.phone, t.createdAt),
  ],
)
