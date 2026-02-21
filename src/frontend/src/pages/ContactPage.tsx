import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, Globe, MapPin, Clock, Send } from 'lucide-react';
import { useContactInfo } from '@/hooks/useQueries';
import { toast } from 'sonner';

export default function ContactPage() {
  const { data: contactInfo } = useContactInfo();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success('Message sent successfully!', {
      description: 'We\'ll get back to you as soon as possible.',
    });

    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cat-black via-gray-900 to-cat-black text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-black">
              Contact <span className="text-cat-yellow">Us</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              Get in touch for a free quote or to discuss your equipment hire needs
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-fade-in">
              <Card className="border-2 border-border hover:border-cat-yellow transition-colors duration-300">
                <CardHeader>
                  <CardTitle className="text-3xl font-black text-foreground">
                    Send Us a <span className="text-cat-yellow">Message</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground font-semibold">
                        Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="border-2 focus:border-cat-yellow"
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground font-semibold">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="border-2 focus:border-cat-yellow"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground font-semibold">
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="border-2 focus:border-cat-yellow"
                        placeholder="0400 000 000"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-foreground font-semibold">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="border-2 focus:border-cat-yellow resize-none"
                        placeholder="Tell us about your equipment hire needs..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-cat-yellow text-cat-black hover:bg-cat-orange shadow-glow font-bold text-lg"
                    >
                      {isSubmitting ? (
                        <>Sending...</>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8 animate-slide-in-right">
              <Card className="border-2 border-border hover:border-cat-yellow transition-colors duration-300">
                <CardHeader>
                  <CardTitle className="text-3xl font-black text-foreground">
                    Get in <span className="text-cat-yellow">Touch</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-cat-yellow/10 p-3 rounded-lg">
                      <Phone className="h-6 w-6 text-cat-yellow" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Phone</h3>
                      <a
                        href={`tel:${contactInfo?.mobile.replace(/\s/g, '')}`}
                        className="text-muted-foreground hover:text-cat-yellow transition-colors block"
                      >
                        Mobile: {contactInfo?.mobile || '0408 721 114'}
                      </a>
                      <a
                        href={`tel:${contactInfo?.landline.replace(/\s/g, '').replace(/-/g, '')}`}
                        className="text-muted-foreground hover:text-cat-yellow transition-colors block"
                      >
                        Landline: {contactInfo?.landline || '07-3277-8955'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-cat-yellow/10 p-3 rounded-lg">
                      <Mail className="h-6 w-6 text-cat-yellow" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Email</h3>
                      <a
                        href={`mailto:${contactInfo?.email}`}
                        className="text-muted-foreground hover:text-cat-yellow transition-colors break-all"
                      >
                        {contactInfo?.email || 'laurence@actionmachineryhire.com.au'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-cat-yellow/10 p-3 rounded-lg">
                      <Globe className="h-6 w-6 text-cat-yellow" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Website</h3>
                      <a
                        href={`https://${contactInfo?.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-cat-yellow transition-colors"
                      >
                        {contactInfo?.website || 'www.actionplanthire.com.au'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-cat-yellow/10 p-3 rounded-lg">
                      <MapPin className="h-6 w-6 text-cat-yellow" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Service Area</h3>
                      <p className="text-muted-foreground">
                        Brisbane & Surrounding Areas
                        <br />
                        Including Sunnybank Hills
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-cat-yellow/10 p-3 rounded-lg">
                      <Clock className="h-6 w-6 text-cat-yellow" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">Business Hours</h3>
                      <p className="text-muted-foreground">
                        Monday - Friday: 7:00 AM - 5:00 PM
                        <br />
                        Saturday: 7:00 AM - 12:00 PM
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact CTA */}
              <Card className="bg-gradient-to-br from-cat-yellow to-cat-orange border-0 text-cat-black">
                <CardContent className="p-8 text-center space-y-4">
                  <h3 className="text-2xl font-black">Need Immediate Assistance?</h3>
                  <p className="font-semibold">Call us now for urgent equipment hire</p>
                  <a href="tel:0408721114">
                    <Button size="lg" className="bg-cat-black text-cat-yellow hover:bg-gray-900 font-bold">
                      <Phone className="mr-2 h-5 w-5" />
                      0408 721 114
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
