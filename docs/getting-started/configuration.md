---
sidebar_position: 3
---

# Configuration

Learn how to configure the LLM Share Network SDK for your specific needs.

## Client Configuration

The `LLMClient` accepts a configuration object with the following options:

```typescript
import { LLMClient, Network } from '@llm-share-network/sdk';

const client = new LLMClient({
  // Network configuration
  network: Network.MAINNET,
  rpcUrl: 'https://mainnet.llm-share-network.io',
  
  // Authentication
  signer: walletSigner,
  address: '0x...',
  
  // API settings
  timeout: 30000,
  retries: 3,
  
  // Logging
  logLevel: 'info'
});
```

## Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `network` | `Network` | `MAINNET` | Network to connect to |
| `rpcUrl` | `string` | auto | Custom RPC URL |
| `signer` | `Signer` | required | Wallet signer |
| `address` | `string` | from signer | Wallet address |
| `timeout` | `number` | 30000 | Request timeout in ms |
| `retries` | `number` | 3 | Number of retry attempts |
| `logLevel` | `string` | 'warn' | Logging level |

## Environment Variables

You can also configure the SDK using environment variables:

```bash
# .env
LLM_NETWORK=mainnet
LLM_RPC_URL=https://mainnet.llm-share-network.io
LLM_WALLET_PRIVATE_KEY=your-private-key
LLM_LOG_LEVEL=info
```

## Provider Configuration

If you're running a provider node, you'll need additional configuration:

```typescript
import { ProviderNode } from '@llm-share-network/sdk';

const provider = new ProviderNode({
  // Node configuration
  nodeId: 'my-provider-node',
  port: 8080,
  
  // Model configuration
  models: [
    {
      id: 'gpt-3.5-turbo',
      name: 'GPT-3.5 Turbo',
      category: 'text-generation',
      maxBatchSize: 10,
      pricing: {
        input: 0.0005,  // per 1K tokens
        output: 0.0015
      }
    }
  ],
  
  // Resource limits
  maxConcurrentRequests: 100,
  maxQueueSize: 1000,
  
  // Monitoring
  metricsPort: 9090,
  healthCheckPort: 8081
});
```

## Network-Specific Settings

### Mainnet

```typescript
const mainnetClient = new LLMClient({
  network: Network.MAINNET,
  // Mainnet uses real tokens
  gasStrategy: 'standard'
});
```

### Testnet

```typescript
const testnetClient = new LLMClient({
  network: Network.TESTNET,
  // Testnet has lower gas costs
  gasStrategy: 'fast'
});
```

### Local Development

```typescript
const localClient = new LLMClient({
  network: Network.LOCAL,
  rpcUrl: 'http://localhost:8545',
  // No gas fees on local network
  gasStrategy: 'none'
});
```

## Advanced Options

### Custom Middleware

Add custom middleware to intercept requests:

```typescript
const client = new LLMClient({
  // ... other options
  middleware: [
    async (request, next) => {
      console.log('Request:', request);
      const response = await next(request);
      console.log('Response:', response);
      return response;
    }
  ]
});
```

### Rate Limiting

Configure rate limiting for your application:

```typescript
const client = new LLMClient({
  // ... other options
  rateLimit: {
    maxRequests: 100,
    windowMs: 60000 // 1 minute
  }
});
```

## Next Steps

- [Provider Guide](/docs/guides/provider-guide) - Configure a provider node
- [API Reference](/docs/api/rest-api) - Explore full API options
