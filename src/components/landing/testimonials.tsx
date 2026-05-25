import { cn } from "@/lib/utils";
import { IconStar } from "@tabler/icons-react";
import * as React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface TestimonialData {
  id: number;
  name: string;
  location: string;
  image: string;
  review: string;
  rating: number;
}

const testimonials: TestimonialData[] = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Delhi",
    image: "https://notion-avatars.netlify.app/api/avatar?preset=female-2",
    review:
      "I donated for the Kashi Temple renovation and received weekly photo updates. For the first time I felt my money actually reached the temple. Truly transparent.",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    location: "Mumbai",
    image: "https://notion-avatars.netlify.app/api/avatar?preset=male-2",
    review:
      "CharanVandan made it so easy to contribute to Annadaan Seva during Mahashivratri. The 80G receipt came within 24 hours. Will donate again.",
    rating: 5.0,
  },
  {
    id: 3,
    name: "Anita Gupta",
    location: "Jaipur",
    image: "https://notion-avatars.netlify.app/api/avatar?preset=female-3",
    review:
      "I was skeptical at first but the NGO verification badge gave me confidence. My family now donates every month through their monthly giving program.",
    rating: 4.8,
  },
  {
    id: 4,
    name: "Vikram Singh",
    location: "Varanasi",
    image: "https://notion-avatars.netlify.app/api/avatar?preset=male-4",
    review:
      "Seeing the Mahadev Temple being restored with my own contribution is a feeling beyond words. Jai Mahadev. Keep doing this sacred work.",
    rating: 4.9,
  },
];

const RatingStars = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, index) => (
      <IconStar
        key={index}
        className={cn(
          "size-4 text-primary/50",
          index < Math.floor(rating) ? "fill-primary" : "fill-none",
        )}
      />
    ))}
    <span className="text-muted-foreground ms-2 text-sm">({rating})</span>
  </div>
);

export function Testimonial() {
  const [api, setApi] = React.useState<CarouselApi | null>(null);
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="container mx-auto px-4 mt-20">
      <div className="text-3xl font-heading text-center mb-2">
        Words From Our Donors
      </div>
      <div className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
        Thousands of hearts. One mission. Real stories from real people.
      </div>
      <Carousel
        className="w-full"
        setApi={(api) => {
          if (api) {
            setApi(api);
          } else {
            setApi(null);
          }
        }}
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="-ml-1">
          {testimonials.map((testimonial) => (
            <CarouselItem
              key={testimonial.id}
              className="basis-full px-4 last:pe-0 sm:basis-1/2 lg:basis-1/3"
            >
              <Card className="h-full overflow-hidden border border-border py-6">
                <CardHeader className="gap-0 px-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="bg-muted size-12">
                      <AvatarImage
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="size-12"
                      />
                      <AvatarFallback className="bg-card">
                        {testimonial.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-foreground font-semibold">
                        {testimonial.name}
                      </CardTitle>
                      <p className="text-muted-foreground text-sm">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-6">
                  <p className="text-muted-foreground text-base">
                    {testimonial.review}
                  </p>
                </CardContent>
                <CardFooter className="bg-transparent border-t-0 px-6 pb-6">
                  <RatingStars rating={testimonial.rating} />
                </CardFooter>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          variant="outline"
          className="hidden cursor-pointer lg:flex"
        />
        <CarouselNext
          variant="outline"
          className="hidden cursor-pointer lg:flex"
        />
        <div className="mt-8 flex items-center justify-center gap-2">
          {testimonials.map((_, index) => (
            <Button
              variant="ghost"
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "h-9 px-4 py-2",
                "size-2 cursor-pointer rounded-full p-0! transition-all",
                current === index ? "bg-foreground w-6" : "bg-muted",
              )}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={current === index ? "true" : "false"}
            />
          ))}
        </div>
      </Carousel>
    </section>
  );
}
