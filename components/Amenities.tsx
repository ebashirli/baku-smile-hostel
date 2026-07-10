import { amenities } from "@/lib/data";

export default function Amenities() {
  return (
    <section id="amenities">
      <div className="section-label">Xidmətlər</div>
      <h2 className="section-title">Nə daxildir</h2>
      <div className="flex flex-col md:flex-row gap-8 mt-12">
        {amenities.map((item) => (
          <div className="am-card" key={item.name}>
            <div className="am-icon">{item.icon}</div>
            <div className="am-name">{item.name}</div>
            <div className="am-desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
