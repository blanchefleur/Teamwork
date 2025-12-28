import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function Admissions() {
  return (
    <Layout>
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Admissions</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Take the next step in your spiritual journey. Application is simple and open to all qualified candidates.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="font-serif text-3xl font-bold text-primary mb-6">How to Apply</h2>
              <div className="space-y-6">
                {[
                  { step: 1, title: "Obtain Application Form", desc: "Purchase the form from the Registrar's office or download it online." },
                  { step: 2, title: "Submit Requirements", desc: "Submit completed forms with photocopies of credentials and pastoral reference." },
                  { step: 3, title: "Entrance Exam/Interview", desc: "Attend the scheduled screening exercise at the main campus." },
                  { step: 4, title: "Admission Letter", desc: "Successful candidates will receive an admission package with further instructions." },
                ].map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                      {s.step}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{s.title}</h3>
                      <p className="text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button size="lg" className="bg-secondary text-secondary-foreground font-bold">Download Application Form</Button>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-primary mb-6">Entry Requirements</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Evidence of genuine salvation and Christian character.</li>
                <li>Recommendation letter from your local Pastor.</li>
                <li>Minimum of 5 credits in O'Level (for Diploma/Degree).</li>
                <li>First degree in any discipline (for Postgraduate/PGD).</li>
                <li>Ability to read and write in English Language.</li>
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="bg-muted/50 border-none shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                  <Calendar size={20} className="text-secondary" /> Academic Calendar
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span>Application Deadline</span>
                    <span className="font-bold">Aug 30, 2025</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span>Entrance Exam</span>
                    <span className="font-bold">Sept 15, 2025</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span>Resumption</span>
                    <span className="font-bold">Oct 02, 2025</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground border-none shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-secondary mb-4">Fees & Tuition</h3>
                <p className="text-sm opacity-90 mb-4">
                  We are committed to providing affordable theological education. Flexible payment plans are available.
                </p>
                <div className="text-2xl font-bold mb-2">Affordable</div>
                <p className="text-xs opacity-75">Contact the Bursary for the current fee schedule.</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-primary mb-4">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Our admissions team is here to guide you through the process.
                </p>
                <div className="text-sm font-medium">
                  <div>Call: +234 123 456 7890</div>
                  <div>Email: admissions@teamwork.edu.ng</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
