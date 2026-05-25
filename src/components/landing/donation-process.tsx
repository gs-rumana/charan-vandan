import { IconSearch, IconCircleCheckFilled, IconShoppingCart, IconCreditCardHand } from "@tabler/icons-react"

const STEPS_DATA = [
    { 
        label: "Discover a Cause", 
        desc: "Browse through our verified campaigns and find one that resonates with your heart — be it food, temples, education, or disaster relief.",
        icon: IconSearch
    },
    { 
        label: "Add & Confirm", 
        desc: "Select the amount you wish to donate and add it to your giving cart. Every rupee counts.",
        icon: IconShoppingCart
    },
    { 
        label: "Donate Securely", 
        desc: "Complete your payment through our 100% secure checkout. UPI, cards, and net banking — all accepted.",
        icon: IconCreditCardHand
    },
    { 
        label: "Track Your Impact", 
        desc: "Receive real-time updates, photos, and reports from the ground. Know exactly where your money went.",
        icon: IconCircleCheckFilled
    },
]

const DonationProcess = () => {
    return (
        <section className="container mx-auto px-4 mt-20">
            <div className="text-3xl font-heading text-center mb-2">How to Donate</div>
            <div className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
                Four simple steps to make your contribution reach the right hands and create a meaningful difference in people's lives.
            </div>

            <div className="max-w-3xl mx-auto relative px-4 sm:px-8">
                {STEPS_DATA.map((step, idx) => {
                    const Icon = step.icon
                    const isLast = idx === STEPS_DATA.length - 1

                    return (
                        <div key={idx} className="relative flex gap-6 sm:gap-10 pb-16 last:pb-0">
                            <div className="flex flex-col items-center relative z-10">
                                <div className="step-icon-container w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center text-muted-foreground shadow-sm shrink-0">
                                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                                </div>
                                {!isLast && (
                                    <div className="absolute top-14 sm:top-16 -bottom-16 left-1/2 -translate-x-1/2 w-1 bg-primary/50 rounded-full">
                                        <div className="w-full bg-primary rounded-full origin-top" />
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 pt-3.5">
                                <h3 className="text-xl sm:text-2xl font-bold mb-2 font-heading">{step.label}</h3>
                                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className="mt-8 text-center"><em>All transactions are encrypted and secured. Your trust is our biggest responsibility.</em></div>
        </section>
    )
}

export default DonationProcess