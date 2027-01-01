import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function uploadImage(supabase: SupabaseClient, file: File) {
  const extension = types[file.type];
  if (!extension) return { error: "Gambar harus JPG, PNG, atau WebP." };
  if (file.size > 3 * 1024 * 1024) return { error: "Ukuran gambar maksimal 3 MB." };
  const path = `${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
  if (error) return { error: `Unggah gagal: ${error.message}` };
  return { url: supabase.storage.from("media").getPublicUrl(path).data.publicUrl };
}

export async function removeImages(supabase: SupabaseClient, urls: unknown[]) {
  const paths = urls.flatMap((url) => {
    const path = typeof url === "string" ? url.split("/storage/v1/object/public/media/")[1] : undefined;
    return path ? [path] : [];
  });
  if (paths.length) await supabase.storage.from("media").remove(paths);
}
