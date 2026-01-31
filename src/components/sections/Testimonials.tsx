import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mr. Tunde Bakare",
    role: "Homeowner, Lekki",
    content: "The solar installation Zelayo did for my home has been a game changer. We now have 24/7 power supply and I've significantly reduced my diesel costs. Highly recommended!"
  },
  {
    name: "Mrs. Chioma Nwosu",
    role: "Business Owner, Ikeja",
    content: "I was worried about security at my shop. Zelayo installed a complete CCTV system that I can view from my phone anywhere. The team was professional, tidy, and very efficient."
  },
  {
    name: "Engr. Ahmed Musa",
    role: "Real Estate Developer",
    content: "Their smart home automation service is top-notch. Controlling lighting and security with voice commands adds so much value to our properties. Excellent job by the Zelayo team."
  }
];

export function Testimonials() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-12">What Our Clients Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="p-8 border rounded-lg shadow-sm bg-card hover:shadow-md transition-shadow flex flex-col items-center">
                            <Quote className="w-8 h-8 text-primary/20 mb-4" />
                            <p className="text-muted-foreground italic mb-6 text-lg">"{testimonial.content}"</p>
                            <div className="mt-auto">
                                <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                                <p className="text-sm text-primary">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
