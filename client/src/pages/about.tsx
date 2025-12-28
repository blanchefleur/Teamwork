import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import libraryImage from "@assets/generated_images/students_studying_in_library.png";

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Building a legacy of faith, integrity, and academic excellence since our inception.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 space-y-20">
        {/* Story */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-primary mb-6">Our Story (The Genesis)</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Teamwork Bible College was founded with a divine mandate to raise an army of believers equipped for the work of ministry. Starting from humble beginnings in Aba, Nigeria, we have grown into a premier theological institution known for sound doctrine and practical ministry training.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Over the years, we have graduated thousands of students who are now serving as pastors, missionaries, and church leaders across the globe.
            </p>
          </div>
          <div className="rounded-lg h-80 w-full shadow-lg overflow-hidden">
            <img src={libraryImage} alt="Students studying in library" className="w-full h-full object-cover" />
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="bg-muted/30 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be a leading center for theological education and spiritual formation, raising Christ-centered leaders who will transform their communities and the world.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                <li>To provide sound biblical and theological education.</li>
                <li>To foster spiritual growth and character development.</li>
                <li>To equip students with practical skills for effective ministry.</li>
                <li>To promote academic excellence and research.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Core Values / Objectives */}
        <section>
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary">Our Core Objectives</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Academic Excellence",
              "Spiritual Vitality", 
              "Missionary Zeal",
              "Integrity & Character",
              "Servant Leadership",
              "Community Impact"
            ].map((value, i) => (
              <div key={i} className="bg-white border border-border p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <h4 className="font-bold text-primary text-lg">{value}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* Infrastructure */}
        <section className="text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8">Infrastructure & Campuses</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-12">
            We currently operate from three strategic campuses, each equipped with modern lecture halls, libraries, and administrative offices to support learning.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-muted h-48 rounded-lg flex items-center justify-center text-muted-foreground font-medium border border-border">
              <span className="font-bold text-lg text-primary">Main Campus - Aba</span>
            </div>
            <div className="bg-muted h-48 rounded-lg flex items-center justify-center text-muted-foreground font-medium border border-border">
               <span className="font-bold text-lg text-primary">Campus 2</span>
            </div>
            <div className="bg-muted h-48 rounded-lg flex items-center justify-center text-muted-foreground font-medium border border-border">
               <span className="font-bold text-lg text-primary">Campus 3</span>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
