---
sidebar_position: 2
---

# Quick Start

Get up and running with LLM Share Network in just 5 minutes.

## Step 1: Configure Your Wallet

First, configure your wallet to connect to the LLM Share Network:

```typescript
import { LLMClient, Network } from '@llm-share-network/sdk';

const client = new LLMClient({
  network: Network.TESTNET,
  // Connect using wallet signature
  signer: yourWalletSigner
});
```

## Step 2: Get Test Tokens

Navigate to our [Faucet](https://faucet.llm-share-network.io) to get test tokens for development.

## Step 3: List Available Models

Query the network for available models:

```typescript
const models = await client.listModels({
  // Filter options
  category: 'text-generation',
  minRating: 4.0,
  maxPrice: 0.001 // per 1K tokens
});

console.log('Available models:', models);
```

## Step 4: Run Inference

Make your first AI inference request:

```typescript
import { InferenceRequest } from '@llm-share-network/sdk';

const request: InferenceRequest = {
  modelId: 'gpt-3.5-turbo',
  prompt: 'What is the capital of France?',
  maxTokens: 100,
  temperature: 0.7
};

const response = await client.inference(request);

console.log('Response:', response.text);
console.log('Usage:', response.usage);
```

## Step 5: Monitor Usage

Track your API usage and spending:

```typescript
const usage = await client.getUsage({
  address: 'your-wallet-address',
  period: '30d'
});

console.log('Total requests:', usage.totalRequests);
console.log('Total tokens:', usage.totalTokens);
console.log('Total cost:', usage.totalCost);
```

## Complete Example

Here's a complete example that ties everything together:

```typescript
import { LLMClient, Network, InferenceRequest } from '@llm-share-network/sdk';

async function main() {
  const client = new LLMClient({
    network: Network.TESTNET,
    signer: yourWalletSigner
  });

  // List available models
  const models = await client.listModels({ category: 'text-generation' });
  console.log(`Found ${models.length} models`);

  // Select a model
  const model = models[0];
  console.log(`Using model: ${model.name}`);

  // Run inference
  const request: InferenceRequest = {
    modelId: model.id,
    prompt: 'Explain quantum computing in simple terms',
    maxTokens: 200,
    temperature: 0.5
  };

  const response = await client.inference(request);
  console.log('AI Response:', response.text);
}

main().catch(console.error);
```

## Next Steps

- [Provider Guide](/docs/guides/provider-guide) - Learn how to become a model provider
- [Configuration](/docs/getting-started/configuration) - Fine-tune your setup
- [API Reference](/docs/api/rest-api) - Explore the full API
