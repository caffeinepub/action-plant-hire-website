import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, Mail, CheckCircle, Wrench, Clock, Award } from 'lucide-react';

export default function HomePage() {
  const services = [
    {
      title: 'Bob Cat Hire',
      description: 'Compact skid steer loaders perfect for tight spaces and versatile applications',
      icon: Wrench,
    },
    {
      title: 'Excavator Hire',
      description: 'Professional excavation equipment for all your earthmoving needs',
      icon: Wrench,
    },
    {
      title: 'Skid Loader Hire',
      description: 'Powerful and efficient skid loaders for construction and landscaping',
      icon: Wrench,
    },
  ];

  const features = [
    'Professional Grade Equipment',
    'Experienced Operators Available',
    'Competitive Pricing',
    'Flexible Hire Periods',
    'Well-Maintained Fleet',
    'Local Brisbane Service',
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cat-black via-gray-900 to-cat-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-radial from-cat-yellow/20 via-transparent to-transparent"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block">
                <span className="bg-cat-yellow text-cat-black px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-glow">
                  Brisbane's #1 Equipment Hire
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black leading-tight">
                <span className="text-cat-yellow">Action Plant Hire</span>
                <br />
                <span className="text-white">Pty Ltd</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 font-semibold">
                Brisbane's Leading Bob Cat, Excavator & Skid Loader Hire Company
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:0408721114">
                  <Button size="lg" className="w-full sm:w-auto bg-cat-yellow text-cat-black hover:bg-cat-orange shadow-glow font-bold text-lg px-8 py-6">
                    <Phone className="mr-2 h-5 w-5" />
                    Call 0408 721 114
                  </Button>
                </a>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-cat-yellow text-cat-yellow hover:bg-cat-yellow hover:text-cat-black font-bold text-lg px-8 py-6">
                    <Mail className="mr-2 h-5 w-5" />
                    Get a Quote
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative animate-slide-in-right">
              <div className="absolute inset-0 bg-cat-yellow/20 blur-3xl rounded-full"></div>
              <img
                src="/assets/cat_272d31709101224_24eba40f7b.webp"
                alt="CAT Skid Steer Loader"
                className="relative rounded-2xl shadow-2xl border-4 border-cat-yellow/50 transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Our <span className="text-cat-yellow">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional equipment hire solutions for all your construction and earthmoving needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl hover:border-cat-yellow transition-all duration-300 animate-fade-in-up bg-card border-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="bg-cat-yellow/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cat-yellow group-hover:scale-110 transition-all duration-300">
                    <service.icon className="h-8 w-8 text-cat-yellow group-hover:text-cat-black" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-cat-yellow transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-cat-yellow/5 to-cat-orange/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-black text-foreground">
                Why Choose <span className="text-cat-yellow">Action Plant Hire?</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                With years of experience serving Brisbane and surrounding areas, we provide reliable,
                professional equipment hire services you can trust.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CheckCircle className="h-6 w-6 text-cat-yellow flex-shrink-0" />
                    <span className="text-foreground font-semibold">{feature}</span>
                  </div>
                ))}
              </div>
              <Link to="/about">
                <Button size="lg" className="bg-cat-yellow text-cat-black hover:bg-cat-orange shadow-glow font-bold">
                  Learn More About Us
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 animate-slide-in-right">
              <img
                src="/assets/Cat 272D2.jpeg"
                alt="CAT Equipment"
                className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              />
              <img
                src="/assets/diggermate-mini-excavator-hire.webp"
                alt="Mini Excavator"
                className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 mt-8"
              />
              <img
                src="/assets/csm_skidloader_home_construction__105_of_300__95a70b600d.jpg"
                alt="Skid Loader"
                className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              />
              <img
                src="/assets/Mustang 2044 Skid Steer.jpeg"
                alt="Mustang Skid Steer"
                className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cat-black via-gray-900 to-cat-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black">
              Ready to Get <span className="text-cat-yellow">Started?</span>
            </h2>
            <p className="text-xl text-gray-300">
              Contact us today for a free quote on your equipment hire needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0408721114">
                <Button size="lg" className="w-full sm:w-auto bg-cat-yellow text-cat-black hover:bg-cat-orange shadow-glow font-bold text-lg px-8 py-6">
                  <Phone className="mr-2 h-5 w-5" />
                  0408 721 114
                </Button>
              </a>
              <a href="tel:0732778955">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-cat-yellow text-cat-yellow hover:bg-cat-yellow hover:text-cat-black font-bold text-lg px-8 py-6">
                  <Phone className="mr-2 h-5 w-5" />
                  07-3277-8955
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
