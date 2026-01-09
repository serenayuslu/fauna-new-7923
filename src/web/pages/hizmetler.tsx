import { Layout } from "../components/layout";
import { Link } from "wouter";

interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  items: string[];
}

function ServiceCard({ number, title, description, items }: ServiceCardProps) {
  return (
    <div className="group p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all hover:glow-green h-full flex flex-col">
      <span className="text-primary font-heading font-black text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
        {number}
      </span>
      <h3 className="font-heading text-2xl font-bold mt-4 mb-4">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed mb-6">
        {description}
      </p>
      <ul className="space-y-3 mt-auto">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3 text-sm">
            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
            <span className="text-muted-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Hizmetler() {
  const services: ServiceCardProps[] = [
    {
      number: "01",
      title: "Girişim Atölyesi Kurulumu",
      description: "Kurumunuz için girişim üretebilen bir yapı kurarız.",
      items: [
        "Girişim atölyesi modeli tasarımı",
        "Karar alma ve ilerleme düzeni",
        "Odak alanların belirlenmesi",
        "Yol haritası ve çalışma planı"
      ]
    },
    {
      number: "02",
      title: "Fikir Bulma ve Gerçeklik Testi",
      description: "Fikirleri sahada test eder, tutmayanı erken durdururuz.",
      items: [
        "Sorun ve ihtiyaç tespiti",
        "Müşteri görüşmeleri",
        "Fikir testleri",
        "Küçük denemeler",
        "Devam/durdur kararları"
      ]
    },
    {
      number: "03",
      title: "Girişim Kurma ve Büyütme",
      description: "Test edilmiş fikirleri gerçek girişimlere dönüştürürüz.",
      items: [
        "Girişimci ve ekip kurulumu",
        "Ürün geliştirme",
        "Pazara çıkış",
        "İlk müşteri ve gelir",
        "Gerekirse şirketleştirme"
      ]
    },
    {
      number: "04",
      title: "Büyüme, Yatırım ve Kuruma Devretme",
      description: "Girişim büyür, bilgi kurumda kalır.",
      items: [
        "Büyüme planı",
        "Yatırım hazırlığı",
        "Ekip genişletme",
        "Kuruma bilgi aktarımı",
        "Fauna'nın kademeli geri çekilmesi"
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-32 relative grid-pattern">
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-8">
              Hizmetler
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-8">
              Ne <span className="text-gradient">Yapıyoruz?</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Fauna, girişim kurma sürecini parçalara ayırır. İhtiyacınıza göre tek bir adımla başlayabilir ya da uçtan uca birlikte çalışabiliriz.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow Visual */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold text-center mb-16">
            Süreç <span className="text-gradient">Akışı</span>
          </h2>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {["Atölye Kurulumu", "Fikir Testi", "Girişim Kurma", "Devretme"].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-heading font-bold text-primary text-xl">{index + 1}</span>
                  </div>
                  <p className="font-heading font-semibold">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Hangi hizmeti seçeceğinizden emin değil misiniz?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Birlikte konuşalım, ihtiyacınıza en uygun yaklaşımı belirleyelim.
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

export default Hizmetler;
