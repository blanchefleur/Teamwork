import { Mail, MapPin, Phone } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface TeamMemberProps {
  name: string;
  role: string;
  department?: string;
  email: string;
  phone?: string;
  image?: string;
  bio?: string; // Optional short bio
}

export function TeamCard({ name, role, department, email, phone, image }: TeamMemberProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group border-t-4 border-t-primary">
      <CardContent className="p-6 flex flex-col items-center text-center">
        <div className="mb-4 relative">
          <div className="w-24 h-24 rounded-full p-1 bg-secondary/20 group-hover:bg-secondary/50 transition-colors">
            <Avatar className="w-full h-full border-2 border-background">
              <AvatarImage src={image} alt={name} className="object-cover" />
              <AvatarFallback className="bg-primary text-primary-foreground font-serif text-xl">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <h3 className="font-serif font-bold text-lg text-primary mb-1">{name}</h3>
        <p className="text-sm font-medium text-secondary-foreground mb-2">{role}</p>
        
        {department && (
          <Badge variant="secondary" className="mb-4 bg-muted text-muted-foreground hover:bg-muted">
            {department}
          </Badge>
        )}

        <div className="w-full space-y-2 mt-2 pt-4 border-t border-border/50 text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2 hover:text-primary transition-colors">
            <Mail size={14} />
            <a href={`mailto:${email}`} className="truncate max-w-[200px]">{email}</a>
          </div>
          {phone && (
            <div className="flex items-center justify-center gap-2 hover:text-primary transition-colors">
              <Phone size={14} />
              <span>{phone}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
