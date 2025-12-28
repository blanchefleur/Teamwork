import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export default function Academics() {
  return (
    <Layout>
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Academic Programmes</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Rigorous theological training designed to prepare you for the diverse challenges of modern ministry.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 space-y-16">
        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-t-4 border-t-secondary">
            <CardHeader>
              <CardTitle className="font-serif text-2xl text-primary">Certificate Programmes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Ideal for Sunday school teachers, church workers, and new believers seeking a solid foundation.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Certificate in Christian Ministry</li>
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Certificate in Biblical Studies</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle className="font-serif text-2xl text-primary">Diploma Programmes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Comprehensive training for those called to full-time or part-time ministry leadership.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Diploma in Theology</li>
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Diploma in Missions & Evangelism</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle className="font-serif text-2xl text-primary">First Degree Programmes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Advanced theological education with rigorous academic research and practical application.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Bachelor of Arts in Theology (B.Th)</li>
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Bachelor of Arts in Religious Education</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-secondary">
            <CardHeader>
              <CardTitle className="font-serif text-2xl text-primary">Higher Degree Programmes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Postgraduate studies for specialized ministry specialization and academic careers.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Master of Divinity (M.Div)</li>
                <li className="flex items-center gap-2 text-sm"><Check size={16} className="text-secondary" /> Master of Arts in Theology</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Departments */}
        <section>
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Departments</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <h3 className="font-serif text-xl font-bold mb-3">Department of Theology</h3>
              <p className="text-muted-foreground text-sm">Focuses on Systematic Theology, Biblical Languages (Greek & Hebrew), Church History, and Ethics.</p>
            </div>
            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <h3 className="font-serif text-xl font-bold mb-3">Department of Ministerial Studies</h3>
              <p className="text-muted-foreground text-sm">Focuses on Homiletics, Pastoral Care, Counseling, Church Administration, and Missions.</p>
            </div>
          </div>
        </section>

        {/* Course Catalogue Snippet */}
        <section className="bg-muted p-8 rounded-xl">
          <h2 className="font-serif text-2xl font-bold text-primary mb-6">Course Catalogue Overview</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-background p-4 rounded text-sm"><span className="font-bold text-primary block">THE 101</span> Intro to Old Testament</div>
            <div className="bg-background p-4 rounded text-sm"><span className="font-bold text-primary block">THE 102</span> Intro to New Testament</div>
            <div className="bg-background p-4 rounded text-sm"><span className="font-bold text-primary block">SYS 201</span> Systematic Theology I</div>
            <div className="bg-background p-4 rounded text-sm"><span className="font-bold text-primary block">MIN 205</span> Principles of Leadership</div>
            <div className="bg-background p-4 rounded text-sm"><span className="font-bold text-primary block">HIS 301</span> Church History</div>
            <div className="bg-background p-4 rounded text-sm"><span className="font-bold text-primary block">BIB 304</span> Hermeneutics</div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
