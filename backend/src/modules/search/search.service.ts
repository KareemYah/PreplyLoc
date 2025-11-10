import { Injectable } from '@nestjs/common';
import algoliasearch, { SearchClient } from 'algoliasearch';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SearchService {
  private readonly client: SearchClient | null;
  private readonly tutorIndex: string;

  constructor(private readonly config: ConfigService) {
    const appId = this.config.get<string>('search.algoliaAppId');
    const apiKey = this.config.get<string>('search.algoliaApiKey');
    this.tutorIndex = this.config.get<string>('search.tutorIndex') ?? 'tutors';
    this.client = appId && apiKey ? algoliasearch(appId, apiKey) : null;
  }

  async indexTutor(tutor: any) {
    if (!this.client) return;
    const index = this.client.initIndex(this.tutorIndex);
    await index.saveObject({ ...tutor, objectID: tutor.id });
  }

  async searchTutors(query: string, filters?: Record<string, any>) {
    if (!this.client) {
      return { hits: [] };
    }
    const index = this.client.initIndex(this.tutorIndex);
    const algoliaFilters = [] as string[];
    if (filters?.language) {
      algoliaFilters.push(`languages:${filters.language}`);
    }
    if (filters?.minRate) {
      algoliaFilters.push(`hourlyRate >= ${filters.minRate}`);
    }
    if (filters?.maxRate) {
      algoliaFilters.push(`hourlyRate <= ${filters.maxRate}`);
    }
    return index.search(query, { filters: algoliaFilters.join(' AND ') });
  }
}
