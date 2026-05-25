const links = [
  {
    group: "Quick Links",
    items: [
      {
        title: "About Us",
        href: "#",
      },
      {
        title: "How It Works",
        href: "#",
      },
      {
        title: "Start a Campaign",
        href: "#",
      },
      {
        title: "Our Blogs",
        href: "#",
      },
      {
        title: "Contact Us",
        href: "#",
      },
    ],
  },
  {
    group: "Information Links",
    items: [
      {
        title: "Login",
        href: "#",
      },
      {
        title: "Refund & Returns Policy",
        href: "#",
      },
      {
        title: "Terms & Conditions",
        href: "#",
      },
      {
        title: "Privacy Policy",
        href: "#",
      },
    ],
  },
  {
    group: "Social Media",
    items: [
      {
        title: "Instagram",
        href: "#",
      },
      {
        title: "Facebook",
        href: "#",
      },
      {
        title: "Whatsapp",
        href: "#",
      },
      {
        title: "X (Formally Twitter)",
        href: "#",
      },
      {
        title: "YouTube",
        href: "#",
      },
    ],
  },
  {
    group: "Legal",
    items: [
      {
        title: "Licence",
        href: "#",
      },
      {
        title: "Privacy",
        href: "#",
      },
      {
        title: "Cookies",
        href: "#",
      },
      {
        title: "Security",
        href: "#",
      },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="container mx-auto mt-20">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:col-span-3">
        {links.map((link, index) => (
          <div key={index} className="space-y-4 text-sm">
            <span className="block font-medium">{link.group}</span>
            {link.items.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-muted-foreground hover:text-primary block duration-150"
              >
                <span>{item.title}</span>
              </a>
            ))}
          </div>
        ))}
      </div>

      <img src="/assets/svg/temples.svg" alt="Illustration of Indian temples" className="w-full mt-8" />
    </footer>
  );
};

export default Footer;
