import { Layout } from "../components/layout";
import { Link } from "wouter";

function Hakkimizda() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-32 relative grid-pattern">
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-8">
              Hakkımızda
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-8">
              Biz <span className="text-gradient">Fauna</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Main Statement */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="p-12 bg-card border border-border rounded-3xl">
            <p className="text-2xl md:text-3xl leading-relaxed font-medium">
              Fauna, girişim kurmayı bir danışmanlık faaliyeti olarak değil,{" "}
              <span className="text-primary">bir uygulama disiplini</span>{" "}
              olarak görür.
            </p>
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-xl text-muted-foreground leading-relaxed">
                Bizim için başarı, kurulan girişimlerin{" "}
                <span className="text-foreground font-semibold">gerçekten yaşamasıdır.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
                Yaklaşımımız
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Pek çok kurum inovasyondan bahseder, workshop yapar, raporlar hazırlar. Ama sonuç? Çoğu zaman sadece sunum dosyaları.
                </p>
                <p>
                  Fauna farklı çalışır. Biz fikir sunmayız, <span className="text-foreground font-medium">iş kurarız</span>. Teori yerine uygulama, bürokrasi yerine hız, sunum yerine sonuç.
                </p>
                <p>
                  Her girişim için risk alır, kaynak ayırır, ekip kurar ve o girişimin gerçekten ayakta kalması için çalışırız.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              {[
                { label: "Danışmanlık Değil", value: "Uygulama" },
                { label: "Sunum Değil", value: "Sonuç" },
                { label: "Teori Değil", value: "Pratiği" }
              ].map((item, index) => (
                <div key={index} className="p-6 bg-card border border-border rounded-xl flex items-center justify-between">
                  <span className="text-muted-foreground line-through">{item.label}</span>
                  <span className="font-heading font-bold text-xl text-primary">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-16">
            Değerlerimiz
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🔨",
                title: "Yaparak Öğrenmek",
                description: "Her girişim bize ve kuruma yeni şeyler öğretir."
              },
              {
                icon: "🎯",
                title: "Dürüstlük",
                description: "İşe yaramayan fikri erken söyleriz. Zaman kaybettirmeyiz."
              },
              {
                icon: "🤲",
                title: "Ortaklık",
                description: "Müşteri değil, ortak gibi çalışırız."
              },
              {
                icon: "📈",
                title: "Kalıcılık",
                description: "Gittiğimizde arkamızda çalışan bir yapı bırakırız."
              }
            ].map((value, index) => (
              <div key={index} className="p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-colors">
                <span className="text-4xl block mb-6">{value.icon}</span>
                <h3 className="font-heading text-lg font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-card/50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-12">
            Kimlerle <span className="text-gradient">Çalışıyoruz?</span>
          </h2>
          
          <div className="space-y-6">
            {[
              "Orta ve büyük ölçekli şirketler",
              "\"İnovasyon yapıyoruz ama somut sonuç alamıyoruz\" diyen kurumlar",
              "Yeni gelir alanları oluşturmak isteyen yönetim ekipleri"
            ].map((audience, index) => (
              <div key={index} className="p-6 bg-card border border-border rounded-xl flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-lg">{audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Tanışmak ister misiniz?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Kurumunuzun ihtiyaçlarını dinlemek ve Fauna'nın nasıl yardımcı olabileceğini anlatmak isteriz.
          </p>
          <Link
            href="/iletisim"
            className="inline-block px-10 py-5 bg-primary text-primary-foreground font-bold text-lg rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25"
          >
            Bizimle Konuşun
          </Link>
        </div>
      </section>
    </Layout>
  );
}

export default Hakkimizda;
