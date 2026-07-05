"use client";

import { useState } from "react";
import type { Exchange } from "@/types/exchange";
import { AffiliateCta } from "@/components/exchanges/AffiliateCta";

export function ExchangeCompareTable({ exchanges }: { exchanges: Exchange[] }) {
  const [mode, setMode] = useState<"beginner" | "advanced">("beginner");

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-line">
        <button onClick={() => setMode("beginner")} className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "beginner" ? "bg-ink text-white" : "text-muted"}`}>
          新手模式
        </button>
        <button onClick={() => setMode("advanced")} className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "advanced" ? "bg-ink text-white" : "text-muted"}`}>
          进阶模式
        </button>
      </div>
      <div className="grid gap-4 lg:hidden">
        {exchanges.map((exchange) => (
          <div key={exchange.slug} className="rounded-3xl border border-line bg-white p-5">
            <h3 className="text-xl font-semibold text-ink">{exchange.name}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="font-semibold text-ink">适合人群</dt><dd className="mt-1 text-muted">{exchange.suitableFor.join("、")}</dd></div>
              <div><dt className="font-semibold text-ink">KYC</dt><dd className="mt-1 text-muted">{exchange.kyc.notes}</dd></div>
              {mode === "advanced" ? (
                <>
                  <div><dt className="font-semibold text-ink">现货费率</dt><dd className="mt-1 text-muted">{exchange.fees.spot}</dd></div>
                  <div><dt className="font-semibold text-ink">合约费率</dt><dd className="mt-1 text-muted">{exchange.fees.futures}</dd></div>
                </>
              ) : null}
            </dl>
            <div className="mt-5">
              <AffiliateCta linkId={exchange.affiliate.linkId} exchangeSlug={exchange.slug} placement="compare_mobile" />
            </div>
          </div>
        ))}
      </div>
      <div className="hidden overflow-hidden rounded-3xl border border-line bg-white lg:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-ink text-white">
            <tr>
              <th className="p-4">交易所</th>
              <th className="p-4">适合人群</th>
              <th className="p-4">KYC/地区</th>
              {mode === "advanced" ? <th className="p-4">费用说明</th> : <th className="p-4">产品支持</th>}
              <th className="p-4">返佣入口</th>
            </tr>
          </thead>
          <tbody>
            {exchanges.map((exchange) => (
              <tr key={exchange.slug} className="border-t border-line align-top">
                <td className="p-4 font-semibold text-ink">{exchange.name}</td>
                <td className="p-4 text-muted">{exchange.suitableFor.join("、")}</td>
                <td className="p-4 text-muted">{exchange.kyc.notes}<br />{exchange.regions.notes}</td>
                <td className="p-4 text-muted">
                  {mode === "advanced" ? (
                    <span>{exchange.fees.spot}<br />{exchange.fees.futures}</span>
                  ) : (
                    exchange.products.join("、")
                  )}
                </td>
                <td className="p-4"><AffiliateCta linkId={exchange.affiliate.linkId} exchangeSlug={exchange.slug} placement="compare_table" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
