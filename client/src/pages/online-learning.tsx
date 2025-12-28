import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Laptop, Clock, Globe } from "lucide-react";

export default function OnlineLearning() {
  return (
    <Layout>
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Online & Flexible Learning</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
             Biblical education that fits your schedule. Study from anywhere in the world.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <div className="bg-secondary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="text-primary w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Online Bible School</h3>
              <p className="text-muted-foreground mb-6">Fully virtual classes with access to digital resources and recorded lectures.</p>
              <Button variant="outline">Learn More</Button>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <div className="bg-secondary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="text-primary w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Part-Time / Evening</h3>
              <p className="text-muted-foreground mb-6">Designed for working professionals. Classes hold on weekends and evenings.</p>
              <Button variant="outline">View Schedule</Button>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <div className="bg-secondary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Laptop className="text-primary w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Distance Learning</h3>
              <p className="text-muted-foreground mb-6">Correspondence courses with periodic contact sessions at designated centers.</p>
              <Button variant="outline">Apply Now</Button>
            </CardContent>
          </Card>
        </div>

        <section className="bg-muted/30 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6">Why Study Online?</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-left max-w-4xl mx-auto">
             <div className="p-4 bg-background rounded shadow-sm">
                <h4 className="font-bold text-primary mb-2">Flexibility</h4>
                <p className="text-sm text-muted-foreground">Study at your own pace without disrupting your job or ministry.</p>
             </div>
             <div className="p-4 bg-background rounded shadow-sm">
                <h4 className="font-bold text-primary mb-2">Accessibility</h4>
                <p className="text-sm text-muted-foreground">Access course materials 24/7 from any device.</p>
             </div>
             <div className="p-4 bg-background rounded shadow-sm">
                <h4 className="font-bold text-primary mb-2">Cost-Effective</h4>
                <p className="text-sm text-muted-foreground">Save on commuting and accommodation costs.</p>
             </div>
             <div className="p-4 bg-background rounded shadow-sm">
                <h4 className="font-bold text-primary mb-2">Global Network</h4>
                <p className="text-sm text-muted-foreground">Connect with students and faculty from around the world.</p>
             </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
