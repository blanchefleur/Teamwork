import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import fellowshipImage from "@assets/generated_images/students_praying_together_outdoors.png";

export default function StudentLife() {
  return (
    <Layout>
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Student Life</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience a vibrant community of faith, fellowship, and growth.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 space-y-16">
        <section className="grid md:grid-cols-2 gap-12 items-center">
           <div className="rounded-lg h-80 shadow-md order-2 md:order-1 overflow-hidden">
             <img src={fellowshipImage} alt="Students praying together" className="w-full h-full object-cover" />
           </div>
           <div className="order-1 md:order-2">
             <h2 className="font-serif text-3xl font-bold text-primary mb-4">Campus Community</h2>
             <p className="text-muted-foreground leading-relaxed mb-4">
               Life at Teamwork Bible College is more than just academics. It is about building lifelong relationships and growing together in Christ. Our campus fosters a family atmosphere where every student is valued.
             </p>
             <ul className="space-y-2 list-disc list-inside text-muted-foreground">
               <li>Daily Chapel Services</li>
               <li>Prayer Meetings</li>
               <li>Student Fellowship Groups</li>
               <li>Sports & Recreation</li>
             </ul>
           </div>
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center">
           <div>
             <h2 className="font-serif text-3xl font-bold text-primary mb-4">Student Housing</h2>
             <p className="text-muted-foreground leading-relaxed mb-4">
               We provide safe and comfortable hostel accommodation for male and female students. Living on campus provides an immersive experience that enhances spiritual formation and academic focus.
             </p>
           </div>
           <div className="bg-muted h-80 rounded-lg shadow-md flex items-center justify-center text-muted-foreground">
              Housing Image Placeholder
           </div>
        </section>

        <section className="text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8">Mentoring & Support</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2 text-primary">Spiritual Mentorship</h3>
                <p className="text-sm text-muted-foreground">Every student is assigned a faculty mentor for spiritual guidance and accountability.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2 text-primary">Counseling Services</h3>
                <p className="text-sm text-muted-foreground">Professional and pastoral counseling available for personal and emotional support.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2 text-primary">Career Guidance</h3>
                <p className="text-sm text-muted-foreground">Helping students discern their calling and placement in ministry or the marketplace.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </Layout>
  );
}
