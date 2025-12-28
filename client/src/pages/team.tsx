import { Layout } from "@/components/layout";
import { TeamCard, TeamMemberProps } from "@/components/team-card";

export default function TeamPage() {
  const leadership: TeamMemberProps[] = [
    {
      name: "Rev. Dr. Emmanuel Okonkwo",
      role: "Rector / Provost",
      email: "rector@teamworkbiblecollege.edu.ng",
      phone: "+234 801 234 5678",
    },
    {
      name: "Pst. Mrs. Grace Adebayo",
      role: "Registrar",
      email: "registrar@teamworkbiblecollege.edu.ng",
      phone: "+234 802 345 6789",
    },
    {
      name: "Dr. Samuel Obi",
      role: "Director of Academics",
      department: "Academics",
      email: "academics@teamworkbiblecollege.edu.ng",
    },
    {
      name: "Mrs. Chioma Eze",
      role: "Director of Administration",
      department: "Administration",
      email: "admin@teamworkbiblecollege.edu.ng",
    },
  ];

  const faculty: TeamMemberProps[] = [
    {
      name: "Rev. John Peters",
      role: "Head of Theology",
      department: "Theology Department",
      email: "theology@teamworkbiblecollege.edu.ng",
    },
    {
      name: "Pst. David Oluwaseun",
      role: "Head of Ministerial Studies",
      department: "Ministerial Studies",
      email: "ministry@teamworkbiblecollege.edu.ng",
    },
    {
      name: "Dr. Sarah Johnson",
      role: "Senior Lecturer",
      department: "Biblical Languages",
      email: "s.johnson@teamworkbiblecollege.edu.ng",
    },
    {
      name: "Rev. Matthew Cole",
      role: "Lecturer",
      department: "Church History",
      email: "m.cole@teamworkbiblecollege.edu.ng",
    },
  ];

  const admin: TeamMemberProps[] = [
    {
      name: "Mr. Peter Benson",
      role: "Bursar / Finance Officer",
      department: "Finance",
      email: "finance@teamworkbiblecollege.edu.ng",
    },
    {
      name: "Engr. Michael Okafor",
      role: "ICT Officer",
      department: "IT Services",
      email: "ict@teamworkbiblecollege.edu.ng",
    },
    {
      name: "Ms. Angela Nwachukwu",
      role: "Administrative Assistant",
      department: "Administration",
      email: "info@teamworkbiblecollege.edu.ng",
    },
  ];

  return (
    <Layout>
      <div className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Meet Our Team</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our dedicated leadership, faculty, and staff are committed to equipping you for effective ministry through academic excellence and spiritual mentorship.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 space-y-16">
        {/* Leadership Section */}
        <section>
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 border-b-2 border-secondary inline-block pb-2">
            Leadership & Governance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((member, index) => (
              <TeamCard key={index} {...member} />
            ))}
          </div>
        </section>

        {/* Faculty Section */}
        <section>
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 border-b-2 border-secondary inline-block pb-2">
            Faculty Heads & Lecturers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty.map((member, index) => (
              <TeamCard key={index} {...member} />
            ))}
          </div>
        </section>

        {/* Administrative Section */}
        <section>
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 border-b-2 border-secondary inline-block pb-2">
            Administrative Staff
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {admin.map((member, index) => (
              <TeamCard key={index} {...member} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
