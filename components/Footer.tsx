import Link from 'next/link';
import { Container } from '@/components/ui/Container';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">IAmTheAgency</h3>
            <p className="text-sm leading-relaxed">
              Empowering Black women founders with grants, credits, and community.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/grants" className="hover:text-white transition-colors">
                  Grants Database
                </Link>
              </li>
              <li>
                <Link href="/credits" className="hover:text-white transition-colors">
                  Startup Credits
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="hover:text-white transition-colors">
                  Grant Match Quiz
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Community</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/skool" className="hover:text-white transition-colors">
                  Join Skool
                </Link>
              </li>
              <li>
                <Link href="/live" className="hover:text-white transition-colors">
                  Live Workshops
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <p className="text-sm">
              Join our Skool community for weekly drops, templates, and support.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {currentYear} IAmTheAgency. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
