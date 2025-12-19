# PoliticalData.com MCP Server

A Model Context Protocol (MCP) server that provides structured access to political data from PoliticalData.com, including information about legislators, bills, votes, and committees.

## Features

- **Legislators**: Search and retrieve information about U.S. legislators
- **Bills**: Query congressional bills with filtering and search capabilities
- **Votes**: Access voting records for bills and individual legislators
- **Committees**: Get information about congressional committees and their members

## Installation

```bash
npm install
npm run build
```

## Configuration

Create a `.env` file in the root directory (use `.env.example` as a template):

```env
POLITICALDATA_API_KEY=your_api_key_here
POLITICALDATA_BASE_URL=https://api.politicaldata.com/v1
```

## Usage

### As a Standalone Server

```bash
npm start
```

### With Claude Desktop

Add this to your Claude Desktop configuration file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "politicaldata": {
      "command": "node",
      "args": ["/absolute/path/to/PDI-Political-Data-MCP/dist/index.js"],
      "env": {
        "POLITICALDATA_API_KEY": "your_api_key_here"
      }
    }
  }
}
```

## Available Tools

### Legislators

- **get_legislators**: Get a list of legislators with optional filters (state, chamber, party)
- **get_legislator**: Get detailed information about a specific legislator by ID
- **search_legislators**: Search for legislators by name or keyword

### Bills

- **get_bills**: Get a list of bills with optional filters (congress, chamber, status, subject)
- **get_bill**: Get detailed information about a specific bill by ID
- **search_bills**: Search for bills by keyword, title, or bill number

### Votes

- **get_votes**: Get a list of votes with optional filters (congress, chamber, date range)
- **get_vote**: Get detailed information about a specific vote by ID
- **get_legislator_votes**: Get voting record for a specific legislator

### Committees

- **get_committees**: Get a list of committees with optional filters (chamber)
- **get_committee**: Get detailed information about a specific committee by ID

## Examples

### Find Legislators from California

```typescript
{
  "tool": "get_legislators",
  "arguments": {
    "state": "CA",
    "chamber": "senate"
  }
}
```

### Search for Bills

```typescript
{
  "tool": "search_bills",
  "arguments": {
    "query": "climate change"
  }
}
```

### Get Legislator Voting Record

```typescript
{
  "tool": "get_legislator_votes",
  "arguments": {
    "legislatorId": "B000944",
    "startDate": "2024-01-01",
    "endDate": "2024-12-31"
  }
}
```

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Watch mode for development
npm run dev
```

## API Structure

The server consists of:

- **src/index.ts**: Main MCP server implementation
- **src/api-client.ts**: PoliticalData.com API client
- **src/types.ts**: TypeScript type definitions

## Error Handling

All API errors are caught and returned with descriptive error messages. Network timeouts are set to 30 seconds.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues related to:
- This MCP server: Open an issue on GitHub
- PoliticalData.com API: Contact PoliticalData.com support
- MCP Protocol: Visit https://modelcontextprotocol.io
