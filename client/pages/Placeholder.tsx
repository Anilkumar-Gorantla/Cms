import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface PlaceholderProps {
  title: string;
  description: string;
  suggestions?: string[];
}

export default function Placeholder({ 
  title, 
  description, 
  suggestions = [
    "Check out our blog for the latest articles",
    "Explore our featured content on the homepage",
    "Contact us if you need assistance"
  ]
}: PlaceholderProps) {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Construction className="h-8 w-8 text-primary" />
                </div>
              </div>
              <CardTitle className="text-2xl">{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <p className="text-muted-foreground text-lg">
                {description}
              </p>
              
              <div className="space-y-4">
                <h3 className="font-semibold">In the meantime, you can:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-center justify-center">
                      • {suggestion}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link to="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/blog">Browse Articles</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
