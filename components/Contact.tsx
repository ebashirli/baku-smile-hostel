import { contact } from "@/lib/data";
import ReservationForm from "./ReservationForm";

export default function Contact() {
  return (
    <section id="contact" className="contact-bg">
      <div className="section-label">Əlaqə</div>
      <h2 className="section-title">Bizi tapın</h2>
      <div className="flex flex-col md:flex-row gap-8">
        {/* contact-grid */}
        <div>
          <div className="contact-item">
            <div className="ci-icon">📍</div>
            <div>
              <div className="ci-label">Ünvan</div>
              <div className="ci-val">{contact.address}</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="ci-icon">📞</div>
            <div>
              <div className="ci-label">Telefon</div>
              <div className="ci-val">{contact.phones[0]}</div>
              <div className="ci-val" style={{ marginTop: 3 }}>
                {contact.phones[1]}
              </div>
            </div>
          </div>
          <div className="contact-item">
            <div className="ci-icon">🚪</div>
            <div>
              <div className="ci-label">Çıxış saatı</div>
              <div className="ci-val">{contact.checkoutTime}</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="ci-icon">🕐</div>
            <div>
              <div className="ci-label">Resepşn</div>
              <div className="ci-val">{contact.reception}</div>
            </div>
          </div>
          <div className="map-wrap">
            <iframe
              src={contact.mapsEmbedUrl}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div>
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}
