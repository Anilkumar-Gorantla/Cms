import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { Heart, Users, Zap, Shield, Target, Award, Github, Twitter, Linkedin } from "lucide-react";

const team = [
  {
    name: "Sarah Chen",
    role: "Founder & CEO",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b578?w=200&h=200&fit=crop&crop=face",
    bio: "Former tech lead at major startups, passionate about democratizing content creation.",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#"
    }
  },
  {
    name: "Marcus Rivera", 
    role: "CTO",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    bio: "Full-stack engineer with 10+ years building scalable platforms and developer tools.",
    social: {
      twitter: "#",
      linkedin: "#", 
      github: "#"
    }
  },
  {
    name: "Emily Watson",
    role: "Head of Design",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    bio: "UX designer focused on creating intuitive experiences for content creators.",
    social: {
      twitter: "#",
      linkedin: "#"
    }
  },
  {
    name: "David Kim",
    role: "Lead Developer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    bio: "Performance-obsessed developer building the future of web publishing.",
    social: {
      twitter: "#",
      github: "#"
    }
  }
];

const values = [
  {
    icon: Heart,
    title: "Creator First",
    description: "Every decision we make prioritizes the creator experience and empowers authentic storytelling."
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "We believe in the power of community and collaborative content creation."
  },
  {
    icon: Zap,
    title: "Performance Focused",
    description: "Lightning-fast performance and seamless user experience are non-negotiable."
  },
  {
    icon: Shield,
    title: "Security & Privacy",
    description: "Your content and data are protected with enterprise-grade security measures."
  }
];

const stats = [
  { label: "Active Writers", value: "2,500+" },
  { label: "Articles Published", value: "50,000+" },
  { label: "Monthly Readers", value: "1.2M+" },
  { label: "Countries Reached", value: "85+" }
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              Our Story
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Empowering Creators to Share Their
              <span className="text-primary"> Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              BlogCMS was born from a simple belief: every voice deserves to be heard. 
              We're building the most powerful, intuitive, and beautiful platform for 
              creators to publish, manage, and grow their content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/register">Join Our Community</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We're on a mission to democratize content creation and publishing. 
                In a world where ideas drive progress, we believe every creator should 
                have access to professional-grade tools without the complexity.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                From solo bloggers to enterprise teams, BlogCMS adapts to your needs 
                while maintaining the simplicity that lets you focus on what matters 
                most: creating amazing content.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Vision 2025</h3>
                  <p className="text-sm text-muted-foreground">
                    Become the world's most loved content management platform
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8">
                <div className="h-full bg-card rounded-2xl shadow-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary mx-auto">
                      <Award className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold">Excellence in Everything</h3>
                    <p className="text-muted-foreground">
                      From code quality to customer support, we strive for excellence in every detail.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and every decision we make
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind BlogCMS, working to make content creation accessible to everyone
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name[0]}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <p className="text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                  <div className="flex justify-center space-x-2">
                    {member.social.twitter && (
                      <Button variant="ghost" size="sm">
                        <Twitter className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.linkedin && (
                      <Button variant="ghost" size="sm">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.github && (
                      <Button variant="ghost" size="sm">
                        <Github className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Join thousands of creators who trust BlogCMS to power their content and grow their audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/register">Create Your Account</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/blog">Explore Articles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
