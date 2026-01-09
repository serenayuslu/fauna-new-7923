import { Layout } from "../components/layout";
import { Link } from "wouter";

function VSaaS() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-32 relative grid-pattern">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-8">
              VSaaS
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-8">
              Venture Studio as a Service{" "}
              <span className="text-gradient">nedir?</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Explanation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-10">
                Venture Studio as a Service, kurumların sıfırdan bir girişim stüdyosu kurmak zorunda kalmadan, bu yapıyı dışarıdan bir ortakla birlikte çalıştırabilmesini sağlar.
              </p>
              
              <div className="p-8 bg-card border border-border rounded-2xl glow-green">
                <h3 className="font-heading text-lg font-bold mb-4 text-primary">
                  Fauna bu modeli şöyle uygular:
                </h3>
                <ul className="space-y-4">
                  {[
                    "Kurum için girişim kurma düzenini kurar",
                    "Fikirleri test eder",
                    "Gerçek girişimler çıkarır",
                    "Riskleri erken aşamada azaltır",
                    "Kurum içi ekipleri bu sürece dahil eder"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 bg-primary rounded-full" />
                      </span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="p-8 bg-card border border-border rounded-2xl">
                <h3 className="font-heading text-xl font-bold mb-6">
                  Bu sayede kurum:
                </h3>
                <div className="space-y-6">
                  {[
                    { icon: "💰", text: "Büyük yatırımlar yapmadan" },
                    { icon: "⏱️", text: "Uzun hazırlık süreçlerine girmeden" },
                    { icon: "🎯", text: "Yanlış fikirlerde zaman kaybetmeden" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-lg font-semibold text-primary">
                  yeni girişimler üretebilir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="py-20 bg-card/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="p-10 bg-card border border-primary/30 rounded-3xl glow-green">
            <p className="text-xl md:text-2xl leading-relaxed">
              Fauna'nın sunduğu Venture Studio as a Service modeli,{" "}
              <span className="text-primary font-bold">
                girişim stüdyosunu kurum içine almadan, sonuçlarından faydalanma imkânı sunar.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Daha fazla bilgi almak ister misiniz?
          </h2>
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

export default VSaaS;
