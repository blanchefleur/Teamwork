import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, BookOpen, Users, Globe } from "lucide-react";
import heroImage from "@assets/generated_images/university_campus_exterior_with_students.png";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-in slide-in-from-bottom-5 duration-700">
            Equipping Leaders for <span className="text-secondary">Global Impact</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 animate-in slide-in-from-bottom-5 duration-700 delay-100">
            Join Teamwork Bible College and discover your purpose through sound theological education and practical ministry training.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-5 duration-700 delay-200">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-lg px-8 py-6 h-auto">
              Apply Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold text-lg px-8 py-6 h-auto">
              Explore Programmes
            </Button>
          </div>
        </div>
      </section>

      {/* About Intro */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-secondary font-bold tracking-wider uppercase text-sm">Who We Are</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">A Legacy of Faith & Excellence</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Teamwork Bible College is dedicated to raising men and women who are grounded in the Word of God and empowered by the Spirit. Located in the heart of Aba, Nigeria, we provide a conducive environment for spiritual growth and academic pursuit.
              </p>
              <div className="pt-4">
                <Button variant="link" className="text-primary font-bold p-0 text-lg hover:text-secondary">
                  Read Our Story &rarr;
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted h-64 rounded-lg rounded-tl-[4rem] shadow-lg"></div>
              <div className="bg-primary/10 h-64 rounded-lg rounded-br-[4rem] shadow-lg mt-8"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Academics</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">Our Programmes</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Choose from a wide range of accredited courses designed to fit your calling and schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <GraduationCap size={40} className="text-secondary" />,
                title: "Certificate & Diploma",
                description: "Foundational training for ministry workers and lay leaders.",
                link: "View Courses"
              },
              {
                icon: <BookOpen size={40} className="text-secondary" />,
                title: "Degree Programmes",
                description: "In-depth theological studies for pastoral and missions work.",
                link: "View Degrees"
              },
              {
                icon: <Globe size={40} className="text-secondary" />,
                title: "Online Bible School",
                description: "Flexible distance learning for students worldwide.",
                link: "Start Online"
              }
            ].map((program, idx) => (
              <Card key={idx} className="border-none shadow-md hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8 text-center flex flex-col items-center h-full">
                  <div className="mb-6 p-4 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors">
                    {program.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-4">{program.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-grow">{program.description}</p>
                  <Button variant="ghost" className="text-primary font-bold hover:text-secondary hover:bg-transparent p-0">
                    {program.link} &rarr;
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { count: "3", label: "Campuses" },
              { count: "500+", label: "Graduates" },
              { count: "20+", label: "Expert Faculty" },
              { count: "100%", label: "Bible-Based" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-6 border border-white/10 rounded-lg backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold text-secondary mb-2 font-serif">{stat.count}</div>
                <div className="text-primary-foreground/80 uppercase tracking-widest text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-background text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-6">Begin Your Journey Today</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Admissions are open for the upcoming academic session. Take the first step towards fulfilling your divine mandate.
          </p>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-lg px-10 py-6 h-auto">
            Apply Now
          </Button>
        </div>
      </section>
    </Layout>
  );
}
