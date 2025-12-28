import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { FileText, Download, Book } from "lucide-react";

export default function Resources() {
  return (
    <Layout>
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Resources</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Important documents, forms, and handbooks for students and staff.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          
          <section>
            <h2 className="font-serif text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <Download className="text-secondary" /> Downloads
            </h2>
            <div className="space-y-4">
              {[
                "Student Handbook 2025.pdf",
                "Academic Calendar 2024-2025.pdf",
                "Admission Application Form.pdf",
                "Course Registration Form.pdf",
                "Internship Logbook.pdf"
              ].map((file, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-center gap-3">
                    <FileText className="text-muted-foreground" size={20} />
                    <span className="font-medium text-foreground">{file}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-secondary">Download</Button>
                </div>
              ))}
            </div>
          </section>

          <section>
             <h2 className="font-serif text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <Book className="text-secondary" /> Policies & Regulations
            </h2>
            <div className="space-y-6">
              <div className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-bold text-lg text-primary mb-2">Grading & Credit Policies</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Understanding the GPA system, credit loads, and requirements for graduation.
                </p>
                <a href="#" className="text-primary font-medium hover:underline text-sm">Read Policy &rarr;</a>
              </div>

              <div className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-bold text-lg text-primary mb-2">Code of Conduct</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Guidelines for student behavior, dress code, and disciplinary procedures.
                </p>
                 <a href="#" className="text-primary font-medium hover:underline text-sm">Read Policy &rarr;</a>
              </div>
            </div>
          </section>

        </div>
      </div>
    </Layout>
  );
}
