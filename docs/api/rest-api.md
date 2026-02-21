---
sidebar_position: 1
---

# REST API

Complete reference for the LLM Share Network REST API.

## Base URL

```
https://api.llm-share-network.io/v1
```

## Authentication

All API requests require an API key in the header:

```bash
curl -X GET https://api.llm-share-network.io/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## Endpoints

### Models

#### List Models

```http
GET /models
```

Query Parameters:

| Parameter | Type | Description |
|-----------|------|-------------|
| `category` | string | Filter by category |
| `minRating` | number | Minimum provider rating |
| `maxPrice` | number | Maximum price per 1K tokens |

Response:

```json
{
  "models": [
    {
      "id": "gpt-3.5-turbo",
      "name": "GPT-3.5 Turbo",
      "provider": "0x123...",
      "category": "text-generation",
      "pricing": {
        "input": 0.0005,
        "output": 0.0015
      },
      "rating": 4.8,
      "latency": 120
    }
  ]
}
```

#### Get Model

```http
GET /models/:id
```

### Inference

#### Create Inference Request

```http
POST /inference
```

Request Body:

```json
{
  "model_id": "gpt-3.5-turbo",
  "prompt": "Hello, world!",
  "max_tokens": 100,
  "temperature": 0.7,
  "top_p": 1.0
}
```

Response:

```json
{
  "id": "req_123...",
  "status": "completed",
  "text": "Hello! How can I help you today?",
  "usage": {
    "prompt_tokens": 5,
    "completion_tokens": 15,
    "total_tokens": 20
  },
  "cost": 0.00003
}
```

### Providers

#### List Providers

```http
GET /providers
```

Response:

```json
{
  "providers": [
    {
      "address": "0x123...",
      "name": "My Provider",
      "stake": 1000,
      "models": ["gpt-3.5-turbo"],
      "uptime": 99.9,
      "rating": 4.8
    }
  ]
}
```

### User

#### Get Balance

```http
GET /user/balance
```

Response:

```json
{
  "balance": 100.50,
  "staked": 50.0
}
```

#### Get Usage

```http
GET /user/usage
```

Query Parameters:

| Parameter | Type | Description |
|-----------|------|-------------|
| `period` | string | Time period (24h, 7d, 30d) |

Response:

```json
{
  "total_requests": 1000,
  "total_tokens": 50000,
  "total_cost": 25.0,
  "requests_by_model": {
    "gpt-3.5-turbo": 800
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Invalid API key |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

## Rate Limits

- **Standard**: 100 requests/minute
- **Premium**: 1000 requests/minute

## SDK vs REST API

The SDK provides a simpler interface for most use cases. Use the REST API when:

- Building integrations in languages without SDK support
- Need fine-grained control over requests
- Building high-performance applications
