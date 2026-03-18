import * as React from "react";

export function BuyNumbers() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-xs text-slate-500">
        Home / <span className="text-slate-700">Phone Numbers</span> /{" "}
        <span className="font-semibold text-slate-800">Buy Numbers</span>
      </div>

      <h1 className="mt-3 text-xl font-semibold text-slate-900">
        Buy Numbers
      </h1>

      <section className="mt-6 overflow-hidden rounded-md border border-dashed border-slate-300 bg-white/60 p-8 text-center text-sm text-slate-500">
        This page is reserved for buying numbers. You can design this
        experience later.
      </section>
    </main>
  );
}

