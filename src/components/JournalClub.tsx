import { FormEvent } from "react";
import { journalClub } from "@/content.config";

export default function JournalClub() {
  const { form } = journalClub;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const bodyLines = form.fields.map(
      (f) => `${f.label}: ${data.get(f.name) ?? ""}`
    );
    window.location.href = `mailto:${form.mailto}?subject=${encodeURIComponent(
      "Journal Club Application"
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  }

  const inputClass =
    "mt-1.5 w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-steel";

  return (
    <div className="mx-auto max-w-layout px-4 py-24">
      <h2 className="text-3xl font-semibold tracking-tight">
        {journalClub.title}
      </h2>

      <div className="mt-10 max-w-xl rounded-xl border border-line bg-white p-6">
        <h3 className="text-lg font-medium">{form.heading}</h3>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          {form.fields.map((f) => (
            <label key={f.name} className="block text-sm text-ink/70">
              <span>
                {f.label}
                {f.required ? " *" : ""}
                {f.hint && (
                  <span className="ml-2 text-ink/40">{f.hint}</span>
                )}
              </span>
              {f.type === "textarea" ? (
                <textarea
                  name={f.name}
                  rows={4}
                  placeholder={f.placeholder}
                  className={inputClass}
                />
              ) : (
                <input
                  name={f.name}
                  type={f.type}
                  required={f.required}
                  placeholder={f.placeholder}
                  className={inputClass}
                />
              )}
            </label>
          ))}
          <button
            type="submit"
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-90"
          >
            {form.submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}
