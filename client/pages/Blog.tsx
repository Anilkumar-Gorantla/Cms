import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "react-router-dom";
import { Search, Calendar, Clock, Filter, Grid, List } from "lucide-react";
import { useState } from "react";

// Mock data for blog posts
const allPosts = [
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
    category: "Frontend",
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
    category: "Technology",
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
    category: "Design",
    views: 1950,
    likes: 98
  },
  {
    id: 4,
    title: "Introduction to GraphQL with Apollo Client",
    excerpt: "Getting started with GraphQL and Apollo Client for efficient data fetching in your React applications.",
    slug: "introduction-graphql-apollo-client",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
    author: {
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      role: "Full Stack Developer"
    },
    publishedAt: "2024-01-08",
    readTime: 10,
    tags: ["GraphQL", "Apollo", "API"],
    category: "Backend",
    views: 1760,
    likes: 89
  },
  {
    id: 5,
    title: "Building RESTful APIs with Node.js and Express",
    excerpt: "Learn the fundamentals of creating robust REST APIs using Node.js and Express framework.",
    slug: "building-restful-apis-nodejs-express",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop",
    author: {
      name: "Lisa Zhang",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face",
      role: "Backend Developer"
    },
    publishedAt: "2024-01-05",
    readTime: 15,
    tags: ["Node.js", "Express", "Backend"],
    category: "Backend",
    views: 2150,
    likes: 127
  },
  {
    id: 6,
    title: "Optimizing React Performance with Memoization",
    excerpt: "Techniques to improve your React app's performance using memoization and other optimization strategies.",
    slug: "optimizing-react-performance-memoization",
    image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=800&h=400&fit=crop",
    author: {
      name: "Alex Johnson",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face",
      role: "Performance Engineer"
    },
    publishedAt: "2024-01-03",
    readTime: 7,
    tags: ["React", "Performance", "Optimization"],
    category: "Frontend",
    views: 1890,
    likes: 145
  }
];

const categories = ["All", "Frontend", "Backend", "Design", "Technology"];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredPosts = allPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      case "oldest":
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      case "popular":
        return b.views - a.views;
      case "liked":
        return b.likes - a.likes;
      default:
        return 0;
    }
  });

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Explore Our Blog
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Discover insights, tutorials, and stories from our community of developers and creators
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Controls */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Categories */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground mr-2">Categories:</span>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="liked">Most Liked</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid/List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {sortedPosts.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-muted-foreground">
                  {sortedPosts.length} article{sortedPosts.length !== 1 ? 's' : ''} found
                </p>
              </div>

              {viewMode === "grid" ? (
                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {sortedPosts.map((post) => (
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
                          <Badge variant="secondary" className="text-xs">
                            {post.category}
                          </Badge>
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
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
              ) : (
                <div className="space-y-6">
                  {sortedPosts.map((post) => (
                    <Card key={post.id} className="group hover:shadow-md transition-shadow">
                      <div className="grid md:grid-cols-4 gap-6 p-6">
                        <div className="md:col-span-1">
                          <div className="aspect-video overflow-hidden rounded-lg">
                            <img 
                              src={post.image} 
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </div>
                        <div className="md:col-span-3 space-y-4">
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {post.category}
                            </Badge>
                            {post.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <h3 className="text-2xl font-semibold group-hover:text-primary transition-colors">
                            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                          </h3>
                          <p className="text-muted-foreground">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={post.author.avatar} />
                                <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="text-sm font-medium">{post.author.name}</div>
                                <div className="text-xs text-muted-foreground">{post.author.role}</div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(post.publishedAt).toLocaleDateString()}
                              </div>
                              <div className="flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {post.readTime} min
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}
