---
sidebar_position: 1
---

# Installation

This guide will help you set up your development environment for LLM Share Network.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0 or higher)
- **npm** (v9.0 or higher) or **yarn**
- **Git**
- **Wallet** (MetaMask or other Web3 wallet)

## Install the SDK

Choose your preferred package manager:

```bash
# Using npm
npm install @llm-share-network/sdk

# Using yarn
yarn add @llm-share-network/sdk

# Using pnpm
pnpm add @llm-share-network/sdk
```

## TypeScript Setup

If you're using TypeScript, you'll need to install the type definitions:

```bash
npm install --save-dev @types/node
```

Create a `tsconfig.json` in your project root:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## Verify Installation

Create a test file to verify the installation:

```typescript
import { LLMClient } from '@llm-share-network/sdk';

const client = new LLMClient({
  network: 'mainnet',
  wallet: 'your-wallet-address'
});

console.log('LLM Share Network SDK initialized successfully!');
```

Run the test:

```bash
npx ts-node test.ts
```

## Network Configuration

The SDK supports multiple networks:

| Network | Chain ID | RPC URL |
|---------|----------|---------|
| Mainnet | 1 | https://mainnet.llm-share-network.io |
| Testnet | 5 | https://testnet.llm-share-network.io |
| Local | 31337 | http://localhost:8545 |

## Next Steps

- [Quick Start Guide](/docs/getting-started/quickstart) - Run your first inference
- [Configuration](/docs/getting-started/configuration) - Configure advanced options
