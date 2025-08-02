import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Terms() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-muted-foreground">
              Last updated: January 15, 2024
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>1. Acceptance of Terms</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>
                  By accessing and using BlogCMS, you accept and agree to be bound by the terms 
                  and provision of this agreement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. User Accounts</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>When you create an account with us, you must provide accurate and complete information.</p>
                <ul>
                  <li>You are responsible for safeguarding your account credentials</li>
                  <li>You must notify us immediately of any unauthorized use</li>
                  <li>One person or legal entity may not maintain more than one free account</li>
                  <li>You must be at least 13 years old to use our service</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Content Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>You are responsible for the content you publish on BlogCMS. Content must not:</p>
                <ul>
                  <li>Violate any laws or regulations</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Contain hate speech, harassment, or threats</li>
                  <li>Include spam, malware, or malicious code</li>
                  <li>Promote illegal activities or violence</li>
                  <li>Contain adult content without appropriate warnings</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>4. Intellectual Property</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>
                  You retain ownership of content you create and publish on BlogCMS. 
                  By publishing content, you grant us a license to display, distribute, and promote your content.
                </p>
                <ul>
                  <li>You represent that you own or have rights to your content</li>
                  <li>BlogCMS respects intellectual property rights</li>
                  <li>We will respond to valid DMCA takedown notices</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>5. Service Availability</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>
                  We strive to provide reliable service but cannot guarantee 100% uptime.
                </p>
                <ul>
                  <li>We may modify or discontinue features with notice</li>
                  <li>Maintenance may temporarily interrupt service</li>
                  <li>We are not liable for service interruptions</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>6. Prohibited Uses</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>You may not use BlogCMS to:</p>
                <ul>
                  <li>Violate any applicable laws or regulations</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with or disrupt our service</li>
                  <li>Create accounts through automated means</li>
                  <li>Sell access to our service</li>
                  <li>Use our service for commercial purposes without permission</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>7. Account Termination</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>
                  We reserve the right to suspend or terminate your account for violations of these terms.
                </p>
                <ul>
                  <li>You may delete your account at any time</li>
                  <li>We will provide notice before termination when possible</li>
                  <li>You can export your content before termination</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>8. Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>
                  BlogCMS is provided "as is" without warranties. We are not liable for indirect, 
                  incidental, or consequential damages arising from your use of our service.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>9. Changes to Terms</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>
                  We may modify these terms at any time. We will notify users of significant changes 
                  via email or through our service.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>10. Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                <p>
                  Questions about these Terms of Service should be sent to:
                </p>
                <ul>
                  <li>Email: legal@blogcms.com</li>
                  <li>Address: 123 Innovation Street, Tech City, TC 12345</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
