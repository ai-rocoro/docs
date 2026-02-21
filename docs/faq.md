---
sidebar_position: 1
---

# FAQ

Frequently Asked Questions about LLM Share Network.

## General

### What is LLM Share Network?

LLM Share Network is a decentralized protocol that enables secure and efficient sharing of Large Language Models across a distributed network of providers and consumers.

### Why use a decentralized AI network?

- **Cost Efficiency**: Competitive pricing through market competition
- **No Single Point of Failure**: Distributed infrastructure
- **Censorship Resistance**: Open access to AI capabilities
- **Community Governance**: Users control the protocol's future

### How do I get started?

1. Install the SDK: `npm install @llm-share-network/sdk`
2. Configure your wallet
3. Get test tokens from the faucet
4. Make your first inference request

## For Consumers

### How much does it cost?

Pricing varies by model and provider. You can view prices before making requests:

```typescript
const models = await client.listModels({ maxPrice: 0.001 });
```

### What models are available?

The network supports various models including:
- GPT-3.5 Turbo
- GPT-4
- Llama 2
- Claude
- And many more...

### Is there a free tier?

Yes! New users receive test tokens from the faucet for development and testing.

### How do I pay for requests?

Payments are made in LLM tokens, automatically deducted from your wallet balance.

## For Providers

### How do I become a provider?

1. Stake at least 100 LLM tokens
2. Register your node on the network
3. Deploy your AI models
4. Start serving requests

### How much can I earn?

Earnings depend on:
- Number of requests served
- Your pricing
- Network demand
- Node performance

### What hardware do I need?

Requirements vary by model:
- **Basic**: CPU-only, 4 cores, 16GB RAM
- **Standard**: GPU recommended (RTX 3080+)
- **Enterprise**: High-end GPU (A100+)

### How do I set my pricing?

```bash
llm-provider model update --id gpt-3.5-turbo --pricing 0.002
```

## Security

### Is my data secure?

Yes. All requests are encrypted and providers do not retain your data after inference.

### Can providers see my prompts?

Providers receive encrypted prompts and cannot decrypt them.

### What happens if a provider misbehaves?

The protocol includes slashing mechanisms for providers who:
- Serve incorrect results
- Go offline frequently
- Act maliciously

## Troubleshooting

### Why is my request failing?

Common causes:
- Insufficient balance
- Provider offline
- Network congestion

### How do I get help?

- Discord: [Join our community](https://discord.gg/llm-share-network)
- GitHub: [Open an issue](https://github.com/llm-share-network)
- Forum: [Start a discussion](https://forum.llm-share-network.io)

## Technical

### What blockchain does it use?

Ethereum-compatible (EVM) chains are supported.

### What are the gas fees?

Gas fees vary by network. You can set your own gas strategy.

### Is there rate limiting?

Yes, rate limits apply based on your tier:
- Standard: 100 requests/minute
- Premium: 1000 requests/minute
