'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CtaJoinSkool } from '@/components/CtaJoinSkool';
import { matchGrants } from '@/lib/quiz';
import { trackEvent } from '@/lib/posthog';
import Link from 'next/link';
import type { Grant } from '@/lib/data';
import type { QuizAnswers } from '@/lib/quiz';

interface QuizClientProps {
  grants: Grant[];
}

type Step = 'quiz' | 'email' | 'results';

export function QuizClient({ grants }: QuizClientProps) {
  const [step, setStep] = useState<Step>('quiz');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [email, setEmail] = useState('');
  const [matches, setMatches] = useState<Grant[]>([]);

  const questions = [
    {
      id: 'state',
      question: 'What state is your business based in?',
      type: 'text' as const,
      placeholder: 'e.g., California, New York, Texas',
    },
    {
      id: 'industry',
      question: 'What industry is your business in?',
      type: 'text' as const,
      placeholder: 'e.g., Tech, E-commerce, Consulting',
    },
    {
      id: 'stage',
      question: 'What stage is your business at?',
      type: 'select' as const,
      options: [
        { value: 'idea', label: 'Idea stage (pre-revenue)' },
        { value: 'early', label: 'Early stage (some revenue)' },
        { value: 'growth', label: 'Growth stage (scaling)' },
      ],
    },
    {
      id: 'ownership',
      question: 'Business ownership (select all that apply)',
      type: 'multi' as const,
      options: [
        { id: 'blackOwned', label: 'Black-owned' },
        { id: 'womenOwned', label: 'Women-owned' },
      ],
    },
    {
      id: 'timeAvailable',
      question: 'How much time can you dedicate to grant applications this week?',
      type: 'select' as const,
      options: [
        { value: 'less-than-2', label: 'Less than 2 hours' },
        { value: '2-5', label: '2-5 hours' },
        { value: 'more-than-5', label: 'More than 5 hours' },
      ],
    },
  ];

  const currentQ = questions[currentQuestion];

  const handleAnswer = (value: any) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz complete, move to email gate
      trackEvent('quiz_completed', { answers });
      setStep('email');
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Track email capture
    trackEvent('email_captured', { email, source: 'quiz' });

    // Calculate matches
    const results = matchGrants(answers as QuizAnswers, grants);
    setMatches(results);
    setStep('results');
  };

  const canProceed = () => {
    const answer = answers[currentQ.id as keyof QuizAnswers];
    if (currentQ.type === 'multi') {
      return true; // Multi-select is optional
    }
    return answer !== undefined && answer !== '';
  };

  if (step === 'email') {
    return (
      <div className="py-20">
        <Container size="sm">
          <Card className="max-w-lg mx-auto">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">📧</div>
              <h2 className="text-3xl font-bold mb-3">Almost There!</h2>
              <p className="text-gray-600">
                Enter your email to see your personalized grant matches.
              </p>
            </div>

            <form onSubmit={handleEmailSubmit}>
              <div className="mb-4">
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

              <Button type="submit" className="w-full" size="lg">
                Show My Matches
              </Button>
            </form>

            <p className="text-xs text-gray-500 text-center mt-4">
              We'll send you your matches and occasional grant updates. No spam.
            </p>
          </Card>
        </Container>
      </div>
    );
  }

  if (step === 'results') {
    return (
      <div className="py-12">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🎉</div>
              <h1 className="mb-4">Your Top Grant Matches</h1>
              <p className="text-xl text-gray-600">
                Based on your answers, here are the 3 best grants for you:
              </p>
            </div>

            <div className="space-y-6 mb-8">
              {matches.map((grant, idx) => (
                <Card key={grant.slug} hover>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{grant.title}</h3>
                      <p className="text-gray-600 mb-3">{grant.notes}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {grant.tags.map((tag) => (
                          <Badge key={tag} variant="neutral">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-primary-600">
                            {grant.amount}
                          </span>
                          <span className="text-gray-600 text-sm ml-2">
                            · Deadline: {grant.deadline}
                          </span>
                        </div>
                        <Link href={`/grants/${grant.slug}`}>
                          <Button variant="outline">View Details</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* CTAs */}
            <Card className="bg-gradient-to-br from-primary-50 to-secondary-50 mb-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-3">
                  Ready to Apply? Get Support!
                </h3>
                <p className="text-gray-700 mb-6">
                  Join our Skool community for application templates, feedback,
                  and weekly grant drops delivered to your inbox.
                </p>
                <CtaJoinSkool
                  placement="quiz_results_primary"
                  label="Join Skool — Weekly Updates"
                />
              </div>
            </Card>

            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Not ready to join yet? No problem.
              </p>
              <Link
                href="/grants"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Browse all grants →
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  // Quiz Step
  return (
    <div className="py-20">
      <Container size="sm">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="mb-4">Find Your Perfect Grants</h1>
            <p className="text-xl text-gray-600">
              Answer 5 quick questions to discover grants tailored to your business.
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-gray-600">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <Card>
            <h2 className="text-2xl font-bold mb-6">{currentQ.question}</h2>

            {currentQ.type === 'text' && (
              <input
                type="text"
                value={(answers[currentQ.id as keyof QuizAnswers] as string) || ''}
                onChange={(e) => handleAnswer(e.target.value)}
                placeholder={currentQ.placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-6"
              />
            )}

            {currentQ.type === 'select' && (
              <div className="space-y-3 mb-6">
                {currentQ.options?.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full px-6 py-4 rounded-lg border-2 text-left transition-all ${
                      answers[currentQ.id as keyof QuizAnswers] === option.value
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-primary-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}

            {currentQ.type === 'multi' && (
              <div className="space-y-3 mb-6">
                {currentQ.options?.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center p-4 rounded-lg border-2 border-gray-300 hover:border-primary-300 cursor-pointer transition-all"
                  >
                    <input
                      type="checkbox"
                      checked={!!(answers as any)[option.id]}
                      onChange={(e) => {
                        setAnswers((prev) => ({
                          ...prev,
                          [option.id]: e.target.checked,
                        }));
                      }}
                      className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                    />
                    <span className="ml-3 font-medium">{option.label}</span>
                  </label>
                ))}
              </div>
            )}

            <div className="flex gap-4">
              {currentQuestion > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion(currentQuestion - 1)}
                >
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex-1"
                size="lg"
              >
                {currentQuestion < questions.length - 1 ? 'Next' : 'See My Matches'}
              </Button>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}
