---
sidebar_position: 3
---

# SDK Guide

This guide covers advanced SDK usage and integration patterns.

## Installation

```bash
npm install @llm-share-network/sdk
```

## Quick Start

```typescript
import { LLMClient } from '@llm-share-network/sdk';

const client = new LLMClient({
  network: 'mainnet',
  signer: walletSigner
});
```

## Core Concepts

### Client

The main entry point for interacting with the network:

```typescript
import { LLMClient, Network } from '@llm-share-network/sdk';

const client = new LLMClient({
  network: Network.MAINNET,
  signer: walletSigner
});
```

### Models

Models represent AI models available on the network:

```typescript
// List all available models
const models = await client.listModels();

// Get a specific model
const model = await client.getModel('gpt-3.5-turbo');

// Filter models
const textModels = await client.listModels({
  category: 'text-generation'
});
```

### Requests

Make inference requests:

```typescript
const response = await client.inference({
  modelId: 'gpt-3.5-turbo',
  prompt: 'Hello, world!',
  maxTokens: 100
});
```

## Advanced Features

### WebSocket Connections

For real-time updates:

```typescript
import { WebSocketClient } from '@llm-share-network/sdk';

const ws = new WebSocketClient({
  url: 'wss://ws.llm-share-network.io'
});

ws.on('request', (request) => {
  console.log('New request:', request);
});

ws.on('block', (block) => {
  console.log('New block:', block);
});
```

### Batch Processing

Process multiple requests efficiently:

```typescript
const requests = [
  { modelId: 'gpt-3.5-turbo', prompt: 'Hello' },
  { modelId: 'gpt-3.5-turbo', prompt: 'World' },
  { modelId: 'gpt-3.5-turbo', prompt: '!' }
];

const responses = await client.batchInference(requests, {
  parallel: true,
  timeout: 30000
});
```

### Event Listeners

Listen to network events:

```typescript
client.on('request', (event) => {
  console.log('New inference request:', event);
});

client.on('model.registered', (event) => {
  console.log('New model registered:', event.model);
});
```

## TypeScript Support

The SDK is written in TypeScript and provides full type definitions:

```typescript
import {
  LLMClient,
  InferenceRequest,
  InferenceResponse,
  Model,
  Provider
} from '@llm-share-network/sdk';

const request: InferenceRequest = {
  modelId: 'gpt-3.5-turbo',
  prompt: 'Hello',
  maxTokens: 100
};

const response: InferenceResponse = await client.inference(request);
```

## Error Handling

```typescript
import { LLMClient, LLMError } from '@llm-share-network/sdk';

try {
  const response = await client.inference(request);
} catch (error) {
  if (error instanceof LLMError) {
    switch (error.code) {
      case 'INSUFFICIENT_BALANCE':
        console.log('Please add more tokens');
        break;
      case 'MODEL_NOT_FOUND':
        console.log('Model not available');
        break;
      case 'NETWORK_ERROR':
        console.log('Network error, please retry');
        break;
    }
  }
}
```

## React Integration

Use the SDK with React:

```tsx
import { useLLM } from '@llm-share-network/sdk-react';

function App() {
  const { client, isConnected } = useLLM();

  const handleInference = async () => {
    const response = await client.inference({
      modelId: 'gpt-3.5-turbo',
      prompt: 'Hello'
    });
    console.log(response.text);
  };

  return (
    <button onClick={handleInference} disabled={!isConnected}>
      Generate
    </button>
  );
}
```

## Node.js Integration

Server-side usage:

```typescript
import { LLMClient } from '@llm-share-network/sdk';
import { ethers } from 'ethers';

const wallet = new ethers.Wallet(process.env.PRIVATE_KEY);
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

const client = new LLMClient({
  network: 'mainnet',
  signer: wallet.connect(provider)
});
```

## Testing

Use the test network for development:

```typescript
const testClient = new LLMClient({
  network: Network.TESTNET,
  signer: walletSigner
});

// Get test tokens from faucet
await testClient.faucet();
```

## Migration Guide

### v1 to v2

```typescript
// v1
const client = new LLMClient('mainnet');

// v2
const client = new LLMClient({
  network: Network.MAINNET
});
```

## Best Practices

1. **Environment Variables**: Store sensitive data in environment variables
2. **Error Handling**: Always handle errors appropriately
3. **Rate Limiting**: Implement rate limiting for production use
4. **Caching**: Cache model lists and frequently accessed data
5. **Monitoring**: Track usage and performance metrics
