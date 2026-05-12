import { createClient } from '@sanity/client';
import axios, { AxiosError } from 'axios';



// Sanity Config
const sanityClient = createClient({
  projectId: 'your_project_id',
  dataset: 'production',
  apiVersion: '2025-03-15', // use current date
  useCdn: false,            // false for fresh migration data
});

// Directus Config
const DIRECTUS_API_URL = 'https://your-instance.directus.app/items/property_listings';
const DIRECTUS_TOKEN = 'your_directus_static_token';

// --- Interfaces ---

interface SanityProperty {
  _id: string;
  title: string;
  price: number;
  suburb: string;
  publishedAt: string;
  active: boolean;
}

interface DirectusProperty {
  external_id: string;
  listing_title: string;
  asking_price: number;
  location: string;
  date_published: string;
  status: 'published' | 'draft';
}

// --- Transformation Logic ---

const transformRecord = (source: SanityProperty): DirectusProperty => ({
  external_id: source._id,
  listing_title: source.title,
  asking_price: source.price,
  location: source.suburb,
  date_published: source.publishedAt,
  status: source.active ? 'published' : 'draft'
});

// --- Migration Engine ---

async function migrate() {
  try {
    console.log('Fetching listings from Sanity...');
    
    // GROQ Query to fetch properties (adjust '_type' to your actual Sanity schema name)
    const query = `*[_type == "property"]{ _id, title, price, suburb, publishedAt, active }`;
    const listings: SanityProperty[] = await sanityClient.fetch(query);

    if (!listings.length) {
      console.log('No records found to migrate.');
      return;
    }

    console.log(`Starting migration of ${listings.length} records...`);
    
    let successCount = 0;
    let failureCount = 0;

    for (const record of listings) {
      const transformed = transformRecord(record);
      
      try {
        await postToDirectus(transformed);
        console.log(`[Success]: [${record._id}]`);
        successCount++;
      } catch (error) {
        console.error(`[Failed] : [${record._id}] - ${(error as Error).message}`);
        failureCount++;
      }
    }

    console.log(`\nMigration Finished: ${successCount} Succeeded, ${failureCount} Failed.`);

  } catch (err) {
    console.error('Fatal Error fetching from Sanity:', (err as Error).message);
  }
}

async function postToDirectus(data: DirectusProperty, retries = 3): Promise<void> {
  try {
    await axios.post(DIRECTUS_API_URL, data, {
      headers: {
        'Authorization': `Bearer ${DIRECTUS_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    if (retries > 0) {
      console.warn(`Retrying [${data.external_id}]... (${retries} left)`);
      await new Promise(res => setTimeout(res, 1000)); 
      return postToDirectus(data, retries - 1);
    }
    throw error;
  }
}

migrate();
