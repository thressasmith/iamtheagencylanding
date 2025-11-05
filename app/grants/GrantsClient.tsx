'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { RightRailSticky } from '@/components/ui/RightRailSticky';
import { CtaJoinSkool } from '@/components/CtaJoinSkool';
import type { Grant } from '@/lib/data';

interface GrantsClientProps {
  grants: Grant[];
}

export function GrantsClient({ grants }: GrantsClientProps) {
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [eligibilityFilter, setEligibilityFilter] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Extract unique regions and eligibility criteria
  const regions = useMemo(() => {
    const uniqueRegions = new Set(grants.map((g) => g.region));
    return ['all', ...Array.from(uniqueRegions)];
  }, [grants]);

  const eligibilityOptions = useMemo(() => {
    const all = new Set<string>();
    grants.forEach((g) => {
      g.eligibility.forEach((e) => all.add(e));
    });
    return Array.from(all).sort();
  }, [grants]);

  // Filter grants
  const filteredGrants = useMemo(() => {
    return grants.filter((grant) => {
      // Region filter
      if (regionFilter !== 'all' && grant.region !== regionFilter) {
        return false;
      }

      // Eligibility filter
      if (eligibilityFilter.length > 0) {
        const hasMatch = eligibilityFilter.some((e) =>
          grant.eligibility.some((ge) => ge.includes(e))
        );
        if (!hasMatch) return false;
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchableText = `${grant.title} ${grant.notes} ${grant.eligibility.join(' ')} ${grant.tags.join(' ')}`.toLowerCase();
        if (!searchableText.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [grants, regionFilter, eligibilityFilter, searchQuery]);

  const toggleEligibility = (option: string) => {
    setEligibilityFilter((prev) =>
      prev.includes(option)
        ? prev.filter((e) => e !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="py-12">
      <Container>
        <div className="mb-8">
          <h1 className="mb-4">Grants Database</h1>
          <p className="text-xl text-gray-600">
            Browse {grants.length} curated grant opportunities. Filter by region,
            eligibility, and more.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8">
          {/* Main Content */}
          <div>
            {/* Filters */}
            <Card className="mb-6">
              <div className="space-y-4">
                {/* Search */}
                <div>
                  <label htmlFor="search" className="block text-sm font-medium mb-2">
                    Search
                  </label>
                  <input
                    id="search"
                    type="text"
                    placeholder="Search grants..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                {/* Region Filter */}
                <div>
                  <label htmlFor="region" className="block text-sm font-medium mb-2">
                    Region
                  </label>
                  <select
                    id="region"
                    value={regionFilter}
                    onChange={(e) => setRegionFilter(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {regions.map((region) => (
                      <option key={region} value={region}>
                        {region === 'all' ? 'All Regions' : region}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Eligibility Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Eligibility (select multiple)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {eligibilityOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => toggleEligibility(option)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                          eligibilityFilter.includes(option)
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(regionFilter !== 'all' ||
                  eligibilityFilter.length > 0 ||
                  searchQuery) && (
                  <button
                    onClick={() => {
                      setRegionFilter('all');
                      setEligibilityFilter([]);
                      setSearchQuery('');
                    }}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </Card>

            {/* Results */}
            <div className="mb-4 text-gray-600">
              Showing {filteredGrants.length} of {grants.length} grants
            </div>

            <div className="space-y-4">
              {filteredGrants.map((grant) => (
                <Link key={grant.slug} href={`/grants/${grant.slug}`}>
                  <Card hover className="cursor-pointer">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 text-primary-600">
                          {grant.title}
                        </h3>
                        <p className="text-gray-600 mb-3">{grant.notes}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {grant.tags.map((tag) => (
                            <Badge key={tag} variant="neutral">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="text-sm text-gray-500">
                          <div>
                            <strong>Eligibility:</strong> {grant.eligibility.join(', ')}
                          </div>
                          <div>
                            <strong>Region:</strong> {grant.region}
                          </div>
                        </div>
                      </div>
                      <div className="md:text-right">
                        <div className="text-2xl font-bold text-primary-600 mb-1">
                          {grant.amount}
                        </div>
                        <div className="text-sm text-gray-600">
                          Deadline: {grant.deadline}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredGrants.length === 0 && (
              <Card>
                <p className="text-center text-gray-600 py-8">
                  No grants found matching your filters. Try adjusting your search.
                </p>
              </Card>
            )}
          </div>

          {/* Right Rail */}
          <RightRailSticky>
            <Card>
              <h4 className="font-bold mb-3">Get Weekly Updates</h4>
              <p className="text-sm text-gray-600 mb-4">
                Join Skool to get new grants delivered to you every Monday—plus
                templates and support.
              </p>
              <CtaJoinSkool
                placement="grants_sidebar"
                label="Join Skool"
                size="md"
              />
            </Card>
          </RightRailSticky>
        </div>
      </Container>
    </div>
  );
}
