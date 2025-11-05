import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { CtaJoinSkool } from '@/components/CtaJoinSkool';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Join Our Skool Community - IAmTheAgency',
  description: 'Get weekly grant drops, templates, live workshops, and community support for just $9/mo.',
};

export default function SkoolPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6">
              Join the
              <span className="block text-primary-600">IAmTheAgency Community</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Get instant access to weekly grant drops, application templates,
              live workshops, and a supportive community of Black women founders.
            </p>
            <CtaJoinSkool placement="skool_top" />
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <Container>
          <h2 className="text-center mb-12">What's Inside</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card>
              <div className="text-4xl mb-4">📬</div>
              <h3 className="text-2xl font-bold mb-3">Weekly Grant Drops</h3>
              <p className="text-gray-600 leading-relaxed">
                Every Monday, we hand-deliver new grant opportunities, deadlines,
                and tips directly to the community. No more endless searching.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-2xl font-bold mb-3">Application Templates</h3>
              <p className="text-gray-600 leading-relaxed">
                Copy-paste templates for grant applications, pitch decks, and
                business plans that have won real funding.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-2xl font-bold mb-3">DM Office Hours</h3>
              <p className="text-gray-600 leading-relaxed">
                Get personalized feedback on your applications, business questions,
                and strategy directly from the IAmTheAgency team.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">🎥</div>
              <h3 className="text-2xl font-bold mb-3">Live Workshops</h3>
              <p className="text-gray-600 leading-relaxed">
                Monthly live sessions on topics like grant writing, pitching,
                stacking credits, and scaling bootstrapped. Replays included.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-3">Accountability Threads</h3>
              <p className="text-gray-600 leading-relaxed">
                Set goals, track your progress, and celebrate wins with other
                founders who get it. Stay motivated and consistent.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-2xl font-bold mb-3">Resource Library</h3>
              <p className="text-gray-600 leading-relaxed">
                Access our full database of grants, credits, tools, and guides—
                all organized and searchable in one place.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="max-w-2xl mx-auto">
            <Card className="border-4 border-primary-600">
              <div className="text-center">
                <h2 className="mb-4">Community Membership</h2>
                <div className="text-5xl font-bold text-primary-600 mb-2">$9</div>
                <p className="text-gray-600 mb-8">per month</p>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span>Weekly grant drops and updates</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span>Application templates and guides</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span>Live workshops (with replays)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span>DM office hours</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span>Full grants & credits database</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span>Private community access</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-3 text-xl">✓</span>
                    <span>Cancel anytime</span>
                  </li>
                </ul>
                <CtaJoinSkool placement="skool_mid" />
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <Container>
          <h2 className="text-center mb-12">Common Questions</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <h4 className="font-bold mb-2">What is Skool?</h4>
              <p className="text-gray-600">
                Skool is a community platform built for learning and connection.
                It's like a mix of Facebook Groups and a course platform—but
                way better organized and easier to use.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">Can I cancel anytime?</h4>
              <p className="text-gray-600">
                Yes! There's no contract or commitment. Cancel your membership
                anytime directly through Skool.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">Do I need to be Black to join?</h4>
              <p className="text-gray-600">
                While our content is curated specifically for Black women founders,
                all founders seeking grants and credits are welcome to join and learn.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">What if I'm just starting out?</h4>
              <p className="text-gray-600">
                Perfect! Many of our grants are for pre-revenue and early-stage
                founders. You'll find opportunities no matter where you are in
                your journey.
              </p>
            </Card>
            <Card>
              <h4 className="font-bold mb-2">How active is the community?</h4>
              <p className="text-gray-600">
                Very! We post weekly drops, run monthly workshops, and members
                engage daily with questions, wins, and support.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6 text-white">Join Us Today</h2>
            <p className="text-xl mb-8 text-primary-50">
              Get instant access to everything you need to find and win funding
              for your business—all for less than a fancy coffee.
            </p>
            <CtaJoinSkool
              placement="skool_bottom"
              label="Join Skool — $9/mo"
              variant="secondary"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
