#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import dotenv from 'dotenv';
import { PoliticalDataClient } from './api-client.js';
import type { PoliticalDataConfig } from './types.js';

dotenv.config();

const config: PoliticalDataConfig = {
  apiKey: process.env.POLITICALDATA_API_KEY,
  baseUrl: process.env.POLITICALDATA_BASE_URL || 'https://api.politicaldata.com/v1',
};

const client = new PoliticalDataClient(config);

const tools: Tool[] = [
  {
    name: 'get_legislators',
    description: 'Get a list of legislators with optional filters',
    inputSchema: {
      type: 'object',
      properties: {
        state: {
          type: 'string',
          description: 'Two-letter state code (e.g., CA, NY, TX)',
        },
        chamber: {
          type: 'string',
          enum: ['house', 'senate'],
          description: 'Legislative chamber',
        },
        party: {
          type: 'string',
          description: 'Political party (e.g., Democratic, Republican, Independent)',
        },
        page: {
          type: 'number',
          description: 'Page number for pagination',
        },
        limit: {
          type: 'number',
          description: 'Number of results per page',
        },
      },
    },
  },
  {
    name: 'get_legislator',
    description: 'Get detailed information about a specific legislator by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Legislator ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'search_legislators',
    description: 'Search for legislators by name or keyword',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query (name, keyword, etc.)',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_bills',
    description: 'Get a list of bills with optional filters',
    inputSchema: {
      type: 'object',
      properties: {
        congress: {
          type: 'number',
          description: 'Congress number (e.g., 118 for 118th Congress)',
        },
        chamber: {
          type: 'string',
          enum: ['house', 'senate'],
          description: 'Legislative chamber',
        },
        status: {
          type: 'string',
          description: 'Bill status (e.g., introduced, passed, enacted)',
        },
        subject: {
          type: 'string',
          description: 'Bill subject or topic',
        },
        page: {
          type: 'number',
          description: 'Page number for pagination',
        },
        limit: {
          type: 'number',
          description: 'Number of results per page',
        },
      },
    },
  },
  {
    name: 'get_bill',
    description: 'Get detailed information about a specific bill by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Bill ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'search_bills',
    description: 'Search for bills by keyword, title, or bill number',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query (keyword, title, bill number, etc.)',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_votes',
    description: 'Get a list of votes with optional filters',
    inputSchema: {
      type: 'object',
      properties: {
        congress: {
          type: 'number',
          description: 'Congress number (e.g., 118 for 118th Congress)',
        },
        chamber: {
          type: 'string',
          enum: ['house', 'senate'],
          description: 'Legislative chamber',
        },
        startDate: {
          type: 'string',
          description: 'Start date for vote range (YYYY-MM-DD)',
        },
        endDate: {
          type: 'string',
          description: 'End date for vote range (YYYY-MM-DD)',
        },
        page: {
          type: 'number',
          description: 'Page number for pagination',
        },
        limit: {
          type: 'number',
          description: 'Number of results per page',
        },
      },
    },
  },
  {
    name: 'get_vote',
    description: 'Get detailed information about a specific vote by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Vote ID',
        },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_legislator_votes',
    description: 'Get voting record for a specific legislator',
    inputSchema: {
      type: 'object',
      properties: {
        legislatorId: {
          type: 'string',
          description: 'Legislator ID',
        },
        startDate: {
          type: 'string',
          description: 'Start date for vote range (YYYY-MM-DD)',
        },
        endDate: {
          type: 'string',
          description: 'End date for vote range (YYYY-MM-DD)',
        },
        page: {
          type: 'number',
          description: 'Page number for pagination',
        },
        limit: {
          type: 'number',
          description: 'Number of results per page',
        },
      },
      required: ['legislatorId'],
    },
  },
  {
    name: 'get_committees',
    description: 'Get a list of committees with optional filters',
    inputSchema: {
      type: 'object',
      properties: {
        chamber: {
          type: 'string',
          enum: ['house', 'senate', 'joint'],
          description: 'Legislative chamber or joint committee',
        },
        page: {
          type: 'number',
          description: 'Page number for pagination',
        },
        limit: {
          type: 'number',
          description: 'Number of results per page',
        },
      },
    },
  },
  {
    name: 'get_committee',
    description: 'Get detailed information about a specific committee by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Committee ID',
        },
      },
      required: ['id'],
    },
  },
];

const server = new Server(
  {
    name: 'politicaldata-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const { name, arguments: args } = request.params;

    if (!args) {
      throw new Error('Missing arguments');
    }

    switch (name) {
      case 'get_legislators': {
        const legislators = await client.getLegislators(args as any);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(legislators, null, 2),
            },
          ],
        };
      }

      case 'get_legislator': {
        const legislator = await client.getLegislatorById(args.id as string);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(legislator, null, 2),
            },
          ],
        };
      }

      case 'search_legislators': {
        const legislators = await client.searchLegislators(args.query as string);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(legislators, null, 2),
            },
          ],
        };
      }

      case 'get_bills': {
        const bills = await client.getBills(args as any);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(bills, null, 2),
            },
          ],
        };
      }

      case 'get_bill': {
        const bill = await client.getBillById(args.id as string);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(bill, null, 2),
            },
          ],
        };
      }

      case 'search_bills': {
        const bills = await client.searchBills(args.query as string);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(bills, null, 2),
            },
          ],
        };
      }

      case 'get_votes': {
        const votes = await client.getVotes(args as any);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(votes, null, 2),
            },
          ],
        };
      }

      case 'get_vote': {
        const vote = await client.getVoteById(args.id as string);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(vote, null, 2),
            },
          ],
        };
      }

      case 'get_legislator_votes': {
        const votes = await client.getLegislatorVotes(
          args.legislatorId as string,
          args as any
        );
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(votes, null, 2),
            },
          ],
        };
      }

      case 'get_committees': {
        const committees = await client.getCommittees(args as any);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(committees, null, 2),
            },
          ],
        };
      }

      case 'get_committee': {
        const committee = await client.getCommitteeById(args.id as string);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(committee, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('PoliticalData MCP server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
