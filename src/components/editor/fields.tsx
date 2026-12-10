"use client";

import { useLayoutEffect, useRef } from "react";

/** Zone de texte qui grandit avec son contenu. */
export function AutoText({ id, label, value, onChange, placeholder, rows = 2, big, quote, ariaLabel }: {
  id: string; label?: string; value: string; onChange: (v: string) => void; placeholder?: string;
  rows?: number; big?: boolean; quote?: boolean; ariaLabel?: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + 2 + "px";
  }, [value]);
  const area = (
    <textarea ref={ref} id={id} rows={rows} value={value} placeholder={placeholder} aria-label={label ? undefined : ariaLabel || placeholder}
      className={[big && "big", quote && "quote"].filter(Boolean).join(" ") || undefined}
      onChange={(e) => onChange(e.target.value)} />
  );
  return label ? <label className="fl" htmlFor={id}>{label}{area}</label> : <div className="fl">{area}</div>;
}

export function TextField({ id, label, value, onChange, placeholder, className, ariaLabel }: {
  id: string; label?: string; value: string; onChange: (v: string) => void; placeholder?: string; className?: string; ariaLabel?: string;
}) {
  const input = (
    <input type="text" id={id} className={className} value={value} placeholder={placeholder} aria-label={label ? undefined : ariaLabel || placeholder}
      onChange={(e) => onChange(e.target.value)} />
  );
  return label ? <label className="fl" htmlFor={id}>{label}{input}</label> : <div className="fl">{input}</div>;
}

/** Un groupe du formulaire : titre, aide facultative, champs. */
export function Block({ title, hint, action, children }: { n?: number; title: string; hint?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="grp">
      <b>{title}{action}</b>
      {hint && <p className="hint">{hint}</p>}
      {children}
    </section>
  );
}

export function RemoveButton({ label, onClick, text = "Retirer" }: { label: string; onClick: () => void; text?: string }) {
  return <button className="mini-btn" type="button" title={label} aria-label={label} onClick={onClick}>{text}</button>;
}

export function AddButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return <button className="mini-btn add" type="button" onClick={onClick}>+ {children}</button>;
}
