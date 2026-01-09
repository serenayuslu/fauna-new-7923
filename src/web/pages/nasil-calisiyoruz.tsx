import { Layout } from "../components/layout";
import { Link } from "wouter";

function NasilCalisiyoruz() {
  const steps = [
    {
      number: "01",
      title: "Anlıyoruz",
      description: "Kurumunuzun hedeflerini, mevcut durumunu ve beklentilerini derinlemesine anlıyoruz. Doğru soruları sorarak, gerçek ihtiyaçları ortaya çıkarıyoruz.",
      color: "from-emerald-500/20 to-emerald-600/5"
    },
    {
      number: "02",
      title: "Test ediyoruz",
      description: "Fikirleri teoride değil, sahada test ediyoruz. Müşteri görüşmeleri yapıyor, küçük denemeler gerçekleştiriyoruz. İşe yaramayanları erken durduruyor, potansiyel olanları belirliyoruz.",
      color: "from-cyan-500/20 to-cyan-600/5"
    },
    {
      number: "03",
      title: "Kuruyoruz",
      description: "Test edilmiş fikirleri gerçek girişimlere dönüştürüyoruz. Ekip kuruluyor, ürün geliştiriliyor, ilk müşteriler kazanılıyor.",
      color: "from-amber-500/20 to-amber-600/5"
    },
    {
      number: "04",
      title: "Devrediyoruz",
      description: "Girişim büyürken, bilgiyi ve yetkinliği kuruma aktarıyoruz. Fauna kademeli olarak geri çekilirken, kurumda kalıcı bir yapı bırakıyoruz.",
      color: "from-violet-500/20 to-violet-600/5"
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-32 relative grid-pattern">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-8">
              Süreç
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-8">
              Nasıl <span className="text-gradient">Çalışıyoruz?</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Dört adımlı bir süreçle, fikri gerçek bir girişime dönüştürüyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative p-10 rounded-3xl bg-gradient-to-r ${step.color} border border-border overflow-hidden group`}
              >
                {/* Large background number */}
                <span className="absolute -right-8 -bottom-12 font-heading font-black text-[12rem] leading-none opacity-5 group-hover:opacity-10 transition-opacity select-none">
                  {step.number}
                </span>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="w-14 h-14 bg-card border border-border rounded-xl flex items-center justify-center">
                      <span className="font-heading font-bold text-primary text-lg">{step.number}</span>
                    </span>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold">
                      {step.title}
                    </h2>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Timeline */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold text-center mb-16">
            Yolculuğun <span className="text-gradient">Özeti</span>
          </h2>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/30 to-transparent hidden md:block" />
            
            <div className="grid md:grid-cols-4 gap-8 text-center relative z-10">
              {["Anlıyoruz", "Test ediyoruz", "Kuruyoruz", "Devrediyoruz"].map((step, index) => (
                <div key={index} className="relative">
                  <div className="w-12 h-12 bg-primary text-primary-foreground font-heading font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                    {index + 1}
                  </div>
                  <p className="font-heading font-semibold">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold text-center mb-16">
            Temel <span className="text-gradient">İlkelerimiz</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Sonuç Odaklılık",
                description: "Sunum yapmak değil, iş kurmak için buradayız."
              },
              {
                icon: "⚡",
                title: "Hız",
                description: "Bürokrasi yerine hızlı test ve öğrenme döngüleri."
              },
              {
                icon: "🤝",
                title: "Bilgi Aktarımı",
                description: "Gittiğimizde bilgi ve yetkinlik sizde kalır."
              }
            ].map((principle, index) => (
              <div key={index} className="p-8 bg-card border border-border rounded-2xl text-center hover:border-primary/50 transition-colors">
                <span className="text-4xl mb-6 block">{principle.icon}</span>
                <h3 className="font-heading text-xl font-bold mb-3">{principle.title}</h3>
                <p className="text-muted-foreground">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Sürecin nasıl işlediğini görmek ister misiniz?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Bir görüşme ayarlayalım, sizin için nasıl çalışacağımızı anlatalım.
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

export default NasilCalisiyoruz;
