import { IconUsers } from "@tabler/icons-react"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"

const campaigns = [
    {
        title: "Sacred Annadaan Seva in Prayagraj",
        desc: "Feed thousands of pilgrims and saints at the holy city of Prayagraj. No soul shall go hungry in the land of the divine.",
        raised: 4_602,
        goal: 51_000,
        donors: 8,
        urgent: true,
        image: "/assets/images/campaigns/campaign-1.webp"
    },
    {
        title: "Annadaan Seva on Shani Jayanti at Prayagraj",
        desc: "Seek divine protection and blessings by sponsoring sacred meals on the auspicious day of Shani Jayanti.",
        raised: 1_13_768,
        goal: 5_00_000,
        donors: 186,
        urgent: false,
        image: "/assets/images/campaigns/campaign-2.webp"
    },
    {
        title: "Rebuild the Home of Mahadev in Kashi",
        desc: "Restore the 150-year-old Mahadev Temple in Kashi and revive the glory of one of India's most sacred shrines.",
        raised: 9_10_644,
        goal: 11_00_000,
        donors: 2_693,
        urgent: false,
        image: "/assets/images/campaigns/campaign-3.webp"
    },
    {
        title: "Restore the 1,000-Year-Old Radha Vallabh Temple",
        desc: "Help restore the ancient temple of Divine Love and preserve a thousand years of devotion and heritage.",
        raised: 28_500,
        goal: 2_00_000,
        donors: 67,
        new: true,
        image: "/assets/images/campaigns/campaign-4.webp"
    },
]

const Campaigns = () => {
  return (
    <section className="container mx-auto px-4 mt-20">
        <div className="text-3xl font-heading text-center">Current Campaigns</div>
        <div className="text-center mb-6">Every campaign is verified, transparent, and making a real difference on the ground.</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {campaigns.map((campaign, idx) => (
              <a href="#" key={idx} className="block relative border rounded-xl shadow-sm overflow-hidden hover:shadow-primary/40 hover:shadow-2xl transition-shadow duration-500">
                <img src={campaign.image} alt={campaign.title} className="w-full aspect-video object-cover" />
                <div className="absolute top-3 right-3 z-2">
                  {campaign.urgent && <Badge variant="destructive">Urgent</Badge>}
                  {campaign.new && <Badge variant="success">New</Badge>}
                </div>
                <div className="px-4 py-2">
                    <div className="text-lg font-heading mb-2">
                        {campaign.title}
                    </div>
                    <div>
                        {campaign.desc}
                    </div>

                    <div className="flex gap-2 items-center my-2">
                        <IconUsers className="size-4" /> {campaign.donors} Donors
                    </div>

                    <div className="flex gap-3 items-center">
                        <div className="flex-1 border-primary/50 bg-primary/10 rounded-full overflow-hidden p-1 mt-2">
                            <div style={{width: `${(campaign.raised / campaign.goal) * 100}%`, height: 10, minWidth: 10}} className="bg-primary transition-all duration-500 rounded-full"></div>
                        </div>
                        <div className="text-right text-sm leading-none">{Math.round((campaign.raised / campaign.goal) * 100)}%</div>
                    </div>
                </div>
              </a>
            ))}
        </div>
        <div className="mt-8 text-center">
            <div><em>Don't see a cause you're looking for?</em></div>
            <Button className="mt-2">Browse all 200+ campaign</Button>
        </div>
    </section>
  )
}

export default Campaigns