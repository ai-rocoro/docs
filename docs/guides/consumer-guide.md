---
sidebar_position: 2
---

# Consumer Guide

Learn how to consume AI models on the LLM Share Network as a consumer.

## Overview

Consumers are applications or users that request AI model inference from the network. This guide covers how to effectively use the network as a consumer.

## Getting Started

### 1. Acquire LLM Tokens

You'll need LLM tokens to pay for inference requests. You can:

- Purchase from exchanges
- Get from the faucet (testnet)
- Receive from other users

### 2. Set Up Your Client

```typescript
import { LLMClient, Network } from '@llm-share-network/sdk';

const client = new LLMClient({
  network: Network.MAINNET,
  signer: yourWalletSigner
});
```

### 3. Find Models

Browse available models on the network:

```typescript
const models = await client.listModels({
  category: 'text-generation',
  minRating: 4.0,
  maxPrice: 0.001
});
```

## Making Requests

### Text Generation

```typescript
const response = await client.inference({
  modelId: 'gpt-3.5-turbo',
  prompt: 'Write a short story about a robot.',
  maxTokens: 500,
  temperature: 0.7
});
```

### Chat Completion

```typescript
const response = await client.chat({
  modelId: 'gpt-3.5-turbo',
  messages: [
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: 'What is quantum computing?' }
  ],
  temperature: 0.7
});
```

### Streaming Responses

For streaming responses:

```typescript
const stream = await client.inferenceStream({
  modelId: 'gpt-3.5-turbo',
  prompt: 'Count to 10',
  maxTokens: 100
});

for await (const chunk of stream) {
  console.log(chunk.text);
}
```

## Request Options

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `modelId` | string | required | Model identifier |
| `prompt` | string | required | Input prompt |
| `maxTokens` | number | 1000 | Maximum tokens to generate |
| `temperature` | number | 0.7 | Sampling temperature (0-2) |
| `topP` | number | 1.0 | Nucleus sampling |
| `stream` | boolean | false | Enable streaming |

## Batch Requests

Process multiple requests efficiently:

```typescript
const requests = [
  { modelId: 'gpt-3.5-turbo', prompt: 'Hello' },
  { modelId: 'gpt-3.5-turbo', prompt: 'World' }
];

const responses = await client.batchInference(requests);
```

## Managing Costs

### Setting Budgets

```typescript
const client = new LLMClient({
  // ... other config
  budget: {
    maxPerRequest: 0.01,    // Max cost per request
    maxPerDay: 1.0,         // Max cost per day
    notifyThreshold: 0.8     // Alert at 80% of budget
  }
});
```

### Monitoring Usage

```typescript
const usage = await client.getUsage({
  period: '30d'
});

console.log('Total spent:', usage.totalCost);
console.log('Requests:', usage.totalRequests);
console.log('Tokens used:', usage.totalTokens);
```

## Best Practices

1. **Model Selection**: Choose models based on your needs - smaller models are faster and cheaper
2. **Caching**: Implement caching for repeated requests
3. **Budget Limits**: Always set budget limits to prevent overspending
4. **Error Handling**: Implement proper error handling and retries
5. **Monitoring**: Regularly monitor your usage and costs

## Error Handling

```typescript
try {
  const response = await client.inference(request);
} catch (error) {
  if (error.code === 'INSUFFICIENT_BALANCE') {
    // Handle insufficient balance
  } else if (error.code === 'MODEL_NOT_FOUND') {
    // Handle model not available
  } else {
    // Handle other errors
  }
}
```

## Integrations

### HTTP API

You can also use the HTTP API directly:

```bash
curl -X POST https://api.llm-share-network.io/v1/inference \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model_id": "gpt-3.5-turbo",
    "prompt": "Hello world"
  }'
```
