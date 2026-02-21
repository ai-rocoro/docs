---
sidebar_position: 1
---

# TypeScript SDK

Official TypeScript/JavaScript SDK for LLM Share Network.

## Installation

```bash
npm install @llm-share-network/sdk
```

## Quick Start

```typescript
import { LLMClient, Network } from '@llm-share-network/sdk';

const client = new LLMClient({
  network: Network.MAINNET,
  signer: walletSigner
});
```

## API Reference

### LLMClient

The main client for interacting with the network.

```typescript
class LLMClient {
  constructor(config: ClientConfig);
  
  // Models
  listModels(filters?: ModelFilters): Promise<Model[]>;
  getModel(modelId: string): Promise<Model>;
  
  // Inference
  inference(request: InferenceRequest): Promise<InferenceResponse>;
  inferenceStream(request: InferenceRequest): AsyncGenerator<StreamChunk>;
  
  // User
  getBalance(): Promise<TokenBalance>;
  getUsage(period?: string): Promise<UsageStats>;
}
```

### Configuration

```typescript
interface ClientConfig {
  network: Network;
  rpcUrl?: string;
  signer: Signer;
  timeout?: number;
  retries?: number;
}
```

## Examples

### List Models

```typescript
const models = await client.listModels({
  category: 'text-generation',
  minRating: 4.0
});

for (const model of models) {
  console.log(`${model.name}: ${model.pricing.input} LLM/1K tokens`);
}
```

### Run Inference

```typescript
const response = await client.inference({
  modelId: 'gpt-3.5-turbo',
  prompt: 'What is machine learning?',
  maxTokens: 500,
  temperature: 0.7
});

console.log(response.text);
```

### Stream Response

```typescript
for await (const chunk of client.inferenceStream({
  modelId: 'gpt-3.5-turbo',
  prompt: 'Write a story',
  maxTokens: 1000
})) {
  process.stdout.write(chunk.text);
}
```

### Check Balance

```typescript
const balance = await client.getBalance();
console.log(`Balance: ${balance.available} LLM`);
console.log(`Staked: ${balance.staked} LLM`);
```

## Type Definitions

```typescript
interface Model {
  id: string;
  name: string;
  provider: string;
  category: string;
  pricing: {
    input: number;
    output: number;
  };
  rating: number;
}

interface InferenceRequest {
  modelId: string;
  prompt: string;
  maxTokens?: number;
  temperature?: number;
  topP?: number;
}

interface InferenceResponse {
  id: string;
  text: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  cost: number;
}
```

## React Integration

Install the React bindings:

```bash
npm install @llm-share-network/sdk-react
```

Use in React:

```tsx
import { useLLM } from '@llm-share-network/sdk-react';

function App() {
  const { generate, isLoading } = useLLM();
  
  const handleGenerate = async () => {
    const result = await generate({
      modelId: 'gpt-3.5-turbo',
      prompt: 'Hello'
    });
    console.log(result.text);
  };
  
  return (
    <button onClick={handleGenerate} disabled={isLoading}>
      {isLoading ? 'Generating...' : 'Generate'}
    </button>
  );
}
```
