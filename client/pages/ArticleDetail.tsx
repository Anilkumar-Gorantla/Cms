import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Link, useParams } from "react-router-dom";
import { Calendar, Clock, Heart, Share2, Bookmark, ArrowLeft, Eye, MessageCircle, Twitter, Facebook, Linkedin } from "lucide-react";
import { useState } from "react";

// Mock article data
const articles = {
  "building-modern-react-applications-typescript": {
    id: 1,
    title: "Building Modern React Applications with TypeScript",
    content: `
      <h2>Introduction</h2>
      <p>React has revolutionized frontend development, and when combined with TypeScript, it becomes an incredibly powerful tool for building scalable, maintainable applications. In this comprehensive guide, we'll explore how to leverage both technologies to create robust web applications.</p>
      
      <h2>Setting Up Your Development Environment</h2>
      <p>Before diving into React with TypeScript, let's ensure you have the right tools in place. We'll be using Vite as our build tool for its speed and excellent TypeScript support out of the box.</p>
      
      <pre><code>npm create vite@latest my-react-app -- --template react-ts
cd my-react-app
npm install</code></pre>
      
      <h2>Component Architecture</h2>
      <p>One of the biggest advantages of using TypeScript with React is the type safety it provides for your components. Let's look at how to properly type your React components:</p>
      
      <pre><code>interface ButtonProps {
  variant: 'primary' | 'secondary';
  size: 'small' | 'medium' | 'large';
  onClick: () => void;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant, size, onClick, children }) => {
  return (
    <button 
      className={\`btn btn-\${variant} btn-\${size}\`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};</code></pre>
      
      <h2>State Management with TypeScript</h2>
      <p>Managing state in TypeScript requires careful consideration of types. Here's how to handle various state scenarios:</p>
      
      <pre><code>// Simple state
const [count, setCount] = useState<number>(0);

// Complex state
interface User {
  id: number;
  name: string;
  email: string;
}

const [user, setUser] = useState<User | null>(null);</code></pre>
      
      <h2>Best Practices</h2>
      <ul>
        <li>Always define interfaces for your props and state</li>
        <li>Use strict TypeScript configuration</li>
        <li>Leverage utility types like Partial, Pick, and Omit</li>
        <li>Create custom hooks with proper typing</li>
        <li>Use enums for constants</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>TypeScript and React make a powerful combination for building modern web applications. The type safety, better developer experience, and improved maintainability make it worth the initial learning curve. Start incorporating these patterns into your next project and experience the benefits firsthand.</p>
    `,
    excerpt: "Learn how to create scalable and maintainable React applications using TypeScript, best practices, and modern tooling.",
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b578?w=40&h=40&fit=crop&crop=face",
      role: "Senior Developer",
      bio: "Sarah is a frontend architect with 8+ years of experience building scalable React applications. She's passionate about developer tools and TypeScript."
    },
    publishedAt: "2024-01-15",
    readTime: 8,
    tags: ["React", "TypeScript", "Web Development"],
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop",
    views: 2840,
    likes: 156,
    bookmarks: 89,
    comments: 23
  }
};

// Mock related articles
const relatedArticles = [
  {
    id: 2,
    title: "Advanced TypeScript Patterns for React",
    slug: "advanced-typescript-patterns-react",
    image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=300&h=150&fit=crop",
    readTime: 10,
    author: "Marcus Rivera"
  },
  {
    id: 3,
    title: "Testing React Components with Jest and RTL",
    slug: "testing-react-components-jest-rtl",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=150&fit=crop",
    readTime: 12,
    author: "Emily Watson"
  },
  {
    id: 4,
    title: "React Performance Optimization Techniques",
    slug: "react-performance-optimization",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=150&fit=crop",
    readTime: 9,
    author: "David Kim"
  }
];

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  // Get article data (in real app, this would be fetched from API)
  const article = slug ? articles[slug as keyof typeof articles] : null;
  
  if (!article) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist or has been moved.</p>
            <Button asChild>
              <Link to="/blog">Back to Blog</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const handleLike = () => setIsLiked(!isLiked);
  const handleBookmark = () => setIsBookmarked(!isBookmarked);
  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = article.title;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`);
        break;
    }
  };

  return (
    <Layout>
      {/* Article Header */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <Button variant="ghost" className="mb-6" asChild>
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
          
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{article.category}</Badge>
              {article.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
            
            <h1 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
              <div className="flex items-center space-x-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={article.author.avatar} />
                  <AvatarFallback>{article.author.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{article.author.name}</div>
                  <div className="text-sm text-muted-foreground">{article.author.role}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(article.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {article.readTime} min read
                </div>
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  {article.views.toLocaleString()} views
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sidebar */}
              <div className="lg:col-span-1 order-2 lg:order-1">
                <div className="sticky top-24 space-y-6">
                  {/* Social Actions */}
                  <Card>
                    <CardHeader>
                      <h3 className="font-semibold">Actions</h3>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button
                        variant={isLiked ? "default" : "outline"}
                        size="sm"
                        className="w-full justify-start"
                        onClick={handleLike}
                      >
                        <Heart className={`mr-2 h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                        {article.likes + (isLiked ? 1 : 0)} Likes
                      </Button>
                      
                      <Button
                        variant={isBookmarked ? "default" : "outline"}
                        size="sm"
                        className="w-full justify-start"
                        onClick={handleBookmark}
                      >
                        <Bookmark className={`mr-2 h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                        {article.bookmarks + (isBookmarked ? 1 : 0)} Bookmarks
                      </Button>
                      
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        {article.comments} Comments
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Share */}
                  <Card>
                    <CardHeader>
                      <h3 className="font-semibold">Share</h3>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => handleShare('twitter')}>
                        <Twitter className="mr-2 h-4 w-4" />
                        Twitter
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => handleShare('facebook')}>
                        <Facebook className="mr-2 h-4 w-4" />
                        Facebook
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => handleShare('linkedin')}>
                        <Linkedin className="mr-2 h-4 w-4" />
                        LinkedIn
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3 order-1 lg:order-2">
                {/* Featured Image */}
                <div className="aspect-video mb-8 rounded-lg overflow-hidden">
                  <img 
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Article Content */}
                <div 
                  className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-pre:bg-muted prose-pre:p-4 prose-pre:rounded-lg prose-code:text-primary"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />

                {/* Author Bio */}
                <div className="mt-12 pt-8 border-t">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={article.author.avatar} />
                          <AvatarFallback>{article.author.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{article.author.name}</h3>
                          <p className="text-primary text-sm mb-2">{article.author.role}</p>
                          <p className="text-muted-foreground">{article.author.bio}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Card key={related.id} className="group hover:shadow-md transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={related.image}
                      alt={related.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      <Link to={`/blog/${related.slug}`}>{related.title}</Link>
                    </h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>By {related.author}</span>
                      <span>{related.readTime} min read</span>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
