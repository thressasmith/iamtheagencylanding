import { getGrantBySlug, getAllGrants } from '@/lib/data';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { RightRailSticky } from '@/components/ui/RightRailSticky';
import { CtaJoinSkool } from '@/components/CtaJoinSkool';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface GrantDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const grants = await getAllGrants();
  return grants.map((grant) => ({
    slug: grant.slug,
  }));
}

export async function generateMetadata({
  params,
}: GrantDetailPageProps): Promise<Metadata> {
  const grant = await getGrantBySlug(params.slug);

  if (!grant) {
    return {
      title: 'Grant Not Found',
    };
  }

  return {
    title: `${grant.title} - IAmTheAgency`,
    description: grant.notes,
  };
}

export default async function GrantDetailPage({ params }: GrantDetailPageProps) {
  const grant = await getGrantBySlug(params.slug);

  if (!grant) {
    notFound();
  }

  return (
    <div className="py-12">
      <Container>
        <div className="mb-6">
          <Link
            href="/grants"
            className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-1"
          >
            ← Back to Grants
          </Link>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8">
          {/* Main Content */}
          <div>
            <h1 className="mb-4">{grant.title}</h1>

            {/* Quick Facts */}
            <Card className="mb-8 bg-primary-50">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    Grant Amount
                  </div>
                  <div className="text-3xl font-bold text-primary-600">
                    {grant.amount}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    Deadline
                  </div>
                  <div className="text-2xl font-semibold">{grant.deadline}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    Region
                  </div>
                  <div className="text-lg font-medium">{grant.region}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    Eligibility
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {grant.eligibility.map((e) => (
                      <Badge key={e} variant="primary">
                        {e}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Description */}
            {grant.description && (
              <Card className="mb-6">
                <h2 className="text-2xl font-bold mb-4">About This Grant</h2>
                <p className="text-gray-700 leading-relaxed">{grant.description}</p>
              </Card>
            )}

            {/* How to Qualify */}
            {grant.howToQualify && grant.howToQualify.length > 0 && (
              <Card className="mb-6">
                <h2 className="text-2xl font-bold mb-4">How to Qualify</h2>
                <ul className="space-y-2">
                  {grant.howToQualify.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-primary-600 mr-3 text-xl">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* How to Apply */}
            {grant.howToApply && grant.howToApply.length > 0 && (
              <Card className="mb-6">
                <h2 className="text-2xl font-bold mb-4">How to Apply</h2>
                <ol className="space-y-3">
                  {grant.howToApply.map((step, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-gray-700 pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            )}

            {/* Timeline */}
            {grant.timeline && (
              <Card className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Timeline</h2>
                <p className="text-gray-700 leading-relaxed">{grant.timeline}</p>
              </Card>
            )}

            {/* Tips */}
            {grant.tips && grant.tips.length > 0 && (
              <Card className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Tips for Success</h2>
                <ul className="space-y-2">
                  {grant.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-secondary-600 mr-3 text-xl">💡</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Additional Info */}
            <Card className="mb-6">
              <h2 className="text-2xl font-bold mb-4">Additional Information</h2>
              <p className="text-gray-700 leading-relaxed mb-4">{grant.notes}</p>
              {grant.tags.length > 0 && (
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-2">Tags</div>
                  <div className="flex flex-wrap gap-2">
                    {grant.tags.map((tag) => (
                      <Badge key={tag} variant="neutral">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* Apply Button */}
            <Card className="bg-gradient-to-br from-primary-50 to-secondary-50">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-3">Ready to Apply?</h3>
                <p className="text-gray-700 mb-6">
                  Visit the official grant website to submit your application.
                </p>
                <a
                  href={grant.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button size="lg">Apply Now →</Button>
                </a>
              </div>
            </Card>
          </div>

          {/* Right Rail */}
          <RightRailSticky>
            <Card className="mb-6">
              <h4 className="font-bold mb-3">Need Help Applying?</h4>
              <p className="text-sm text-gray-600 mb-4">
                Get application templates, feedback, and support in our Skool
                community.
              </p>
              <CtaJoinSkool
                placement="grant_detail_sidebar"
                label="Join Skool"
                size="md"
              />
            </Card>

            <Card>
              <h4 className="font-bold mb-3">Quick Facts</h4>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-medium text-gray-600">Amount</dt>
                  <dd className="font-semibold">{grant.amount}</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-600">Deadline</dt>
                  <dd className="font-semibold">{grant.deadline}</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-600">Region</dt>
                  <dd className="font-semibold">{grant.region}</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-600">Official Link</dt>
                  <dd>
                    <a
                      href={grant.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 break-words"
                    >
                      Visit Website →
                    </a>
                  </dd>
                </div>
              </dl>
            </Card>
          </RightRailSticky>
        </div>
      </Container>
    </div>
  );
}
