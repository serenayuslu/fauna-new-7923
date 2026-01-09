import { Link } from "wouter";
import { Layout } from "../components/layout";

function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center grid-pattern overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
          <div className="max-w-4xl">
            <div className="opacity-0 animate-fade-up">
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-8">
                Venture Studio as a Service
              </span>
            </div>
            
            <h1 className="opacity-0 animate-fade-up stagger-1 font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] tracking-tight mb-8">
              Kurumlar için girişim stüdyosunu{" "}
              <span className="text-gradient">hizmet olarak</span>{" "}
              sunuyoruz.
            </h1>
            
            <p className="opacity-0 animate-fade-up stagger-2 text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 max-w-2xl">
              Fikirleri test ediyor, gerçek girişimlere dönüştürüyor ve bu yetkinliği kurumunuzda kalıcı hale getiriyoruz.
            </p>
            
            <div className="opacity-0 animate-fade-up stagger-3 flex flex-wrap gap-4">
              <Link
                href="/nasil-calisiyoruz"
                className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25"
              >
                Nasıl çalışıyoruz?
              </Link>
              <Link
                href="/iletisim"
                className="px-8 py-4 border border-border text-foreground font-semibold rounded-lg hover:bg-card transition-colors"
              >
                Bizimle konuşun
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fauna Ne Yapar Section */}
      <section className="py-32 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              Fauna <span className="text-gradient">Ne Yapar?</span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Fauna, kurumların inovasyonu sadece konuştuğu değil, gerçekten hayata geçirdiği bir çalışma düzeni kurar.
            </p>
            <div className="mt-8 p-6 bg-card border border-border rounded-2xl inline-block">
              <p className="text-lg font-medium text-foreground">
                Bizim işimiz fikir anlatmak değil,{" "}
                <span className="text-primary font-bold">iş kurmaktır.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Neden VSaaS Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Neden <span className="text-gradient">Venture Studio as a Service?</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                number: "01",
                title: "Sıfırdan ekip ve yapı kurmak zorunda kalmazsınız",
                description: "Hazır bir ekip ve kanıtlanmış bir metodoloji ile hemen işe başlarsınız."
              },
              {
                number: "02",
                title: "Yanlış fikirlere büyük bütçeler harcamazsınız",
                description: "Fikirler erken aşamada test edilir, sadece işe yarayanlar büyütülür."
              },
              {
                number: "03",
                title: "Girişimler kurum içi bürokrasiye takılmaz",
                description: "Hızlı hareket edebilen, çevik bir yapı ile girişimler hayata geçer."
              },
              {
                number: "04",
                title: "Fauna gittiğinde bilgi sizde kalır",
                description: "Kurumunuzda kalıcı yetkinlik oluşturuyoruz. Bu iş birliği, geçici değil."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all hover:glow-green"
              >
                <span className="text-primary font-heading font-black text-5xl opacity-20 group-hover:opacity-40 transition-opacity">
                  {item.number}
                </span>
                <h3 className="font-heading text-xl font-bold mt-4 mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-card/50 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Yeni bir girişim mi kurmak istiyorsunuz?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Elinizde bir fikir olsun ya da olmasın, birlikte bakabiliriz.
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

export default Index;
