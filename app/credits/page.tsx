import { getAllCredits } from '@/lib/data';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { RightRailSticky } from '@/components/ui/RightRailSticky';
import { CtaJoinSkool } from '@/components/CtaJoinSkool';
import { Button } from '@/components/ui/Button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Startup Credits - IAmTheAgency',
  description: 'Access over $500K in free credits from AWS, Google Cloud, HubSpot, and more to reduce your startup costs.',
};

export default async function CreditsPage() {
  const credits = await getAllCredits();

  return (
    <div className="py-12">
      <Container>
        <div className="mb-8">
          <h1 className="mb-4">Startup Credits</h1>
          <p className="text-xl text-gray-600">
            Access over $500,000 in free credits from top platforms. Reduce your
            operating costs and stretch your runway.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8">
          {/* Main Content */}
          <div>
            <div className="space-y-6">
              {credits.map((credit) => (
                <Card key={credit.slug}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h2 className="text-2xl font-bold text-primary-600">
                          {credit.program}
                        </h2>
                        <Badge variant="secondary" className="ml-2">
                          {credit.vendor_category}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-3">{credit.notes}</p>

                      <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
                        <div>
                          <div className="font-medium text-gray-600">
                            Requirements
                          </div>
                          <div className="text-gray-700">{credit.requirements}</div>
                        </div>
                        <div>
                          <div className="font-medium text-gray-600">Duration</div>
                          <div className="text-gray-700">{credit.duration}</div>
                        </div>
                      </div>

                      {credit.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {credit.tags.map((tag) => (
                            <Badge key={tag} variant="neutral">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <a
                        href={credit.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline">Learn More →</Button>
                      </a>
                    </div>

                    <div className="md:text-right">
                      <div className="text-3xl font-bold text-secondary-600">
                        ${credit.value_usd.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">in credits</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Bottom CTA */}
            <Card className="mt-8 bg-gradient-to-br from-primary-50 to-secondary-50">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-3">
                  Stack These Credits & Save Big
                </h3>
                <p className="text-gray-700 mb-6">
                  Combining these credits can save you $500K+ in operating costs.
                  Learn how in our Skool community.
                </p>
                <CtaJoinSkool
                  placement="credits_bottom"
                  label="Join Skool to Learn How"
                />
              </div>
            </Card>
          </div>

          {/* Right Rail */}
          <RightRailSticky>
            <Card className="mb-6">
              <h4 className="font-bold mb-3">Get Application Help</h4>
              <p className="text-sm text-gray-600 mb-4">
                Join Skool for step-by-step guides on applying to these programs
                and maximizing your credits.
              </p>
              <CtaJoinSkool
                placement="credits_sidebar"
                label="Join Skool"
                size="md"
              />
            </Card>

            <Card>
              <h4 className="font-bold mb-3">Total Value</h4>
              <div className="text-3xl font-bold text-secondary-600 mb-2">
                $
                {credits
                  .reduce((sum, c) => sum + c.value_usd, 0)
                  .toLocaleString()}
              </div>
              <p className="text-sm text-gray-600">
                in available startup credits
              </p>
            </Card>
          </RightRailSticky>
        </div>
      </Container>
    </div>
  );
}
