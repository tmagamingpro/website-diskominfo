"use client";

import { useActionState, type ReactNode } from "react";
import type { FormState } from "@/lib/admin/actions";
import type { Field } from "@/lib/admin/resources";
import { button, card, danger, input } from "./ui";

type Action = (state: FormState, formData: FormData) => Promise<FormState>;
type Values = Record<string, unknown>;

function Status({ state }: { state: FormState }) {
  return (
    <>
      {state.error && <p role="alert" className="text-red-700">{state.error}</p>}
      {state.success && <p role="status" className="text-green-700">{state.success}</p>}
    </>
  );
}

export function RecordForm({ action, fields, initial }: { action: Action; fields: Field[]; initial: Values }) {
  const [state, formAction, pending] = useActionState(action, {});
  // Setelah gagal, isian terakhir dipertahankan
  const values: Values = state.values ?? initial;
  const checked = (name: string) => (state.values ? state.values[name] === "on" : Boolean(initial[name]));

  return (
    <form action={formAction} className={`${card} flex max-w-2xl flex-col gap-4`}>
      {fields.map((field) => {
        const value = String(values[field.name] ?? "");
        const common = {
          name: field.name,
          required: field.required,
          defaultValue: value,
          className: input,
        };
        const controlKey = `${field.name}:${value}`;
        let control: ReactNode;
        if (field.type === "textarea") {
          control = (
            <textarea
              key={controlKey}
              {...common}
              rows={field.name === "content" || field.name === "history" ? 14 : 4}
              maxLength={field.max}
            />
          );
        } else if (field.type === "select") {
          control = (
            <select key={controlKey} {...common}>
              {field.options!.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          );
        } else if (field.type === "checkbox") {
          control = <input type="checkbox" name={field.name} defaultChecked={checked(field.name)} key={String(checked(field.name))} className="size-5" />;
        } else if (field.type === "image") {
          const url = initial[field.name] as string | null | undefined;
          control = (
            <span className="flex flex-col gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {url && <img src={url} alt="" className="h-32 w-fit rounded object-cover" />}
              <input type="file" name={field.name} accept="image/jpeg,image/png,image/webp" />
              {url && (
                <span className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name={`${field.name}__remove`} /> Hapus gambar
                </span>
              )}
            </span>
          );
        } else {
          const type = { number: "number", email: "email", datetime: "datetime-local" }[field.type as string] ?? "text";
          control = (
            <input
              key={controlKey}
              {...common}
              type={type}
              step={type === "number" ? "any" : undefined}
            />
          );
        }
        return (
          <label key={field.name} className="flex flex-col gap-1">
            <span className="font-medium">{field.label}</span>
            {control}
            {field.help && <small className="text-slate-500">{field.help}</small>}
          </label>
        );
      })}
      <Status state={state} />
      <button className={`${button} self-start`} disabled={pending}>{pending ? "Menyimpan..." : "Simpan"}</button>
    </form>
  );
}

export function LoginForm({ action }: { action: Action }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className={`${card} flex w-full max-w-sm flex-col gap-4`}>
      <h1 className="text-xl font-bold">Login Admin</h1>
      <label>Email<input className={input} name="email" type="email" autoComplete="username" defaultValue={state.values?.email} required /></label>
      <label>Kata sandi<input className={input} name="password" type="password" autoComplete="current-password" required /></label>
      <Status state={state} />
      <button className={button} disabled={pending}>{pending ? "Masuk..." : "Masuk"}</button>
    </form>
  );
}

export function MessageForm({ action, status, note }: { action: Action; status: string; note: string }) {
  const [state, formAction, pending] = useActionState(action, {});
  const current = state.values ?? { status, internal_note: note };
  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label>Status
        <select name="status" className={input} key={current.status} defaultValue={current.status}>
          <option value="baru">Baru</option>
          <option value="diproses">Diproses</option>
          <option value="selesai">Selesai</option>
          <option value="arsip">Arsip</option>
        </select>
      </label>
      <label>Catatan internal
        <textarea name="internal_note" rows={4} maxLength={2000} className={input} key={current.internal_note} defaultValue={current.internal_note} />
      </label>
      <Status state={state} />
      <button className={`${button} self-start`} disabled={pending}>Simpan</button>
    </form>
  );
}

export function UserForm({ action, user, isSelf }: {
  action: Action;
  user?: { name: string; email: string; role: string; is_active: boolean };
  isSelf?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const v = state.values;
  const role = v?.role ?? user?.role ?? "editor";
  const isActive = v ? v.is_active === "on" : (user?.is_active ?? true);
  return (
    <form action={formAction} className={`${card} flex max-w-xl flex-col gap-4`}>
      <label>Nama<input name="name" className={input} defaultValue={v?.name ?? user?.name} required maxLength={100} /></label>
      <label>Email<input name="email" type="email" className={input} defaultValue={v?.email ?? user?.email} required readOnly={Boolean(user)} /></label>
      <label>{user ? "Kata sandi baru (opsional)" : "Kata sandi"}
        <input name="password" type="password" autoComplete="new-password" className={input} minLength={10} required={!user} />
      </label>
      <label>Peran
        <select name="role" className={input} key={role} defaultValue={role} disabled={isSelf}>
          <option value="editor">Editor (artikel, program, layanan, pesan)</option>
          <option value="superadmin">Superadmin (semua)</option>
        </select>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="is_active" key={String(isActive)} defaultChecked={isActive} disabled={isSelf} /> Akun aktif
      </label>
      <Status state={state} />
      <button className={`${button} self-start`} disabled={pending}>Simpan</button>
    </form>
  );
}

export function DeleteButton({ action }: { action: () => Promise<void> }) {
  return (
    <form action={action} onSubmit={(event) => { if (!confirm("Hapus permanen?")) event.preventDefault(); }}>
      <button className={danger}>Hapus</button>
    </form>
  );
}
