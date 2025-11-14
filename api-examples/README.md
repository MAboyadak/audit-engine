# API Examples Collection

This directory contains API request examples for testing the Audit Engine API.

## Postman Collection

Import `audit-engine.postman_collection.json` into Postman to get started quickly.

## Insomnia Collection

Import `audit-engine.insomnia.json` into Insomnia for a similar experience.

## cURL Examples

See `curl-examples.sh` for command-line examples.

## Quick Start

### Using Postman

1. Import the collection file
2. Set the `base_url` variable to your API endpoint (default: `http://localhost:3000`)
3. Start making requests!

### Using cURL

```bash
# Make the script executable
chmod +x curl-examples.sh

# Run examples
./curl-examples.sh
```

## Environment Variables

Set these in your API client:
- `base_url`: Base URL of your API (e.g., `http://localhost:3000`)
- `store_id`: Your test store ID
- `branch_id`: Your test branch ID

