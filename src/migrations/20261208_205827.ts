import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en');
  CREATE TYPE "public"."enum_admins_role" AS ENUM('super_admin', 'event_editor', 'gallery_editor');
  CREATE TYPE "public"."enum_admins_super_admin_office" AS ENUM('parish_priest', 'website_owner');
  CREATE TYPE "public"."enum_parish_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__parish_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__parish_pages_v_published_locale" AS ENUM('en');
  CREATE TYPE "public"."enum_events_gallery_kind" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum_events_social_links_platform" AS ENUM('facebook', 'instagram', 'youtube', 'tiktok', 'x', 'whatsapp', 'other');
  CREATE TYPE "public"."enum_events_temporal_status" AS ENUM('past', 'present', 'future');
  CREATE TYPE "public"."enum_events_reminder_lead_days" AS ENUM('0', '1', '3', '7');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_gallery_kind" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum__events_v_version_social_links_platform" AS ENUM('facebook', 'instagram', 'youtube', 'tiktok', 'x', 'whatsapp', 'other');
  CREATE TYPE "public"."enum__events_v_version_temporal_status" AS ENUM('past', 'present', 'future');
  CREATE TYPE "public"."enum__events_v_version_reminder_lead_days" AS ENUM('0', '1', '3', '7');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_published_locale" AS ENUM('en');
  CREATE TYPE "public"."enum_liturgies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__liturgies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__liturgies_v_published_locale" AS ENUM('en');
  CREATE TYPE "public"."enum_catholic_calendar_liturgical_color" AS ENUM('green', 'purple', 'rose', 'white', 'red');
  CREATE TYPE "public"."enum_catholic_calendar_observance_type" AS ENUM('solemnity', 'feast', 'memorial', 'optional_memorial', 'season', 'other');
  CREATE TYPE "public"."enum_catholic_calendar_reminder_lead_days" AS ENUM('0', '1', '3', '7');
  CREATE TYPE "public"."enum_catholic_calendar_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__catholic_calendar_v_version_liturgical_color" AS ENUM('green', 'purple', 'rose', 'white', 'red');
  CREATE TYPE "public"."enum__catholic_calendar_v_version_observance_type" AS ENUM('solemnity', 'feast', 'memorial', 'optional_memorial', 'season', 'other');
  CREATE TYPE "public"."enum__catholic_calendar_v_version_reminder_lead_days" AS ENUM('0', '1', '3', '7');
  CREATE TYPE "public"."enum__catholic_calendar_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__catholic_calendar_v_published_locale" AS ENUM('en');
  CREATE TYPE "public"."enum_donation_transactions_currency" AS ENUM('GHS');
  CREATE TYPE "public"."enum_donation_transactions_frequency" AS ENUM('one-time', 'monthly');
  CREATE TYPE "public"."enum_donation_transactions_payment_method" AS ENUM('bank-transfer', 'parish-office');
  CREATE TYPE "public"."enum_donation_transactions_status" AS ENUM('pending', 'received', 'cancelled');
  CREATE TYPE "public"."enum__donation_transactions_v_version_currency" AS ENUM('GHS');
  CREATE TYPE "public"."enum__donation_transactions_v_version_frequency" AS ENUM('one-time', 'monthly');
  CREATE TYPE "public"."enum__donation_transactions_v_version_payment_method" AS ENUM('bank-transfer', 'parish-office');
  CREATE TYPE "public"."enum__donation_transactions_v_version_status" AS ENUM('pending', 'received', 'cancelled');
  CREATE TYPE "public"."enum_parish_messages_status" AS ENUM('unread', 'read', 'replied', 'archived');
  CREATE TYPE "public"."enum__parish_messages_v_version_status" AS ENUM('unread', 'read', 'replied', 'archived');
  CREATE TYPE "public"."enum_parish_notifications_channels" AS ENUM('inbox', 'email', 'push');
  CREATE TYPE "public"."enum_parish_notifications_category" AS ENUM('event', 'catholic_calendar', 'liturgy', 'announcement', 'pastoral');
  CREATE TYPE "public"."enum_parish_notifications_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_parish_notifications_audience" AS ENUM('everyone', 'subscribers');
  CREATE TYPE "public"."enum__parish_notifications_v_version_channels" AS ENUM('inbox', 'email', 'push');
  CREATE TYPE "public"."enum__parish_notifications_v_version_category" AS ENUM('event', 'catholic_calendar', 'liturgy', 'announcement', 'pastoral');
  CREATE TYPE "public"."enum__parish_notifications_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__parish_notifications_v_version_audience" AS ENUM('everyone', 'subscribers');
  CREATE TYPE "public"."enum__parish_notifications_v_published_locale" AS ENUM('en');
  CREATE TYPE "public"."enum_payload_llm_instructions_entity_type" AS ENUM('collection', 'global');
  CREATE TABLE "admins_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"refresh_count" numeric,
  	"refreshed_at" timestamp(3) with time zone,
  	"label" varchar,
  	"type" varchar,
  	"metadata" jsonb
  );
  
  CREATE TABLE "admins" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"display_name" varchar NOT NULL,
  	"role" "enum_admins_role" NOT NULL,
  	"super_admin_office" "enum_admins_super_admin_office",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "admins_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"_h_folders_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"_stored" boolean,
  	"_transforms" jsonb,
  	"original_filename" varchar,
  	"original_url" varchar,
  	"original_mime_type" varchar,
  	"original_filesize" numeric,
  	"original_width" numeric,
  	"original_height" numeric,
  	"original_prefix" varchar,
  	"original__objectkey" varchar,
  	"original__stored" boolean,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "media_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "_media_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_alt" varchar NOT NULL,
  	"version__h_folders_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_url" varchar,
  	"version_thumbnail_u_r_l" varchar,
  	"version_filename" varchar,
  	"version_mime_type" varchar,
  	"version_filesize" numeric,
  	"version_width" numeric,
  	"version_height" numeric,
  	"version__stored" boolean,
  	"version__transforms" jsonb,
  	"version_original_filename" varchar,
  	"version_original_url" varchar,
  	"version_original_mime_type" varchar,
  	"version_original_filesize" numeric,
  	"version_original_width" numeric,
  	"version_original_height" numeric,
  	"version_original_prefix" varchar,
  	"version_original__objectkey" varchar,
  	"version_original__stored" boolean,
  	"version_focal_x" numeric,
  	"version_focal_y" numeric,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_media_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_h_folders_id" integer,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "folders_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_folders_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__h_folders_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_folders_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_h_tags_id" integer,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tags_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_tags_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__h_tags_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_tags_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "parish_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"eyebrow" varchar,
  	"accent" varchar,
  	"introduction" varchar,
  	"body" varchar,
  	"feature_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_parish_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "parish_pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_parish_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_eyebrow" varchar,
  	"version_accent" varchar,
  	"version_introduction" varchar,
  	"version_body" varchar,
  	"version_feature_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__parish_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__parish_pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_parish_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "events_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_events_gallery_kind" DEFAULT 'image',
  	"media_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "events_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_events_social_links_platform",
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"summary" varchar,
  	"temporal_status" "enum_events_temporal_status" DEFAULT 'future',
  	"category" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"location" varchar,
  	"reminder_enabled" boolean DEFAULT true,
  	"reminder_lead_days" "enum_events_reminder_lead_days" DEFAULT '1',
  	"preview_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "events_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_events_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__events_v_version_gallery_kind" DEFAULT 'image',
  	"media_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v_version_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "enum__events_v_version_social_links_platform",
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_temporal_status" "enum__events_v_version_temporal_status" DEFAULT 'future',
  	"version_category" varchar,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_location" varchar,
  	"version_reminder_enabled" boolean DEFAULT true,
  	"version_reminder_lead_days" "enum__events_v_version_reminder_lead_days" DEFAULT '1',
  	"version_preview_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__events_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_events_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "liturgies_times" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "liturgies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_liturgies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "liturgies_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_liturgies_v_version_times" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_liturgies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__liturgies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__liturgies_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_liturgies_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "catholic_calendar" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"date" timestamp(3) with time zone,
  	"liturgical_color" "enum_catholic_calendar_liturgical_color",
  	"description" varchar,
  	"observance_type" "enum_catholic_calendar_observance_type" DEFAULT 'feast',
  	"reminder_enabled" boolean DEFAULT true,
  	"reminder_lead_days" "enum_catholic_calendar_reminder_lead_days" DEFAULT '1',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_catholic_calendar_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "catholic_calendar_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_catholic_calendar_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_date" timestamp(3) with time zone,
  	"version_liturgical_color" "enum__catholic_calendar_v_version_liturgical_color",
  	"version_description" varchar,
  	"version_observance_type" "enum__catholic_calendar_v_version_observance_type" DEFAULT 'feast',
  	"version_reminder_enabled" boolean DEFAULT true,
  	"version_reminder_lead_days" "enum__catholic_calendar_v_version_reminder_lead_days" DEFAULT '1',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__catholic_calendar_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__catholic_calendar_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_catholic_calendar_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "donation_transactions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"transaction_reference" varchar,
  	"donor_name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"amount" numeric NOT NULL,
  	"currency" "enum_donation_transactions_currency",
  	"frequency" "enum_donation_transactions_frequency" NOT NULL,
  	"payment_method" "enum_donation_transactions_payment_method" NOT NULL,
  	"note" varchar,
  	"status" "enum_donation_transactions_status" DEFAULT 'pending',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "donation_transactions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_donation_transactions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_transaction_reference" varchar,
  	"version_donor_name" varchar NOT NULL,
  	"version_email" varchar NOT NULL,
  	"version_amount" numeric NOT NULL,
  	"version_currency" "enum__donation_transactions_v_version_currency",
  	"version_frequency" "enum__donation_transactions_v_version_frequency" NOT NULL,
  	"version_payment_method" "enum__donation_transactions_v_version_payment_method" NOT NULL,
  	"version_note" varchar,
  	"version_status" "enum__donation_transactions_v_version_status" DEFAULT 'pending',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_donation_transactions_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "parish_messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sender_name" varchar NOT NULL,
  	"sender_email" varchar NOT NULL,
  	"sender_phone" varchar,
  	"subject" varchar NOT NULL,
  	"message" varchar NOT NULL,
  	"status" "enum_parish_messages_status" DEFAULT 'unread',
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "parish_messages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_parish_messages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_sender_name" varchar NOT NULL,
  	"version_sender_email" varchar NOT NULL,
  	"version_sender_phone" varchar,
  	"version_subject" varchar NOT NULL,
  	"version_message" varchar NOT NULL,
  	"version_status" "enum__parish_messages_v_version_status" DEFAULT 'unread',
  	"version_internal_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_parish_messages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "parish_notifications_channels" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_parish_notifications_channels",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "parish_notifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"category" "enum_parish_notifications_category",
  	"related_event_id" integer,
  	"related_calendar_entry_id" integer,
  	"publish_at" timestamp(3) with time zone,
  	"send_at" timestamp(3) with time zone,
  	"email_sent_at" timestamp(3) with time zone,
  	"automation_key" varchar,
  	"status" "enum_parish_notifications_status" DEFAULT 'draft',
  	"audience" "enum_parish_notifications_audience" DEFAULT 'everyone',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_parish_notifications_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "parish_notifications_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_parish_notifications_v_version_channels" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__parish_notifications_v_version_channels",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_parish_notifications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_body" varchar,
  	"version_category" "enum__parish_notifications_v_version_category",
  	"version_related_event_id" integer,
  	"version_related_calendar_entry_id" integer,
  	"version_publish_at" timestamp(3) with time zone,
  	"version_send_at" timestamp(3) with time zone,
  	"version_email_sent_at" timestamp(3) with time zone,
  	"version_automation_key" varchar,
  	"version_status" "enum__parish_notifications_v_version_status" DEFAULT 'draft',
  	"version_audience" "enum__parish_notifications_v_version_audience" DEFAULT 'everyone',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__parish_notifications_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"published_locale" "enum__parish_notifications_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_parish_notifications_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "notification_subscribers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"email_enabled" boolean DEFAULT true,
  	"push_enabled" boolean DEFAULT false,
  	"event_reminders" boolean DEFAULT true,
  	"catholic_calendar_reminders" boolean DEFAULT true,
  	"parish_announcements" boolean DEFAULT true,
  	"consent_at" timestamp(3) with time zone NOT NULL,
  	"unsubscribed_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "notification_subscribers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "_notification_subscribers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_email" varchar NOT NULL,
  	"version_phone" varchar,
  	"version_email_enabled" boolean DEFAULT true,
  	"version_push_enabled" boolean DEFAULT false,
  	"version_event_reminders" boolean DEFAULT true,
  	"version_catholic_calendar_reminders" boolean DEFAULT true,
  	"version_parish_announcements" boolean DEFAULT true,
  	"version_consent_at" timestamp(3) with time zone NOT NULL,
  	"version_unsubscribed_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_notification_subscribers_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"media_id" integer,
  	"folders_id" integer,
  	"tags_id" integer,
  	"parish_pages_id" integer,
  	"events_id" integer,
  	"liturgies_id" integer,
  	"catholic_calendar_id" integer,
  	"donation_transactions_id" integer,
  	"parish_messages_id" integer,
  	"parish_notifications_id" integer,
  	"notification_subscribers_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_llm_instructions" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"entity_slug" varchar NOT NULL,
  	"entity_type" "enum_payload_llm_instructions_entity_type" NOT NULL,
  	"additional_instructions" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_llm_instructions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  ALTER TABLE "admins_sessions" ADD CONSTRAINT "admins_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_parent_id_media_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_media_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders" ADD CONSTRAINT "folders__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v" ADD CONSTRAINT "_folders_v_parent_id_folders_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_folders_v" ADD CONSTRAINT "_folders_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_folders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags" ADD CONSTRAINT "tags__h_tags_id_tags_id_fk" FOREIGN KEY ("_h_tags_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_parent_id_tags_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_version__h_tags_id_tags_id_fk" FOREIGN KEY ("version__h_tags_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parish_pages" ADD CONSTRAINT "parish_pages_feature_image_id_media_id_fk" FOREIGN KEY ("feature_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "parish_pages_rels" ADD CONSTRAINT "parish_pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."parish_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parish_pages_rels" ADD CONSTRAINT "parish_pages_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parish_pages_v" ADD CONSTRAINT "_parish_pages_v_parent_id_parish_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."parish_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_parish_pages_v" ADD CONSTRAINT "_parish_pages_v_version_feature_image_id_media_id_fk" FOREIGN KEY ("version_feature_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_parish_pages_v_rels" ADD CONSTRAINT "_parish_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_parish_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parish_pages_v_rels" ADD CONSTRAINT "_parish_pages_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_gallery" ADD CONSTRAINT "events_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_gallery" ADD CONSTRAINT "events_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_social_links" ADD CONSTRAINT "events_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_preview_image_id_media_id_fk" FOREIGN KEY ("preview_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_gallery" ADD CONSTRAINT "_events_v_version_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_version_gallery" ADD CONSTRAINT "_events_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_social_links" ADD CONSTRAINT "_events_v_version_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_preview_image_id_media_id_fk" FOREIGN KEY ("version_preview_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "liturgies_times" ADD CONSTRAINT "liturgies_times_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."liturgies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "liturgies_rels" ADD CONSTRAINT "liturgies_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."liturgies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "liturgies_rels" ADD CONSTRAINT "liturgies_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_liturgies_v_version_times" ADD CONSTRAINT "_liturgies_v_version_times_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_liturgies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_liturgies_v" ADD CONSTRAINT "_liturgies_v_parent_id_liturgies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."liturgies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_liturgies_v_rels" ADD CONSTRAINT "_liturgies_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_liturgies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_liturgies_v_rels" ADD CONSTRAINT "_liturgies_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catholic_calendar_rels" ADD CONSTRAINT "catholic_calendar_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."catholic_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catholic_calendar_rels" ADD CONSTRAINT "catholic_calendar_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_catholic_calendar_v" ADD CONSTRAINT "_catholic_calendar_v_parent_id_catholic_calendar_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."catholic_calendar"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_catholic_calendar_v_rels" ADD CONSTRAINT "_catholic_calendar_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_catholic_calendar_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_catholic_calendar_v_rels" ADD CONSTRAINT "_catholic_calendar_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donation_transactions_rels" ADD CONSTRAINT "donation_transactions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."donation_transactions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donation_transactions_rels" ADD CONSTRAINT "donation_transactions_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donation_transactions_v" ADD CONSTRAINT "_donation_transactions_v_parent_id_donation_transactions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."donation_transactions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_donation_transactions_v_rels" ADD CONSTRAINT "_donation_transactions_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_donation_transactions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donation_transactions_v_rels" ADD CONSTRAINT "_donation_transactions_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parish_messages_rels" ADD CONSTRAINT "parish_messages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."parish_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parish_messages_rels" ADD CONSTRAINT "parish_messages_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parish_messages_v" ADD CONSTRAINT "_parish_messages_v_parent_id_parish_messages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."parish_messages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_parish_messages_v_rels" ADD CONSTRAINT "_parish_messages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_parish_messages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parish_messages_v_rels" ADD CONSTRAINT "_parish_messages_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parish_notifications_channels" ADD CONSTRAINT "parish_notifications_channels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."parish_notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parish_notifications" ADD CONSTRAINT "parish_notifications_related_event_id_events_id_fk" FOREIGN KEY ("related_event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "parish_notifications" ADD CONSTRAINT "parish_notifications_related_calendar_entry_id_cath_88c25188_fk" FOREIGN KEY ("related_calendar_entry_id") REFERENCES "public"."catholic_calendar"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "parish_notifications_rels" ADD CONSTRAINT "parish_notifications_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."parish_notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parish_notifications_rels" ADD CONSTRAINT "parish_notifications_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parish_notifications_v_version_channels" ADD CONSTRAINT "_parish_notifications_v_version_channels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_parish_notifications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parish_notifications_v" ADD CONSTRAINT "_parish_notifications_v_parent_id_parish_notifications_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."parish_notifications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_parish_notifications_v" ADD CONSTRAINT "_parish_notifications_v_version_related_event_id_events_id_fk" FOREIGN KEY ("version_related_event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_parish_notifications_v" ADD CONSTRAINT "_parish_notifications_v_version_related_calendar_en_a7a7a371_fk" FOREIGN KEY ("version_related_calendar_entry_id") REFERENCES "public"."catholic_calendar"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_parish_notifications_v_rels" ADD CONSTRAINT "_parish_notifications_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_parish_notifications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parish_notifications_v_rels" ADD CONSTRAINT "_parish_notifications_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "notification_subscribers_rels" ADD CONSTRAINT "notification_subscribers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."notification_subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "notification_subscribers_rels" ADD CONSTRAINT "notification_subscribers_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_notification_subscribers_v" ADD CONSTRAINT "_notification_subscribers_v_parent_id_notification__2ab52ad9_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."notification_subscribers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_notification_subscribers_v_rels" ADD CONSTRAINT "_notification_subscribers_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_notification_subscribers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_notification_subscribers_v_rels" ADD CONSTRAINT "_notification_subscribers_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_folders_fk" FOREIGN KEY ("folders_id") REFERENCES "public"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parish_pages_fk" FOREIGN KEY ("parish_pages_id") REFERENCES "public"."parish_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_liturgies_fk" FOREIGN KEY ("liturgies_id") REFERENCES "public"."liturgies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_catholic_calendar_fk" FOREIGN KEY ("catholic_calendar_id") REFERENCES "public"."catholic_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_donation_transactions_fk" FOREIGN KEY ("donation_transactions_id") REFERENCES "public"."donation_transactions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parish_messages_fk" FOREIGN KEY ("parish_messages_id") REFERENCES "public"."parish_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parish_notifications_fk" FOREIGN KEY ("parish_notifications_id") REFERENCES "public"."parish_notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_notification_subscribers_fk" FOREIGN KEY ("notification_subscribers_id") REFERENCES "public"."notification_subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_llm_instructions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "admins_sessions_order_idx" ON "admins_sessions" USING btree ("_order");
  CREATE INDEX "admins_sessions_parent_id_idx" ON "admins_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "admins_super_admin_office_idx" ON "admins" USING btree ("super_admin_office");
  CREATE INDEX "admins_updated_at_idx" ON "admins" USING btree ("updated_at");
  CREATE INDEX "admins_created_at_idx" ON "admins" USING btree ("created_at");
  CREATE UNIQUE INDEX "admins_email_idx" ON "admins" USING btree ("email");
  CREATE INDEX "admins_rels_order_idx" ON "admins_rels" USING btree ("order");
  CREATE INDEX "admins_rels_parent_idx" ON "admins_rels" USING btree ("parent_id");
  CREATE INDEX "admins_rels_path_idx" ON "admins_rels" USING btree ("path");
  CREATE INDEX "admins_rels_admins_id_idx" ON "admins_rels" USING btree ("admins_id");
  CREATE INDEX "media__h_folders_idx" ON "media" USING btree ("_h_folders_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_original_original_filename_idx" ON "media" USING btree ("original_filename");
  CREATE INDEX "media_rels_order_idx" ON "media_rels" USING btree ("order");
  CREATE INDEX "media_rels_parent_idx" ON "media_rels" USING btree ("parent_id");
  CREATE INDEX "media_rels_path_idx" ON "media_rels" USING btree ("path");
  CREATE INDEX "media_rels_tags_id_idx" ON "media_rels" USING btree ("tags_id");
  CREATE INDEX "media_rels_admins_id_idx" ON "media_rels" USING btree ("admins_id");
  CREATE INDEX "_media_v_parent_idx" ON "_media_v" USING btree ("parent_id");
  CREATE INDEX "_media_v_version_version__h_folders_idx" ON "_media_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_media_v_version_version_updated_at_idx" ON "_media_v" USING btree ("version_updated_at");
  CREATE INDEX "_media_v_version_version_created_at_idx" ON "_media_v" USING btree ("version_created_at");
  CREATE INDEX "_media_v_version_version_filename_idx" ON "_media_v" USING btree ("version_filename");
  CREATE INDEX "_media_v_version_original_version_original_filename_idx" ON "_media_v" USING btree ("version_original_filename");
  CREATE INDEX "_media_v_created_at_idx" ON "_media_v" USING btree ("created_at");
  CREATE INDEX "_media_v_updated_at_idx" ON "_media_v" USING btree ("updated_at");
  CREATE INDEX "_media_v_rels_order_idx" ON "_media_v_rels" USING btree ("order");
  CREATE INDEX "_media_v_rels_parent_idx" ON "_media_v_rels" USING btree ("parent_id");
  CREATE INDEX "_media_v_rels_path_idx" ON "_media_v_rels" USING btree ("path");
  CREATE INDEX "_media_v_rels_tags_id_idx" ON "_media_v_rels" USING btree ("tags_id");
  CREATE INDEX "_media_v_rels_admins_id_idx" ON "_media_v_rels" USING btree ("admins_id");
  CREATE INDEX "folders__h_folders_idx" ON "folders" USING btree ("_h_folders_id");
  CREATE INDEX "folders_updated_at_idx" ON "folders" USING btree ("updated_at");
  CREATE INDEX "folders_created_at_idx" ON "folders" USING btree ("created_at");
  CREATE INDEX "folders_rels_order_idx" ON "folders_rels" USING btree ("order");
  CREATE INDEX "folders_rels_parent_idx" ON "folders_rels" USING btree ("parent_id");
  CREATE INDEX "folders_rels_path_idx" ON "folders_rels" USING btree ("path");
  CREATE INDEX "folders_rels_admins_id_idx" ON "folders_rels" USING btree ("admins_id");
  CREATE INDEX "_folders_v_parent_idx" ON "_folders_v" USING btree ("parent_id");
  CREATE INDEX "_folders_v_version_version__h_folders_idx" ON "_folders_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_folders_v_version_version_updated_at_idx" ON "_folders_v" USING btree ("version_updated_at");
  CREATE INDEX "_folders_v_version_version_created_at_idx" ON "_folders_v" USING btree ("version_created_at");
  CREATE INDEX "_folders_v_created_at_idx" ON "_folders_v" USING btree ("created_at");
  CREATE INDEX "_folders_v_updated_at_idx" ON "_folders_v" USING btree ("updated_at");
  CREATE INDEX "_folders_v_rels_order_idx" ON "_folders_v_rels" USING btree ("order");
  CREATE INDEX "_folders_v_rels_parent_idx" ON "_folders_v_rels" USING btree ("parent_id");
  CREATE INDEX "_folders_v_rels_path_idx" ON "_folders_v_rels" USING btree ("path");
  CREATE INDEX "_folders_v_rels_admins_id_idx" ON "_folders_v_rels" USING btree ("admins_id");
  CREATE INDEX "tags__h_tags_idx" ON "tags" USING btree ("_h_tags_id");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "tags_rels_order_idx" ON "tags_rels" USING btree ("order");
  CREATE INDEX "tags_rels_parent_idx" ON "tags_rels" USING btree ("parent_id");
  CREATE INDEX "tags_rels_path_idx" ON "tags_rels" USING btree ("path");
  CREATE INDEX "tags_rels_admins_id_idx" ON "tags_rels" USING btree ("admins_id");
  CREATE INDEX "_tags_v_parent_idx" ON "_tags_v" USING btree ("parent_id");
  CREATE INDEX "_tags_v_version_version__h_tags_idx" ON "_tags_v" USING btree ("version__h_tags_id");
  CREATE INDEX "_tags_v_version_version_updated_at_idx" ON "_tags_v" USING btree ("version_updated_at");
  CREATE INDEX "_tags_v_version_version_created_at_idx" ON "_tags_v" USING btree ("version_created_at");
  CREATE INDEX "_tags_v_created_at_idx" ON "_tags_v" USING btree ("created_at");
  CREATE INDEX "_tags_v_updated_at_idx" ON "_tags_v" USING btree ("updated_at");
  CREATE INDEX "_tags_v_rels_order_idx" ON "_tags_v_rels" USING btree ("order");
  CREATE INDEX "_tags_v_rels_parent_idx" ON "_tags_v_rels" USING btree ("parent_id");
  CREATE INDEX "_tags_v_rels_path_idx" ON "_tags_v_rels" USING btree ("path");
  CREATE INDEX "_tags_v_rels_admins_id_idx" ON "_tags_v_rels" USING btree ("admins_id");
  CREATE UNIQUE INDEX "parish_pages_slug_idx" ON "parish_pages" USING btree ("slug");
  CREATE INDEX "parish_pages_feature_image_idx" ON "parish_pages" USING btree ("feature_image_id");
  CREATE INDEX "parish_pages_updated_at_idx" ON "parish_pages" USING btree ("updated_at");
  CREATE INDEX "parish_pages_created_at_idx" ON "parish_pages" USING btree ("created_at");
  CREATE INDEX "parish_pages__status_idx" ON "parish_pages" USING btree ("_status");
  CREATE INDEX "parish_pages_rels_order_idx" ON "parish_pages_rels" USING btree ("order");
  CREATE INDEX "parish_pages_rels_parent_idx" ON "parish_pages_rels" USING btree ("parent_id");
  CREATE INDEX "parish_pages_rels_path_idx" ON "parish_pages_rels" USING btree ("path");
  CREATE INDEX "parish_pages_rels_admins_id_idx" ON "parish_pages_rels" USING btree ("admins_id");
  CREATE INDEX "_parish_pages_v_parent_idx" ON "_parish_pages_v" USING btree ("parent_id");
  CREATE INDEX "_parish_pages_v_version_version_slug_idx" ON "_parish_pages_v" USING btree ("version_slug");
  CREATE INDEX "_parish_pages_v_version_version_feature_image_idx" ON "_parish_pages_v" USING btree ("version_feature_image_id");
  CREATE INDEX "_parish_pages_v_version_version_updated_at_idx" ON "_parish_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_parish_pages_v_version_version_created_at_idx" ON "_parish_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_parish_pages_v_version_version__status_idx" ON "_parish_pages_v" USING btree ("version__status");
  CREATE INDEX "_parish_pages_v_created_at_idx" ON "_parish_pages_v" USING btree ("created_at");
  CREATE INDEX "_parish_pages_v_updated_at_idx" ON "_parish_pages_v" USING btree ("updated_at");
  CREATE INDEX "_parish_pages_v_published_locale_idx" ON "_parish_pages_v" USING btree ("published_locale");
  CREATE INDEX "_parish_pages_v_latest_idx" ON "_parish_pages_v" USING btree ("latest");
  CREATE INDEX "_parish_pages_v_rels_order_idx" ON "_parish_pages_v_rels" USING btree ("order");
  CREATE INDEX "_parish_pages_v_rels_parent_idx" ON "_parish_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_parish_pages_v_rels_path_idx" ON "_parish_pages_v_rels" USING btree ("path");
  CREATE INDEX "_parish_pages_v_rels_admins_id_idx" ON "_parish_pages_v_rels" USING btree ("admins_id");
  CREATE INDEX "events_gallery_order_idx" ON "events_gallery" USING btree ("_order");
  CREATE INDEX "events_gallery_parent_id_idx" ON "events_gallery" USING btree ("_parent_id");
  CREATE INDEX "events_gallery_media_idx" ON "events_gallery" USING btree ("media_id");
  CREATE INDEX "events_social_links_order_idx" ON "events_social_links" USING btree ("_order");
  CREATE INDEX "events_social_links_parent_id_idx" ON "events_social_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "events_slug_idx" ON "events" USING btree ("slug");
  CREATE INDEX "events_temporal_status_idx" ON "events" USING btree ("temporal_status");
  CREATE INDEX "events_start_date_idx" ON "events" USING btree ("start_date");
  CREATE INDEX "events_preview_image_idx" ON "events" USING btree ("preview_image_id");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE INDEX "events_rels_order_idx" ON "events_rels" USING btree ("order");
  CREATE INDEX "events_rels_parent_idx" ON "events_rels" USING btree ("parent_id");
  CREATE INDEX "events_rels_path_idx" ON "events_rels" USING btree ("path");
  CREATE INDEX "events_rels_admins_id_idx" ON "events_rels" USING btree ("admins_id");
  CREATE INDEX "_events_v_version_gallery_order_idx" ON "_events_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_events_v_version_gallery_parent_id_idx" ON "_events_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_gallery_media_idx" ON "_events_v_version_gallery" USING btree ("media_id");
  CREATE INDEX "_events_v_version_social_links_order_idx" ON "_events_v_version_social_links" USING btree ("_order");
  CREATE INDEX "_events_v_version_social_links_parent_id_idx" ON "_events_v_version_social_links" USING btree ("_parent_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v" USING btree ("version_slug");
  CREATE INDEX "_events_v_version_version_temporal_status_idx" ON "_events_v" USING btree ("version_temporal_status");
  CREATE INDEX "_events_v_version_version_start_date_idx" ON "_events_v" USING btree ("version_start_date");
  CREATE INDEX "_events_v_version_version_preview_image_idx" ON "_events_v" USING btree ("version_preview_image_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_published_locale_idx" ON "_events_v" USING btree ("published_locale");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "_events_v_rels_order_idx" ON "_events_v_rels" USING btree ("order");
  CREATE INDEX "_events_v_rels_parent_idx" ON "_events_v_rels" USING btree ("parent_id");
  CREATE INDEX "_events_v_rels_path_idx" ON "_events_v_rels" USING btree ("path");
  CREATE INDEX "_events_v_rels_admins_id_idx" ON "_events_v_rels" USING btree ("admins_id");
  CREATE INDEX "liturgies_times_order_idx" ON "liturgies_times" USING btree ("_order");
  CREATE INDEX "liturgies_times_parent_id_idx" ON "liturgies_times" USING btree ("_parent_id");
  CREATE INDEX "liturgies__order_idx" ON "liturgies" USING btree ("_order");
  CREATE INDEX "liturgies_updated_at_idx" ON "liturgies" USING btree ("updated_at");
  CREATE INDEX "liturgies_created_at_idx" ON "liturgies" USING btree ("created_at");
  CREATE INDEX "liturgies__status_idx" ON "liturgies" USING btree ("_status");
  CREATE INDEX "liturgies_rels_order_idx" ON "liturgies_rels" USING btree ("order");
  CREATE INDEX "liturgies_rels_parent_idx" ON "liturgies_rels" USING btree ("parent_id");
  CREATE INDEX "liturgies_rels_path_idx" ON "liturgies_rels" USING btree ("path");
  CREATE INDEX "liturgies_rels_admins_id_idx" ON "liturgies_rels" USING btree ("admins_id");
  CREATE INDEX "_liturgies_v_version_times_order_idx" ON "_liturgies_v_version_times" USING btree ("_order");
  CREATE INDEX "_liturgies_v_version_times_parent_id_idx" ON "_liturgies_v_version_times" USING btree ("_parent_id");
  CREATE INDEX "_liturgies_v_parent_idx" ON "_liturgies_v" USING btree ("parent_id");
  CREATE INDEX "_liturgies_v_version_version__order_idx" ON "_liturgies_v" USING btree ("version__order");
  CREATE INDEX "_liturgies_v_version_version_updated_at_idx" ON "_liturgies_v" USING btree ("version_updated_at");
  CREATE INDEX "_liturgies_v_version_version_created_at_idx" ON "_liturgies_v" USING btree ("version_created_at");
  CREATE INDEX "_liturgies_v_version_version__status_idx" ON "_liturgies_v" USING btree ("version__status");
  CREATE INDEX "_liturgies_v_created_at_idx" ON "_liturgies_v" USING btree ("created_at");
  CREATE INDEX "_liturgies_v_updated_at_idx" ON "_liturgies_v" USING btree ("updated_at");
  CREATE INDEX "_liturgies_v_published_locale_idx" ON "_liturgies_v" USING btree ("published_locale");
  CREATE INDEX "_liturgies_v_latest_idx" ON "_liturgies_v" USING btree ("latest");
  CREATE INDEX "_liturgies_v_rels_order_idx" ON "_liturgies_v_rels" USING btree ("order");
  CREATE INDEX "_liturgies_v_rels_parent_idx" ON "_liturgies_v_rels" USING btree ("parent_id");
  CREATE INDEX "_liturgies_v_rels_path_idx" ON "_liturgies_v_rels" USING btree ("path");
  CREATE INDEX "_liturgies_v_rels_admins_id_idx" ON "_liturgies_v_rels" USING btree ("admins_id");
  CREATE INDEX "catholic_calendar_date_idx" ON "catholic_calendar" USING btree ("date");
  CREATE INDEX "catholic_calendar_updated_at_idx" ON "catholic_calendar" USING btree ("updated_at");
  CREATE INDEX "catholic_calendar_created_at_idx" ON "catholic_calendar" USING btree ("created_at");
  CREATE INDEX "catholic_calendar__status_idx" ON "catholic_calendar" USING btree ("_status");
  CREATE INDEX "catholic_calendar_rels_order_idx" ON "catholic_calendar_rels" USING btree ("order");
  CREATE INDEX "catholic_calendar_rels_parent_idx" ON "catholic_calendar_rels" USING btree ("parent_id");
  CREATE INDEX "catholic_calendar_rels_path_idx" ON "catholic_calendar_rels" USING btree ("path");
  CREATE INDEX "catholic_calendar_rels_admins_id_idx" ON "catholic_calendar_rels" USING btree ("admins_id");
  CREATE INDEX "_catholic_calendar_v_parent_idx" ON "_catholic_calendar_v" USING btree ("parent_id");
  CREATE INDEX "_catholic_calendar_v_version_version_date_idx" ON "_catholic_calendar_v" USING btree ("version_date");
  CREATE INDEX "_catholic_calendar_v_version_version_updated_at_idx" ON "_catholic_calendar_v" USING btree ("version_updated_at");
  CREATE INDEX "_catholic_calendar_v_version_version_created_at_idx" ON "_catholic_calendar_v" USING btree ("version_created_at");
  CREATE INDEX "_catholic_calendar_v_version_version__status_idx" ON "_catholic_calendar_v" USING btree ("version__status");
  CREATE INDEX "_catholic_calendar_v_created_at_idx" ON "_catholic_calendar_v" USING btree ("created_at");
  CREATE INDEX "_catholic_calendar_v_updated_at_idx" ON "_catholic_calendar_v" USING btree ("updated_at");
  CREATE INDEX "_catholic_calendar_v_published_locale_idx" ON "_catholic_calendar_v" USING btree ("published_locale");
  CREATE INDEX "_catholic_calendar_v_latest_idx" ON "_catholic_calendar_v" USING btree ("latest");
  CREATE INDEX "_catholic_calendar_v_rels_order_idx" ON "_catholic_calendar_v_rels" USING btree ("order");
  CREATE INDEX "_catholic_calendar_v_rels_parent_idx" ON "_catholic_calendar_v_rels" USING btree ("parent_id");
  CREATE INDEX "_catholic_calendar_v_rels_path_idx" ON "_catholic_calendar_v_rels" USING btree ("path");
  CREATE INDEX "_catholic_calendar_v_rels_admins_id_idx" ON "_catholic_calendar_v_rels" USING btree ("admins_id");
  CREATE INDEX "donation_transactions_transaction_reference_idx" ON "donation_transactions" USING btree ("transaction_reference");
  CREATE INDEX "donation_transactions_updated_at_idx" ON "donation_transactions" USING btree ("updated_at");
  CREATE INDEX "donation_transactions_created_at_idx" ON "donation_transactions" USING btree ("created_at");
  CREATE INDEX "donation_transactions_rels_order_idx" ON "donation_transactions_rels" USING btree ("order");
  CREATE INDEX "donation_transactions_rels_parent_idx" ON "donation_transactions_rels" USING btree ("parent_id");
  CREATE INDEX "donation_transactions_rels_path_idx" ON "donation_transactions_rels" USING btree ("path");
  CREATE INDEX "donation_transactions_rels_admins_id_idx" ON "donation_transactions_rels" USING btree ("admins_id");
  CREATE INDEX "_donation_transactions_v_parent_idx" ON "_donation_transactions_v" USING btree ("parent_id");
  CREATE INDEX "_donation_transactions_v_version_version_transaction_ref_idx" ON "_donation_transactions_v" USING btree ("version_transaction_reference");
  CREATE INDEX "_donation_transactions_v_version_version_updated_at_idx" ON "_donation_transactions_v" USING btree ("version_updated_at");
  CREATE INDEX "_donation_transactions_v_version_version_created_at_idx" ON "_donation_transactions_v" USING btree ("version_created_at");
  CREATE INDEX "_donation_transactions_v_created_at_idx" ON "_donation_transactions_v" USING btree ("created_at");
  CREATE INDEX "_donation_transactions_v_updated_at_idx" ON "_donation_transactions_v" USING btree ("updated_at");
  CREATE INDEX "_donation_transactions_v_rels_order_idx" ON "_donation_transactions_v_rels" USING btree ("order");
  CREATE INDEX "_donation_transactions_v_rels_parent_idx" ON "_donation_transactions_v_rels" USING btree ("parent_id");
  CREATE INDEX "_donation_transactions_v_rels_path_idx" ON "_donation_transactions_v_rels" USING btree ("path");
  CREATE INDEX "_donation_transactions_v_rels_admins_id_idx" ON "_donation_transactions_v_rels" USING btree ("admins_id");
  CREATE INDEX "parish_messages_updated_at_idx" ON "parish_messages" USING btree ("updated_at");
  CREATE INDEX "parish_messages_created_at_idx" ON "parish_messages" USING btree ("created_at");
  CREATE INDEX "parish_messages_rels_order_idx" ON "parish_messages_rels" USING btree ("order");
  CREATE INDEX "parish_messages_rels_parent_idx" ON "parish_messages_rels" USING btree ("parent_id");
  CREATE INDEX "parish_messages_rels_path_idx" ON "parish_messages_rels" USING btree ("path");
  CREATE INDEX "parish_messages_rels_admins_id_idx" ON "parish_messages_rels" USING btree ("admins_id");
  CREATE INDEX "_parish_messages_v_parent_idx" ON "_parish_messages_v" USING btree ("parent_id");
  CREATE INDEX "_parish_messages_v_version_version_updated_at_idx" ON "_parish_messages_v" USING btree ("version_updated_at");
  CREATE INDEX "_parish_messages_v_version_version_created_at_idx" ON "_parish_messages_v" USING btree ("version_created_at");
  CREATE INDEX "_parish_messages_v_created_at_idx" ON "_parish_messages_v" USING btree ("created_at");
  CREATE INDEX "_parish_messages_v_updated_at_idx" ON "_parish_messages_v" USING btree ("updated_at");
  CREATE INDEX "_parish_messages_v_rels_order_idx" ON "_parish_messages_v_rels" USING btree ("order");
  CREATE INDEX "_parish_messages_v_rels_parent_idx" ON "_parish_messages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_parish_messages_v_rels_path_idx" ON "_parish_messages_v_rels" USING btree ("path");
  CREATE INDEX "_parish_messages_v_rels_admins_id_idx" ON "_parish_messages_v_rels" USING btree ("admins_id");
  CREATE INDEX "parish_notifications_channels_order_idx" ON "parish_notifications_channels" USING btree ("order");
  CREATE INDEX "parish_notifications_channels_parent_idx" ON "parish_notifications_channels" USING btree ("parent_id");
  CREATE INDEX "parish_notifications_related_event_idx" ON "parish_notifications" USING btree ("related_event_id");
  CREATE INDEX "parish_notifications_related_calendar_entry_idx" ON "parish_notifications" USING btree ("related_calendar_entry_id");
  CREATE INDEX "parish_notifications_publish_at_idx" ON "parish_notifications" USING btree ("publish_at");
  CREATE UNIQUE INDEX "parish_notifications_automation_key_idx" ON "parish_notifications" USING btree ("automation_key");
  CREATE INDEX "parish_notifications_updated_at_idx" ON "parish_notifications" USING btree ("updated_at");
  CREATE INDEX "parish_notifications_created_at_idx" ON "parish_notifications" USING btree ("created_at");
  CREATE INDEX "parish_notifications__status_idx" ON "parish_notifications" USING btree ("_status");
  CREATE INDEX "parish_notifications_rels_order_idx" ON "parish_notifications_rels" USING btree ("order");
  CREATE INDEX "parish_notifications_rels_parent_idx" ON "parish_notifications_rels" USING btree ("parent_id");
  CREATE INDEX "parish_notifications_rels_path_idx" ON "parish_notifications_rels" USING btree ("path");
  CREATE INDEX "parish_notifications_rels_admins_id_idx" ON "parish_notifications_rels" USING btree ("admins_id");
  CREATE INDEX "_parish_notifications_v_version_channels_order_idx" ON "_parish_notifications_v_version_channels" USING btree ("order");
  CREATE INDEX "_parish_notifications_v_version_channels_parent_idx" ON "_parish_notifications_v_version_channels" USING btree ("parent_id");
  CREATE INDEX "_parish_notifications_v_parent_idx" ON "_parish_notifications_v" USING btree ("parent_id");
  CREATE INDEX "_parish_notifications_v_version_version_related_event_idx" ON "_parish_notifications_v" USING btree ("version_related_event_id");
  CREATE INDEX "_parish_notifications_v_version_version_related_calendar_idx" ON "_parish_notifications_v" USING btree ("version_related_calendar_entry_id");
  CREATE INDEX "_parish_notifications_v_version_version_publish_at_idx" ON "_parish_notifications_v" USING btree ("version_publish_at");
  CREATE INDEX "_parish_notifications_v_version_version_automation_key_idx" ON "_parish_notifications_v" USING btree ("version_automation_key");
  CREATE INDEX "_parish_notifications_v_version_version_updated_at_idx" ON "_parish_notifications_v" USING btree ("version_updated_at");
  CREATE INDEX "_parish_notifications_v_version_version_created_at_idx" ON "_parish_notifications_v" USING btree ("version_created_at");
  CREATE INDEX "_parish_notifications_v_version_version__status_idx" ON "_parish_notifications_v" USING btree ("version__status");
  CREATE INDEX "_parish_notifications_v_created_at_idx" ON "_parish_notifications_v" USING btree ("created_at");
  CREATE INDEX "_parish_notifications_v_updated_at_idx" ON "_parish_notifications_v" USING btree ("updated_at");
  CREATE INDEX "_parish_notifications_v_published_locale_idx" ON "_parish_notifications_v" USING btree ("published_locale");
  CREATE INDEX "_parish_notifications_v_latest_idx" ON "_parish_notifications_v" USING btree ("latest");
  CREATE INDEX "_parish_notifications_v_rels_order_idx" ON "_parish_notifications_v_rels" USING btree ("order");
  CREATE INDEX "_parish_notifications_v_rels_parent_idx" ON "_parish_notifications_v_rels" USING btree ("parent_id");
  CREATE INDEX "_parish_notifications_v_rels_path_idx" ON "_parish_notifications_v_rels" USING btree ("path");
  CREATE INDEX "_parish_notifications_v_rels_admins_id_idx" ON "_parish_notifications_v_rels" USING btree ("admins_id");
  CREATE UNIQUE INDEX "notification_subscribers_email_idx" ON "notification_subscribers" USING btree ("email");
  CREATE INDEX "notification_subscribers_updated_at_idx" ON "notification_subscribers" USING btree ("updated_at");
  CREATE INDEX "notification_subscribers_created_at_idx" ON "notification_subscribers" USING btree ("created_at");
  CREATE INDEX "notification_subscribers_rels_order_idx" ON "notification_subscribers_rels" USING btree ("order");
  CREATE INDEX "notification_subscribers_rels_parent_idx" ON "notification_subscribers_rels" USING btree ("parent_id");
  CREATE INDEX "notification_subscribers_rels_path_idx" ON "notification_subscribers_rels" USING btree ("path");
  CREATE INDEX "notification_subscribers_rels_admins_id_idx" ON "notification_subscribers_rels" USING btree ("admins_id");
  CREATE INDEX "_notification_subscribers_v_parent_idx" ON "_notification_subscribers_v" USING btree ("parent_id");
  CREATE INDEX "_notification_subscribers_v_version_version_email_idx" ON "_notification_subscribers_v" USING btree ("version_email");
  CREATE INDEX "_notification_subscribers_v_version_version_updated_at_idx" ON "_notification_subscribers_v" USING btree ("version_updated_at");
  CREATE INDEX "_notification_subscribers_v_version_version_created_at_idx" ON "_notification_subscribers_v" USING btree ("version_created_at");
  CREATE INDEX "_notification_subscribers_v_created_at_idx" ON "_notification_subscribers_v" USING btree ("created_at");
  CREATE INDEX "_notification_subscribers_v_updated_at_idx" ON "_notification_subscribers_v" USING btree ("updated_at");
  CREATE INDEX "_notification_subscribers_v_rels_order_idx" ON "_notification_subscribers_v_rels" USING btree ("order");
  CREATE INDEX "_notification_subscribers_v_rels_parent_idx" ON "_notification_subscribers_v_rels" USING btree ("parent_id");
  CREATE INDEX "_notification_subscribers_v_rels_path_idx" ON "_notification_subscribers_v_rels" USING btree ("path");
  CREATE INDEX "_notification_subscribers_v_rels_admins_id_idx" ON "_notification_subscribers_v_rels" USING btree ("admins_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_admins_id_idx" ON "payload_locked_documents_rels" USING btree ("admins_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("folders_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_parish_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("parish_pages_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_liturgies_id_idx" ON "payload_locked_documents_rels" USING btree ("liturgies_id");
  CREATE INDEX "payload_locked_documents_rels_catholic_calendar_id_idx" ON "payload_locked_documents_rels" USING btree ("catholic_calendar_id");
  CREATE INDEX "payload_locked_documents_rels_donation_transactions_id_idx" ON "payload_locked_documents_rels" USING btree ("donation_transactions_id");
  CREATE INDEX "payload_locked_documents_rels_parish_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("parish_messages_id");
  CREATE INDEX "payload_locked_documents_rels_parish_notifications_id_idx" ON "payload_locked_documents_rels" USING btree ("parish_notifications_id");
  CREATE INDEX "payload_locked_documents_rels_notification_subscribers_i_idx" ON "payload_locked_documents_rels" USING btree ("notification_subscribers_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_admins_id_idx" ON "payload_preferences_rels" USING btree ("admins_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_entity_slug_idx" ON "payload_llm_instructions" USING btree ("entity_slug");
  CREATE INDEX "payload_llm_instructions_updated_at_idx" ON "payload_llm_instructions" USING btree ("updated_at");
  CREATE INDEX "payload_llm_instructions_created_at_idx" ON "payload_llm_instructions" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_rels_order_idx" ON "payload_llm_instructions_rels" USING btree ("order");
  CREATE INDEX "payload_llm_instructions_rels_parent_idx" ON "payload_llm_instructions_rels" USING btree ("parent_id");
  CREATE INDEX "payload_llm_instructions_rels_path_idx" ON "payload_llm_instructions_rels" USING btree ("path");
  CREATE INDEX "payload_llm_instructions_rels_admins_id_idx" ON "payload_llm_instructions_rels" USING btree ("admins_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "admins_sessions" CASCADE;
  DROP TABLE "admins" CASCADE;
  DROP TABLE "admins_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_rels" CASCADE;
  DROP TABLE "_media_v" CASCADE;
  DROP TABLE "_media_v_rels" CASCADE;
  DROP TABLE "folders" CASCADE;
  DROP TABLE "folders_rels" CASCADE;
  DROP TABLE "_folders_v" CASCADE;
  DROP TABLE "_folders_v_rels" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_rels" CASCADE;
  DROP TABLE "_tags_v" CASCADE;
  DROP TABLE "_tags_v_rels" CASCADE;
  DROP TABLE "parish_pages" CASCADE;
  DROP TABLE "parish_pages_rels" CASCADE;
  DROP TABLE "_parish_pages_v" CASCADE;
  DROP TABLE "_parish_pages_v_rels" CASCADE;
  DROP TABLE "events_gallery" CASCADE;
  DROP TABLE "events_social_links" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "events_rels" CASCADE;
  DROP TABLE "_events_v_version_gallery" CASCADE;
  DROP TABLE "_events_v_version_social_links" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "_events_v_rels" CASCADE;
  DROP TABLE "liturgies_times" CASCADE;
  DROP TABLE "liturgies" CASCADE;
  DROP TABLE "liturgies_rels" CASCADE;
  DROP TABLE "_liturgies_v_version_times" CASCADE;
  DROP TABLE "_liturgies_v" CASCADE;
  DROP TABLE "_liturgies_v_rels" CASCADE;
  DROP TABLE "catholic_calendar" CASCADE;
  DROP TABLE "catholic_calendar_rels" CASCADE;
  DROP TABLE "_catholic_calendar_v" CASCADE;
  DROP TABLE "_catholic_calendar_v_rels" CASCADE;
  DROP TABLE "donation_transactions" CASCADE;
  DROP TABLE "donation_transactions_rels" CASCADE;
  DROP TABLE "_donation_transactions_v" CASCADE;
  DROP TABLE "_donation_transactions_v_rels" CASCADE;
  DROP TABLE "parish_messages" CASCADE;
  DROP TABLE "parish_messages_rels" CASCADE;
  DROP TABLE "_parish_messages_v" CASCADE;
  DROP TABLE "_parish_messages_v_rels" CASCADE;
  DROP TABLE "parish_notifications_channels" CASCADE;
  DROP TABLE "parish_notifications" CASCADE;
  DROP TABLE "parish_notifications_rels" CASCADE;
  DROP TABLE "_parish_notifications_v_version_channels" CASCADE;
  DROP TABLE "_parish_notifications_v" CASCADE;
  DROP TABLE "_parish_notifications_v_rels" CASCADE;
  DROP TABLE "notification_subscribers" CASCADE;
  DROP TABLE "notification_subscribers_rels" CASCADE;
  DROP TABLE "_notification_subscribers_v" CASCADE;
  DROP TABLE "_notification_subscribers_v_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "payload_llm_instructions" CASCADE;
  DROP TABLE "payload_llm_instructions_rels" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_admins_role";
  DROP TYPE "public"."enum_admins_super_admin_office";
  DROP TYPE "public"."enum_parish_pages_status";
  DROP TYPE "public"."enum__parish_pages_v_version_status";
  DROP TYPE "public"."enum__parish_pages_v_published_locale";
  DROP TYPE "public"."enum_events_gallery_kind";
  DROP TYPE "public"."enum_events_social_links_platform";
  DROP TYPE "public"."enum_events_temporal_status";
  DROP TYPE "public"."enum_events_reminder_lead_days";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_gallery_kind";
  DROP TYPE "public"."enum__events_v_version_social_links_platform";
  DROP TYPE "public"."enum__events_v_version_temporal_status";
  DROP TYPE "public"."enum__events_v_version_reminder_lead_days";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum__events_v_published_locale";
  DROP TYPE "public"."enum_liturgies_status";
  DROP TYPE "public"."enum__liturgies_v_version_status";
  DROP TYPE "public"."enum__liturgies_v_published_locale";
  DROP TYPE "public"."enum_catholic_calendar_liturgical_color";
  DROP TYPE "public"."enum_catholic_calendar_observance_type";
  DROP TYPE "public"."enum_catholic_calendar_reminder_lead_days";
  DROP TYPE "public"."enum_catholic_calendar_status";
  DROP TYPE "public"."enum__catholic_calendar_v_version_liturgical_color";
  DROP TYPE "public"."enum__catholic_calendar_v_version_observance_type";
  DROP TYPE "public"."enum__catholic_calendar_v_version_reminder_lead_days";
  DROP TYPE "public"."enum__catholic_calendar_v_version_status";
  DROP TYPE "public"."enum__catholic_calendar_v_published_locale";
  DROP TYPE "public"."enum_donation_transactions_currency";
  DROP TYPE "public"."enum_donation_transactions_frequency";
  DROP TYPE "public"."enum_donation_transactions_payment_method";
  DROP TYPE "public"."enum_donation_transactions_status";
  DROP TYPE "public"."enum__donation_transactions_v_version_currency";
  DROP TYPE "public"."enum__donation_transactions_v_version_frequency";
  DROP TYPE "public"."enum__donation_transactions_v_version_payment_method";
  DROP TYPE "public"."enum__donation_transactions_v_version_status";
  DROP TYPE "public"."enum_parish_messages_status";
  DROP TYPE "public"."enum__parish_messages_v_version_status";
  DROP TYPE "public"."enum_parish_notifications_channels";
  DROP TYPE "public"."enum_parish_notifications_category";
  DROP TYPE "public"."enum_parish_notifications_status";
  DROP TYPE "public"."enum_parish_notifications_audience";
  DROP TYPE "public"."enum__parish_notifications_v_version_channels";
  DROP TYPE "public"."enum__parish_notifications_v_version_category";
  DROP TYPE "public"."enum__parish_notifications_v_version_status";
  DROP TYPE "public"."enum__parish_notifications_v_version_audience";
  DROP TYPE "public"."enum__parish_notifications_v_published_locale";
  DROP TYPE "public"."enum_payload_llm_instructions_entity_type";`)
}
