import { promises as fs } from 'fs';
import path from 'path';

export interface Grant {
  slug: string;
  title: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  region: string;
  link: string;
  notes: string;
  tags: string[];
  description?: string;
  howToQualify?: string[];
  howToApply?: string[];
  timeline?: string;
  tips?: string[];
}

export interface Credit {
  slug: string;
  program: string;
  value_usd: number;
  vendor_category: string;
  link: string;
  requirements: string;
  duration: string;
  notes: string;
  tags: string[];
}

const GRANTS_DIR = path.join(process.cwd(), 'content/grants');
const CREDITS_DIR = path.join(process.cwd(), 'content/credits');

export async function getAllGrants(): Promise<Grant[]> {
  try {
    const files = await fs.readdir(GRANTS_DIR);
    const grants = await Promise.all(
      files
        .filter((file) => file.endsWith('.json'))
        .map(async (file) => {
          const content = await fs.readFile(path.join(GRANTS_DIR, file), 'utf-8');
          return JSON.parse(content) as Grant;
        })
    );
    return grants.sort((a, b) => a.title.localeCompare(b.title));
  } catch (error) {
    console.error('Error loading grants:', error);
    return [];
  }
}

export async function getGrantBySlug(slug: string): Promise<Grant | null> {
  try {
    const filePath = path.join(GRANTS_DIR, `${slug}.json`);
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as Grant;
  } catch (error) {
    console.error(`Error loading grant ${slug}:`, error);
    return null;
  }
}

export async function getAllCredits(): Promise<Credit[]> {
  try {
    const files = await fs.readdir(CREDITS_DIR);
    const credits = await Promise.all(
      files
        .filter((file) => file.endsWith('.json'))
        .map(async (file) => {
          const content = await fs.readFile(path.join(CREDITS_DIR, file), 'utf-8');
          return JSON.parse(content) as Credit;
        })
    );
    return credits.sort((a, b) => b.value_usd - a.value_usd);
  } catch (error) {
    console.error('Error loading credits:', error);
    return [];
  }
}
