import "server-only";
import { cache } from "react";
import * as defaults from "@/lib/data/defaults";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { Mission, Profile, Program, Service, SiteSettings, Welcome } from "@/lib/types/content";

async function list<T>(table: string, columns: string, fallback: T[], activeOnly: boolean): Promise<T[]> {
  if (!isSupabaseConfigured) return fallback;
  let query = createPublicClient().from(table).select(columns).order("sort_order").order("created_at");
  if (activeOnly) query = query.eq("is_active", true);
  const { data, error } = await query;
  if (error) throw new Error(`Gagal memuat ${table}: ${error.message}`);
  return data as T[];
}

async function single<T>(table: string, fallback: T): Promise<T> {
  if (!isSupabaseConfigured) return fallback;
  const { data, error } = await createPublicClient().from(table).select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error(`Gagal memuat ${table}: ${error.message}`);
  return (data as T | null) ?? fallback;
}

export const getPrograms = () =>
  list<Program>("programs", "id, name, description", defaults.defaultPrograms, true);
export const getServices = () =>
  list<Service>("services", "id, name, description, icon, href", defaults.defaultServices, true);
export const getMissions = () =>
  list<Mission>("missions", "id, icon, text", defaults.defaultMissions, false);
export const getProfile = () => single<Profile>("profile_content", defaults.defaultProfile);
export const getWelcome = () => single<Welcome>("welcome_message", defaults.defaultWelcome);
export const getSettings = cache(() => single<SiteSettings>("site_settings", defaults.defaultSettings));
