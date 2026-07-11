import { amenities } from "@/lib/data";

export default function Amenities() {
  return (
    <section id="amenities" className="2xl:mx-auto 2xl:max-w-[1600px]">
      <div className="section-label">Xidmətlər</div>
      <h2 className="section-title">Nə daxildir</h2>
      <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-4 xl:gap-10">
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
