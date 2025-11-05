import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { CtaJoinSkool } from '@/components/CtaJoinSkool';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IAmTheAgency - Grants & Credits for Black Women Founders',
  description: 'Your go-to resource for micro-grants, startup credits, and funding opportunities for bootstrapped Black women entrepreneurs.',
};

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20 md:py-32">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">
              Funding for Bootstrapped
              <span className="block text-primary-600">Black Women Founders</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Discover micro-grants, startup credits, and a supportive community
              to help you build and scale your business—without giving up equity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CtaJoinSkool placement="hero" />
              <Link
                href="/grants"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-2xl border-2 border-primary-600 text-primary-600 hover:bg-primary-50 transition-colors"
              >
                Browse Grants
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* What You Get */}
      <section className="py-20">
        <Container>
          <h2 className="text-center mb-12">What You Get</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-2xl font-bold mb-3">Curated Grants</h3>
              <p className="text-gray-600">
                Hand-picked micro-grants and funding opportunities updated weekly.
                No more endless searching—we do the work for you.
              </p>
            </Card>
            <Card hover>
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-2xl font-bold mb-3">Startup Credits</h3>
              <p className="text-gray-600">
                Access $500K+ in credits for tools like AWS, Google Cloud, HubSpot,
                and more—saving you thousands in operating costs.
              </p>
            </Card>
            <Card hover>
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-3">Supportive Community</h3>
              <p className="text-gray-600">
                Join Black women founders in our Skool community for weekly drops,
                accountability, and direct access to resources.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Who It's For */}
      <section className="py-20 bg-gray-50">
        <Container>
          <h2 className="text-center mb-12">Who This Is For</h2>
          <div className="max-w-3xl mx-auto">
            <Card>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">✓</span>
                  <span>Black women founders building bootstrapped businesses</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">✓</span>
                  <span>Early-stage entrepreneurs seeking non-dilutive funding</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">✓</span>
                  <span>Founders who want to stack credits and reduce costs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-3 text-2xl">✓</span>
                  <span>Solopreneurs and small teams ready to scale smartly</span>
                </li>
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <Container>
          <h2 className="text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold mb-2">Join Skool</h4>
              <p className="text-gray-600 text-sm">
                Get instant access to our community and resources for just $9/mo.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold mb-2">Browse & Filter</h4>
              <p className="text-gray-600 text-sm">
                Search our curated database of grants and credits tailored to your needs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold mb-2">Apply & Track</h4>
              <p className="text-gray-600 text-sm">
                Use our templates and guides to submit winning applications.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-semibold mb-2">Grow & Scale</h4>
              <p className="text-gray-600 text-sm">
                Win grants, stack credits, and build your business with confidence.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-primary-50">
        <Container>
          <h2 className="text-center mb-12">Join Founders Like You</h2>
          <div className="max-w-3xl mx-auto text-center">
            <Card>
              <p className="text-xl text-gray-700 italic mb-4">
                "IAmTheAgency helped me discover grants I never knew existed.
                I secured $15K in funding and $200K in credits in just 3 months!"
              </p>
              <p className="font-semibold">— Community Member</p>
            </Card>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <Container>
          <h2 className="text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <h4 className="font-bold mb-2">Do I need to have revenue to apply for grants?</h4>
              <p className="text-gray-600">
                Not always! Many grants are available for pre-revenue and early-stage founders.
                We tag grants by eligibility so you can filter by your stage.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">What's included in the Skool community?</h4>
              <p className="text-gray-600">
                You get weekly grant drops, application templates, live workshops,
                DM office hours, and accountability threads—all for $9/mo.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">Are startup credits really free?</h4>
              <p className="text-gray-600">
                Yes! Companies like AWS, Google Cloud, and HubSpot offer credits
                to qualifying startups to help you get started without upfront costs.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">Can I access grants outside the US?</h4>
              <p className="text-gray-600">
                Most grants are US-based, but we also include international and
                global opportunities. Filter by region to find what's available to you.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">How often is the database updated?</h4>
              <p className="text-gray-600">
                We update our grants and credits database weekly to ensure you never
                miss a deadline or new opportunity.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6 text-white">Ready to Fund Your Vision?</h2>
            <p className="text-xl mb-8 text-primary-50">
              Join our community and get instant access to grants, credits,
              and resources built for Black women founders.
            </p>
            <CtaJoinSkool
              placement="footer_cta"
              label="Join Skool — $9/mo"
              variant="secondary"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
