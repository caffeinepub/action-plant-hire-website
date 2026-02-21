import { Card, CardContent } from '@/components/ui/card';
import { Award, Users, Wrench, MapPin, Clock, Shield } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Industry Excellence',
      description: 'Recognized as Brisbane\'s leading equipment hire company with a proven track record',
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'Dedicated to providing exceptional service and support to every client',
    },
    {
      icon: Wrench,
      title: 'Quality Equipment',
      description: 'Well-maintained, professional-grade machinery from trusted brands like CAT',
    },
    {
      icon: Clock,
      title: 'Reliable Service',
      description: 'On-time delivery and pickup with flexible hire periods to suit your schedule',
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'All equipment regularly inspected and maintained to the highest safety standards',
    },
    {
      icon: MapPin,
      title: 'Local Expertise',
      description: 'Deep knowledge of Brisbane and surrounding areas for efficient service delivery',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cat-black via-gray-900 to-cat-black text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-black">
              About <span className="text-cat-yellow">Action Plant Hire</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              Brisbane's trusted partner for professional equipment hire solutions
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-black text-foreground">
                Brisbane's Leading <span className="text-cat-yellow">Equipment Hire Specialists</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Action Plant Hire Pty Ltd has established itself as Brisbane's premier equipment hire company,
                specializing in Bob Cat, Excavator, and Skid Loader rentals. Our commitment to excellence and
                customer satisfaction has made us the go-to choice for contractors, builders, and homeowners
                throughout the Brisbane region.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We pride ourselves on maintaining a modern fleet of well-serviced equipment from industry-leading
                brands like CAT. Whether you're working on a large construction project or a residential landscaping
                job, we have the right equipment and expertise to help you get the job done efficiently and safely.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Operating throughout Brisbane and surrounding areas including Sunnybank Hills, we offer flexible
                hire periods, competitive pricing, and exceptional customer service. Our experienced team is always
                ready to provide expert advice and support to ensure you have the right equipment for your specific needs.
              </p>
            </div>

            <div className="relative animate-slide-in-right">
              <div className="absolute inset-0 bg-cat-yellow/20 blur-3xl rounded-full"></div>
              <img
                src="/assets/Brisbane.jpg"
                alt="Brisbane Skyline"
                className="relative rounded-2xl shadow-2xl border-4 border-cat-yellow/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-br from-cat-yellow/5 to-cat-orange/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Why Choose <span className="text-cat-yellow">Us?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our commitment to excellence sets us apart in the equipment hire industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl hover:border-cat-yellow transition-all duration-300 animate-fade-in-up bg-card border-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="bg-cat-yellow/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cat-yellow group-hover:scale-110 transition-all duration-300">
                    <value.icon className="h-8 w-8 text-cat-yellow group-hover:text-cat-black" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-cat-yellow transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Our <span className="text-cat-yellow">Equipment Fleet</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional-grade machinery maintained to the highest standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-xl shadow-lg animate-fade-in-up">
              <img
                src="/assets/Cat 272D2 Skid Steer ( Bob Cat ).jpeg"
                alt="CAT 272D2 Skid Steer"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cat-black via-cat-black/50 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">CAT 272D2 Skid Steer</h3>
                <p className="text-gray-300">Professional Bob Cat for versatile applications</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <img
                src="/assets/diggermate-mini-excavator-hire.webp"
                alt="Mini Excavator"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cat-black via-cat-black/50 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Mini Excavators</h3>
                <p className="text-gray-300">Compact excavators for precision work</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <img
                src="/assets/Mustang 2044 Skid Steer.jpeg"
                alt="Mustang 2044 Skid Steer"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cat-black via-cat-black/50 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Mustang 2044 Skid Steer</h3>
                <p className="text-gray-300">Powerful skid loader for heavy-duty tasks</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
