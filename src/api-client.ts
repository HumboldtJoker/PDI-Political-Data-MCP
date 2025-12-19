import axios, { AxiosInstance } from 'axios';
import type { Legislator, Bill, Vote, Committee, PoliticalDataConfig } from './types.js';

export class PoliticalDataClient {
  private client: AxiosInstance;

  constructor(config: PoliticalDataConfig) {
    this.client = axios.create({
      baseURL: config.baseUrl,
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey && { 'Authorization': `Bearer ${config.apiKey}` })
      },
      timeout: 30000
    });
  }

  async getLegislators(params?: {
    state?: string;
    chamber?: 'house' | 'senate';
    party?: string;
    page?: number;
    limit?: number;
  }): Promise<Legislator[]> {
    const response = await this.client.get('/legislators', { params });
    return response.data.results || response.data;
  }

  async getLegislatorById(id: string): Promise<Legislator> {
    const response = await this.client.get(`/legislators/${id}`);
    return response.data;
  }

  async searchLegislators(query: string): Promise<Legislator[]> {
    const response = await this.client.get('/legislators/search', {
      params: { q: query }
    });
    return response.data.results || response.data;
  }

  async getBills(params?: {
    congress?: number;
    chamber?: 'house' | 'senate';
    status?: string;
    subject?: string;
    page?: number;
    limit?: number;
  }): Promise<Bill[]> {
    const response = await this.client.get('/bills', { params });
    return response.data.results || response.data;
  }

  async getBillById(id: string): Promise<Bill> {
    const response = await this.client.get(`/bills/${id}`);
    return response.data;
  }

  async searchBills(query: string): Promise<Bill[]> {
    const response = await this.client.get('/bills/search', {
      params: { q: query }
    });
    return response.data.results || response.data;
  }

  async getVotes(params?: {
    congress?: number;
    chamber?: 'house' | 'senate';
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<Vote[]> {
    const response = await this.client.get('/votes', { params });
    return response.data.results || response.data;
  }

  async getVoteById(id: string): Promise<Vote> {
    const response = await this.client.get(`/votes/${id}`);
    return response.data;
  }

  async getLegislatorVotes(legislatorId: string, params?: {
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }): Promise<Vote[]> {
    const response = await this.client.get(`/legislators/${legislatorId}/votes`, { params });
    return response.data.results || response.data;
  }

  async getCommittees(params?: {
    chamber?: 'house' | 'senate' | 'joint';
    page?: number;
    limit?: number;
  }): Promise<Committee[]> {
    const response = await this.client.get('/committees', { params });
    return response.data.results || response.data;
  }

  async getCommitteeById(id: string): Promise<Committee> {
    const response = await this.client.get(`/committees/${id}`);
    return response.data;
  }
}
