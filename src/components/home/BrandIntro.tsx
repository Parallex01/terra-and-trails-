import {
    Compass,
    Mountain,
    Leaf,
    HeartHandshake,
  } from "lucide-react";
  
  import Container from "../../components/ui/Container";
  
  const features = [
    {
      icon: Compass,
      title: "Curated Journeys",
      description:
        "Thoughtfully designed itineraries that take you beyond the expected.",
    },
    {
      icon: Mountain,
      title: "Remarkable Destinations",
      description:
        "Discover breathtaking landscapes, hidden retreats and extraordinary places.",
    },
    {
      icon: Leaf,
      title: "Meaningful Travel",
      description:
        "Explore the world with respect for nature, wildlife and local cultures.",
    },
    {
      icon: HeartHandshake,
      title: "Personalised Experiences",
      description:
        "Create memorable journeys shaped around your individual interests.",
    },
  ];
  
  export default function BrandIntro() {
    return (
      <section
  id="brand-intro"
  className="section-padding bg-dark"
>
  
        {/* Introduction */}
  
        <div className="bg-dark py-20 text-ivory md:py-28">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
  
              <div>
                <p className="mb-6 text-[11px] uppercase tracking-[0.25em] text-gold">
                  The Terra & Trails Way
                </p>
  
                <h2 className="font-serif text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
                  The art of travelling differently.
                </h2>
              </div>
  
              <div>
  <p className="text-base italic leading-8 text-ivory/70">
    We believe travel is more than reaching a
    destination. It is about the places that inspire
    us, the people we meet and the memories we
    carry home.
  </p>

  <p className="mt-6 text-base italic leading-8 text-ivory/70">
    At Terra & Trails, we bring together remarkable
    destinations, meaningful experiences and
    thoughtfully curated journeys for travellers
    who seek something beyond the ordinary.
  </p>
</div>
  
            </div>
          </Container>
        </div>
  
        {/* Features */}
  
        <div className="bg-forest py-16 text-ivory md:py-20">
          <Container>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
  
              {features.map((feature, index) => {
                const Icon = feature.icon;
  
                return (
                  <article
                    key={feature.title}
                    className={`lg:pr-8 ${
                      index !== 0
                        ? "lg:border-l lg:border-white/15 lg:pl-8"
                        : ""
                    }`}
                  >
                    <Icon
                      size={36}
                      strokeWidth={1}
                      className="mb-6 text-gold"
                    />
  
                    <h3 className="font-serif text-3xl">
                      {feature.title}
                    </h3>
  
                    <p className="mt-4 text-sm leading-7 text-ivory/65">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
  
            </div>
          </Container>
        </div>
  
      </section>
    );
  }