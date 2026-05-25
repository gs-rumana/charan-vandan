import {
  IconBowl,
  IconCalendarEvent,
  IconRestore,
  IconUsers,
} from "@tabler/icons-react";

const cards = [
    {
        icon: IconUsers,
        title: "10,000+",
        description: "Donors",
    },
    {
        icon: IconCalendarEvent,
        title: "200+",
        description: "Campaigns",
    },
    {
        icon: IconRestore,
        title: "15+",
        description: "Temples Restored",
    },
    {
        icon: IconBowl,
        title: "5,00,000+",
        description: "Meals Served",
    },
]

const About = () => {
  return (
    <section className="container mx-auto px-4 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="text-lg leading-relaxed">
          <div className="text-3xl font-heading mb-4">
            Rooted in Faith. Driven by Service.
          </div>
          CharanVandan is a Section 8 Non-Profit Organisation registered under
          the Ministry of Corporate Affairs, Government of India. For over 8
          years, we have been connecting devoted hearts with verified causes.
          from restoring ancient temples to feeding the hungry at sacred
          pilgrimages.
          <br />
          We believe every act of giving, however small, carries the power to
          transform lives and honor the divine.
        </div>
        <div className="grid grid-cols-2 gap-4">
            {cards.map((card) => (
            <div key={card.title} className="bg-card border rounded-md p-4">
                <div>
                <card.icon />
                </div>
                <div className="mt-4">
                <div className="font-heading text-2xl">{card.title}</div>
                <p className="text-sm">{card.description}</p>
                </div>
            </div>
          ))}
        </div>
      </div>
        <div className="mt-8 text-center text-xl"><em>"Every rupee you give reaches the ground — verified, transparent, and impactful."</em></div>
    </section>
  );
};

export default About;
