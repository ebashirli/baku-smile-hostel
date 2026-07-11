import Image from "next/image";
import { rooms } from "@/lib/data";

export default function Rooms() {
  return (
    <section id="rooms" className="2xl:mx-auto 2xl:max-w-[1600px]">
      <div className="section-label">Otaqlar</div>
      <h2 className="section-title">Qalma variantları</h2>
      <p className="section-sub">
        Bütün otaqlar təmiz, rahat və WiFi ilə təchiz olunmuşdur. Hamam və
        tualet koridorda, ümumidir.
      </p>
      <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3 xl:gap-10">
        {rooms.map((room) => (
          <div className="room-card" key={room.id}>
            <div className="room-thumb">
              <Image
                src={room.image}
                alt={room.name}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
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
