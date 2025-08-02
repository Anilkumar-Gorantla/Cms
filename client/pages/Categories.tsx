import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Code, Palette, Server, Smartphone, Brain, Shield, TrendingUp, BookOpen } from "lucide-react";

const categories = [
  {
    id: "frontend",
    name: "Frontend Development",
    description: "React, Vue, Angular, and modern frontend technologies",
    icon: Code,
    color: "bg-blue-500",
    count: 45,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop",
    tags: ["React", "Vue.js", "Angular", "JavaScript", "TypeScript"]
  },
  {
    id: "backend",
    name: "Backend Development", 
    description: "Server-side technologies, APIs, and database management",
    icon: Server,
    color: "bg-green-500",
    count: 38,
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop",
    tags: ["Node.js", "Python", "Java", "PostgreSQL", "MongoDB"]
  },
  {
    id: "design",
    name: "UI/UX Design",
    description: "User interface design, user experience, and design systems",
    icon: Palette,
    color: "bg-purple-500", 
    count: 32,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop",
    tags: ["Figma", "Design Systems", "UX Research", "Prototyping"]
  },
  {
    id: "mobile",
    name: "Mobile Development",
    description: "iOS, Android, and cross-platform mobile app development",
    icon: Smartphone,
    color: "bg-orange-500",
    count: 24,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop",
    tags: ["React Native", "Flutter", "iOS", "Android", "Swift"]
  },
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    description: "Artificial intelligence, machine learning, and data science",
    icon: Brain,
    color: "bg-pink-500",
    count: 28,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop",
    tags: ["TensorFlow", "PyTorch", "Python", "Data Science", "NLP"]
  },
  {
    id: "devops",
    name: "DevOps & Infrastructure",
    description: "Deployment, CI/CD, cloud infrastructure, and monitoring",
    icon: Shield,
    color: "bg-red-500",
    count: 19,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=200&fit=crop",
    tags: ["Docker", "Kubernetes", "AWS", "CI/CD", "Monitoring"]
  },
  {
    id: "business",
    name: "Tech Business",
    description: "Startup advice, tech careers, and industry insights",
    icon: TrendingUp,
    color: "bg-indigo-500",
    count: 21,
    image: "https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=400&h=200&fit=crop",
    tags: ["Startups", "Career", "Leadership", "Product Management"]
  },
  {
    id: "tutorials",
    name: "Tutorials & Guides",
    description: "Step-by-step tutorials and comprehensive learning guides",
    icon: BookOpen,
    color: "bg-teal-500",
    count: 56,
    image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=400&h=200&fit=crop",
    tags: ["Beginner", "Tutorial", "Guide", "Learning", "How-to"]
  }
];

const featuredPosts = [
  {
    id: 1,
    title: "Building Modern React Applications with TypeScript",
    category: "Frontend Development",
    readTime: 8,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=150&fit=crop"
  },
  {
    id: 2,
    title: "Mastering CSS Grid and Flexbox",
    category: "UI/UX Design", 
    readTime: 6,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=150&fit=crop"
  },
  {
    id: 3,
    title: "The Future of AI in Software Development",
    category: "AI & Machine Learning",
    readTime: 12,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=150&fit=crop"
  }
];

export default function Categories() {
  return (
    <Layout>
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Explore by Category
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover articles organized by topics that matter to you. 
              From beginner tutorials to advanced techniques.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Card key={category.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="aspect-[2/1] overflow-hidden">
                  <img 
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${category.color}`}>
                      <category.icon className="h-5 w-5 text-white" />
                    </div>
                    <Badge variant="secondary">{category.count} articles</Badge>
                  </div>
                  <div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      <Link to={`/blog?category=${category.id}`}>{category.name}</Link>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-2">{category.description}</p>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1 mb-4">
                    {category.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {category.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{category.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to={`/blog?category=${category.id}`}>
                      Browse Articles
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Articles</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Popular articles across different categories to get you started
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-md transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit text-xs">
                    {post.category}
                  </Badge>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    <Link to={`/blog/post-${post.id}`}>{post.title}</Link>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {post.readTime} min read
                  </p>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild>
              <Link to="/blog">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">263</div>
              <div className="text-muted-foreground">Total Articles</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">8</div>
              <div className="text-muted-foreground">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">45</div>
              <div className="text-muted-foreground">Contributors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">12K</div>
              <div className="text-muted-foreground">Monthly Readers</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
