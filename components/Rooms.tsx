import Image from "next/image";
import { rooms } from "@/lib/data";

export default function Rooms() {
  return (
    <section id="rooms">
      <div className="section-label">Otaqlar</div>
      <h2 className="section-title">Qalma variantları</h2>
      <p className="section-sub">
        Bütün otaqlar təmiz, rahat və WiFi ilə təchiz olunmuşdur. Hamam və
        tualet koridorda, ümumidir.
      </p>
      <div className="flex flex-col md:flex-row gap-8 mt-12">
        {/* rooms-grid */}
        {rooms.map((room) => (
          <div className="room-card" key={room.id}>
            <div className="room-thumb">
              <Image
                src={room.image}
                alt={room.name}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
              />
            </div>
            <div className="room-info">
              <div className="room-name">{room.name}</div>
              <div className="room-desc">{room.desc}</div>
              <div className="room-footer">
                <div className="room-price">
                  {room.price} <sup>{room.priceSuffix}</sup>
                </div>
                <a className="room-btn" href="#pricing">
                  Qiymətlər
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
