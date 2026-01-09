import { Layout } from "../components/layout";
import { Link } from "wouter";

interface PackageCardProps {
  name: string;
  tagline: string;
  features: string[];
  featured?: boolean;
}

function PackageCard({ name, tagline, features, featured }: PackageCardProps) {
  return (
    <div
      className={`relative p-8 bg-card border rounded-2xl h-full flex flex-col transition-all ${
        featured
          ? "border-primary glow-green"
          : "border-border hover:border-primary/50"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-8 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
          Önerilen
        </span>
      )}
      
      <h3 className="font-heading text-2xl font-bold mb-3">{name}</h3>
      <p className="text-muted-foreground mb-8">{tagline}</p>
      
      <ul className="space-y-4 mt-auto mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-primary mt-0.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <Link
        href="/iletisim"
        className={`w-full py-4 text-center font-semibold rounded-lg transition-colors ${
          featured
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border hover:bg-muted"
        }`}
      >
        İletişime Geçin
      </Link>
    </div>
  );
}

function Paketler() {
  const packages: PackageCardProps[] = [
    {
      name: "Keşif Paketi",
      tagline: "Fikirleri test etmek isteyen kurumlar için",
      features: [
        "Fikir bulma ve test süreci",
        "Kısa vadeli çalışma",
        "Düşük risk"
      ]
    },
    {
      name: "Girişim Kurma Paketi",
      tagline: "Fikirden gerçek girişime",
      features: [
        "Test edilmiş fikir",
        "Ekip ve ürün kurulumu",
        "İlk müşteri ve gelir"
      ],
      featured: true
    },
    {
      name: "Girişim Stüdyosu Ortaklığı",
      tagline: "Uzun vadeli Venture Studio as a Service modeli",
      features: [
        "Girişim atölyesi kurulumu",
        "Sürekli girişim üretimi",
        "Kurum içinde kalıcı yetkinlik"
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-32 relative grid-pattern">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-8">
              Paketler
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-8">
              Hizmet <span className="text-gradient">Paketleri</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              İhtiyacınıza göre esnek çalışma modelleri sunuyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <PackageCard key={index} {...pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 bg-card/50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-bold text-center mb-12">
            Hangi paket <span className="text-gradient">size uygun?</span>
          </h2>
          
          <div className="space-y-6">
            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-heading font-bold text-lg mb-2">Keşif Paketi</h3>
              <p className="text-muted-foreground">
                "Bir fikrimiz var ama gerçekten işe yarar mı emin değiliz" diyorsanız, bu paketle başlayın.
              </p>
            </div>
            
            <div className="p-6 bg-card border border-primary/50 rounded-xl glow-green">
              <h3 className="font-heading font-bold text-lg mb-2 text-primary">Girişim Kurma Paketi</h3>
              <p className="text-muted-foreground">
                Fikri test ettiniz, şimdi gerçek bir girişime dönüştürmek istiyorsunuz. Bu paket tam size göre.
              </p>
            </div>
            
            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-heading font-bold text-lg mb-2">Girişim Stüdyosu Ortaklığı</h3>
              <p className="text-muted-foreground">
                Sürekli olarak yeni girişimler üretmek ve bu yetkinliği kurum içinde kalıcı hale getirmek istiyorsanız, uzun vadeli ortaklık modeli ideal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Özel bir ihtiyacınız mı var?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Size özel bir çalışma modeli tasarlayabiliriz.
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

export default Paketler;
