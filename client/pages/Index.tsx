import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, TrendingUp, Star, Users, BookOpen } from "lucide-react";

// Mock data for demonstration
const featuredPosts = [
  {
    id: 1,
    title: "Building Modern React Applications with TypeScript",
    excerpt: "Learn how to create scalable and maintainable React applications using TypeScript, best practices, and modern tooling.",
    slug: "building-modern-react-applications-typescript",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b578?w=40&h=40&fit=crop&crop=face",
      role: "Senior Developer"
    },
    publishedAt: "2024-01-15",
    readTime: 8,
    tags: ["React", "TypeScript", "Web Development"],
    featured: true,
    views: 2840,
    likes: 156
  },
  {
    id: 2,
    title: "The Future of AI in Software Development",
    excerpt: "Exploring how artificial intelligence is transforming the way we write, test, and deploy software applications.",
    slug: "future-ai-software-development",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    author: {
      name: "Marcus Rivera",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      role: "AI Researcher"
    },
    publishedAt: "2024-01-12",
    readTime: 12,
    tags: ["AI", "Machine Learning", "Development"],
    featured: true,
    views: 3210,
    likes: 203
  },
  {
    id: 3,
    title: "Mastering CSS Grid and Flexbox for Modern Layouts",
    excerpt: "A comprehensive guide to creating responsive and flexible layouts using the latest CSS technologies.",
    slug: "mastering-css-grid-flexbox-layouts",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
    author: {
      name: "Emily Watson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      role: "UI/UX Designer"
    },
    publishedAt: "2024-01-10",
    readTime: 6,
    tags: ["CSS", "Design", "Frontend"],
    featured: true,
    views: 1950,
    likes: 98
  }
];

const recentPosts = [
  {
    id: 4,
    title: "Introduction to GraphQL with Apollo Client",
    excerpt: "Getting started with GraphQL and Apollo Client for efficient data fetching.",
    slug: "introduction-graphql-apollo-client",
    author: "David Kim",
    publishedAt: "2024-01-08",
    readTime: 10,
    tags: ["GraphQL", "Apollo", "API"]
  },
  {
    id: 5,
    title: "Building RESTful APIs with Node.js and Express",
    excerpt: "Learn the fundamentals of creating robust REST APIs using Node.js.",
    slug: "building-restful-apis-nodejs-express",
    author: "Lisa Zhang",
    publishedAt: "2024-01-05",
    readTime: 15,
    tags: ["Node.js", "Express", "Backend"]
  },
  {
    id: 6,
    title: "Optimizing React Performance with Memoization",
    excerpt: "Techniques to improve your React app's performance using memoization.",
    slug: "optimizing-react-performance-memoization",
    author: "Alex Johnson",
    publishedAt: "2024-01-03",
    readTime: 7,
    tags: ["React", "Performance", "Optimization"]
  }
];

const stats = [
  { label: "Articles Published", value: "247", icon: BookOpen },
  { label: "Active Writers", value: "12", icon: Users },
  { label: "Monthly Readers", value: "85K", icon: TrendingUp },
  { label: "Average Rating", value: "4.8", icon: Star }
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  🚀 New Articles Weekly
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                  Learn, Create,{" "}
                  <span className="text-primary">Innovate</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-md">
                  Discover cutting-edge insights, tutorials, and stories from the world's leading developers and creators.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link to="/blog">
                    Explore Articles
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/register">Start Writing</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <stat.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl transform rotate-3"></div>
              <div className="relative bg-card rounded-3xl p-8 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Latest Article</h3>
                    <Badge>Featured</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-2">{featuredPosts[0].title}</h4>
                    <p className="text-muted-foreground">{featuredPosts[0].excerpt}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={featuredPosts[0].author.avatar} />
                      <AvatarFallback>{featuredPosts[0].author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{featuredPosts[0].author.name}</div>
                      <div className="text-xs text-muted-foreground">{featuredPosts[0].author.role}</div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {featuredPosts[0].readTime} min read
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Articles</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hand-picked stories from our community of writers and experts
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={post.author.avatar} />
                        <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium">{post.author.name}</div>
                        <div className="text-xs text-muted-foreground flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime} min
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/blog">
                View All Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Recent Posts</h2>
              <p className="text-muted-foreground">Fresh content from our writers</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/blog">View All</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-muted-foreground text-sm">{post.excerpt}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>By {post.author}</span>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime} min</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8">
              Get the latest articles and insights delivered straight to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
