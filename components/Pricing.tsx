"use client";

import { useState } from "react";
import { pricingTabs } from "@/lib/data";

export default function Pricing() {
  const [activeTab, setActiveTab] = useState(pricingTabs[0].id);
  const active = pricingTabs.find((t) => t.id === activeTab)!;

  return (
    <section id="pricing" className="pricing-bg">
      <div className="section-label">Qiymətlər</div>
      <h2 className="section-title">Şəffaf qiymət siyasəti</h2>
      <p className="section-sub">
        Uzun müddət qaldıqca daha sərfəli. Gizli ödəniş yoxdur.
      </p>
      <div className="pricing-tabs">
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
      <div className="pricing-table">
        <div className="pt-head">
          <div>Müddət</div>
          <div>Cəmi</div>
          <div>{active.hasDaily ? "Gündəlik" : ""}</div>
        </div>
        {active.rows.map((row) => (
          <div className="pt-row" key={row.duration}>
            <div>{row.duration}</div>
            <div className={row.best ? "pt-best" : undefined}>
              {row.total}
              {row.best && <span className="pt-best-badge">Ən sərfəli</span>}
            </div>
            <div className={row.best ? "pt-best" : undefined}>
              {active.hasDaily ? row.daily : ""}
            </div>
          </div>
        ))}
      </div>
      <div className="pt-note">
        <strong>Çıxış saatı: 12:00</strong> — giriş saatından asılı olmayaraq.
        &nbsp;·&nbsp; Hamam və tualet koridorda, ümumidir. &nbsp;·&nbsp;
        <strong>Paltaryuyan:</strong> 1₼/saat — yuyucu vasitələr özünüzdə
        olmalıdır.
      </div>
    </section>
  );
}
