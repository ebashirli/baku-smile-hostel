"use client";

import { useState } from "react";
import { pricingTabs } from "@/lib/data";

export default function Pricing() {
  const [activeTab, setActiveTab] = useState(pricingTabs[0].id);
  const active = pricingTabs.find((t) => t.id === activeTab)!;

  return (
    <section id="pricing" className="pricing-bg">
      <div className="2xl:mx-auto 2xl:max-w-[1600px] text-center">
        <div className="section-label">Qiymətlər</div>
        <h2 className="section-title">Şəffaf qiymət siyasəti</h2>
        <div className="grid place-items-center">
          <p className="section-sub">
            Uzun müddət qaldıqca daha sərfəli. Gizli ödəniş yoxdur.
          </p>
          <div className="pricing-tabs lg:gap-3">
            {pricingTabs.map((tab) => (
              <button
                key={tab.id}
                className={`ptab${tab.id === activeTab ? " active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="pricing-table lg:max-w-2xl">
            <div
              className={"pt-head " + (active.hasDaily ? "" : "grid-cols-2!")}
            >
              <div>Müddət</div>
              <div>Cəmi</div>
              {active.hasDaily && <div> Gündəlik </div>}
            </div>
            {active.rows.map((row) => {
              return (
                <div
                  className={
                    "pt-row " + (active.hasDaily ? "" : "grid-cols-2!")
                  }
                  key={row.duration}
                >
                  <div>{row.duration}</div>
                  <div className={row.best ? "pt-best" : undefined}>
                    {row.total}
                    {row.best && (
                      <span className="pt-best-badge">Ən sərfəli</span>
                    )}
                  </div>
                  {active.hasDaily && (
                    <div className={row.best ? "pt-best" : undefined}>
                      {row.daily}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="pt-note lg:max-w-2xl">
            <strong>Çıxış saatı: 12:00</strong> — giriş saatından asılı
            olmayaraq. &nbsp;·&nbsp; Hamam və tualet koridorda, ümumidir.
            &nbsp;·&nbsp; <strong>Paltaryuyan:</strong> 1₼/saat — yuyucu
            vasitələr özünüzdə olmalıdır.
          </div>
        </div>
      </div>
    </section>
  );
}
