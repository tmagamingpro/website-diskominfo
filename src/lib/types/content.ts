import type { IconName } from "@/components/ui/Icon";

export type Program = { id: string; name: string; description: string };
export type Service = { id: string; name: string; description: string; icon: IconName; href: string };
export type Mission = { id: string; icon: IconName; text: string };
export type Profile = { history: string; vision: string; tagline: string };
export type Welcome = {
  body: string;
  leader_name: string;
  leader_title: string;
  photo_url: string | null;
  closing: string;
};
export type SiteSettings = {
  agency_name: string;
  logo_url: string | null;
  address: string;
  latitude: number;
  longitude: number;
  maps_url: string | null;
  phone: string | null;
  email: string | null;
  instagram_url: string | null;
  youtube_url: string | null;
  facebook_url: string | null;
};
