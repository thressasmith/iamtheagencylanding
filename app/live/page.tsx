'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Countdown } from '@/components/ui/Countdown';
import { CtaJoinSkool } from '@/components/CtaJoinSkool';
import { trackEvent } from '@/lib/posthog';

export default function LivePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [registered, setRegistered] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);

  // Set workshop date (example: 30 days from now)
  const workshopDate = new Date();
  workshopDate.setDate(workshopDate.getDate() + 30);
  workshopDate.setHours(14, 0, 0, 0); // 2 PM

  useEffect(() => {
    // Check for member access via query param or cookie
    const params = new URLSearchParams(window.location.search);
    const isMember = params.get('member') === 'true';
    const hasCookie = document.cookie.includes('skool_member=true');

    if (isMember || hasCookie) {
      setHasAccess(true);
      if (isMember) {
        // Set cookie if coming from query param
        document.cookie = 'skool_member=true; path=/; max-age=31536000';
      }
    }
  }, []);

  const handleRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    // Track registration
    trackEvent('workshop_registration', { name, email });

    // Stub: In production, send to email service/backend
    console.log('Workshop registration:', { name, email });

    setRegistered(true);
  };

  if (registered) {
    return (
      <div className="py-20">
        <Container size="sm">
          <Card className="max-w-2xl mx-auto text-center">
            <div className="text-6xl mb-6">🎉</div>
            <h1 className="mb-4">You're Registered!</h1>
            <p className="text-xl text-gray-600 mb-6">
              Check your email for the workshop link and calendar invite.
              We'll send you a reminder 24 hours before the event.
            </p>
            <div className="bg-primary-50 rounded-2xl p-6 mb-6">
              <div className="text-sm font-medium text-gray-600 mb-2">
                Workshop Date & Time
              </div>
              <div className="text-2xl font-bold text-primary-600">
                {workshopDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              <div className="text-xl font-semibold mt-1">
                {workshopDate.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                  timeZoneName: 'short',
                })}
              </div>
            </div>
            <p className="text-gray-600 mb-6">
              Want access to the replay and exclusive grant templates?
            </p>
            <CtaJoinSkool
              placement="live_post_registration"
              label="Join Skool — Get Replay + Kit"
            />
          </Card>
        </Container>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-primary-600 text-white px-4 py-2 rounded-full font-semibold mb-6">
              🔴 LIVE WORKSHOP
            </div>
            <h1 className="mb-6">
              Win Micro-Grants + Stack Credits
              <span className="block text-primary-600">in 30 Days</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Join us for a live workshop where we break down the exact system
              to find, apply, and win micro-grants while stacking startup credits—
              all without giving up equity.
            </p>

            {/* Countdown */}
            <div className="mb-8">
              <div className="text-sm font-medium text-gray-600 mb-4">
                Workshop starts in:
              </div>
              <Countdown targetDate={workshopDate} />
            </div>
          </div>
        </Container>
      </section>

      {/* What You'll Learn */}
      <section className="py-20">
        <Container>
          <h2 className="text-center mb-12">What You'll Learn</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">
                How to Find the Right Grants
              </h3>
              <p className="text-gray-600">
                Stop wasting time on grants you don't qualify for. Learn the
                exact filters and keywords to find opportunities that match your
                business.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">✍️</div>
              <h3 className="text-xl font-bold mb-3">
                Application Templates That Win
              </h3>
              <p className="text-gray-600">
                Get plug-and-play templates for grant applications that have
                secured over $100K in funding for real founders.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-3">
                How to Stack $500K in Credits
              </h3>
              <p className="text-gray-600">
                Discover which startup credit programs to apply for first and
                how to combine them to maximize your runway.
              </p>
            </Card>
            <Card>
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="text-xl font-bold mb-3">
                The 30-Day Action Plan
              </h3>
              <p className="text-gray-600">
                Walk away with a step-by-step plan to apply for 3 grants and
                secure your first credits in the next 30 days.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Registration */}
      <section className="py-20 bg-gray-50">
        <Container size="sm">
          <div className="max-w-2xl mx-auto">
            <Card>
              <div className="text-center mb-8">
                <h2 className="mb-4">Save Your Seat (It's Free)</h2>
                <p className="text-gray-600">
                  Limited to 100 attendees. Register now to secure your spot.
                </p>
              </div>

              <form onSubmit={handleRegistration}>
                <div className="space-y-4 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Register for Free
                </Button>
              </form>
            </Card>
          </div>
        </Container>
      </section>

      {/* Replay Access (only shown to members) */}
      {hasAccess && (
        <section className="py-20">
          <Container>
            <Card className="max-w-3xl mx-auto bg-gradient-to-br from-secondary-50 to-primary-50">
              <div className="text-center">
                <div className="text-5xl mb-4">🎥</div>
                <h2 className="mb-4">Workshop Replay Available</h2>
                <p className="text-xl text-gray-700 mb-6">
                  As a Skool member, you have access to the full workshop replay
                  plus bonus materials and templates.
                </p>
                <Button size="lg">Watch Replay Now</Button>
              </div>
            </Card>
          </Container>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6 text-white">
              Want the Replay + Templates?
            </h2>
            <p className="text-xl mb-8 text-primary-50">
              Join our Skool community to get instant access to all workshop
              replays, application templates, and weekly grant drops.
            </p>
            <CtaJoinSkool
              placement="live_closer"
              label="Join Skool — Get Replay + Kit"
              variant="secondary"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
