import { contact } from "@/lib/data";
import ReservationForm from "./ReservationForm";

export default function Contact() {
  return (
    <section id="contact" className="contact-bg">
      <div className="2xl:mx-auto 2xl:max-w-[1600px]">
        <div className="section-label">Əlaqə</div>
        <h2 className="section-title">Bizi tapın</h2>
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-12 content-center w-fit mx-auto">
          <div className="flex flex-col gap-6 md:h-full">
            <div className="grid md:grid-cols-2">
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
            </div>
            <div className="w-full h-full">
              <iframe
                className="w-full h-full"
                src={contact.mapsEmbedUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="md:max-w-100">
            <ReservationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
