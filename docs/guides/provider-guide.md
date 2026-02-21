---
sidebar_position: 1
---

# Provider Guide

Learn how to become a model provider on the LLM Share Network and earn tokens by serving AI inference requests.

## Overview

Model providers contribute computational resources to the network by running inference nodes. Providers are compensated in LLM tokens for their services.

## Requirements

### Hardware Requirements

| Tier | CPU | RAM | GPU | Storage |
|------|-----|-----|-----|---------|
| Basic | 4 cores | 16GB | Optional | 100GB SSD |
| Standard | 8 cores | 32GB | NVIDIA RTX 3080+ | 500GB SSD |
| Enterprise | 16+ cores | 64GB | NVIDIA A100+ | 1TB NVMe |

### Software Requirements

- Node.js v18 or higher
- Docker (optional, for containerized deployment)
- Stable internet connection
- Web3 wallet with LLM tokens for staking

## Setup

### 1. Install the Provider Node

```bash
npm install -g @llm-share-network/provider

# Initialize configuration
llm-provider init
```

### 2. Configure Your Node

Edit the configuration file:

```yaml
# config.yaml
node:
  name: "My Provider Node"
  location: "US-West"
  
wallet:
  address: "0x..."
  privateKey: "${PRIVATE_KEY}"
  
models:
  - id: "llama-2-70b"
    enabled: true
    pricing:
      input: 0.001
      output: 0.003
      
network:
  rpcUrl: "https://mainnet.llm-share-network.io"
  chainId: 1
```

### 3. Stake Tokens

You need to stake LLM tokens to become a provider:

```bash
llm-provider stake --amount 1000
```

Minimum stake: 100 LLM tokens

### 4. Start Your Node

```bash
llm-provider start
```

## Managing Models

### Adding Models

```bash
llm-provider model add --id gpt-4 --pricing 0.002
```

### Updating Pricing

```bash
llm-provider model update --id gpt-4 --pricing 0.0025
```

### Removing Models

```bash
llm-provider model remove --id gpt-4
```

## Monitoring

### View Node Status

```bash
llm-provider status
```

### View Earnings

```bash
llm-provider earnings
```

### View Metrics

Access the metrics dashboard at `http://localhost:9090/metrics`

## Best Practices

1. **Reliability**: Ensure your node has high uptime (99%+)
2. **Performance**: Use GPUs for faster inference
3. **Pricing**: Research competitor pricing to stay competitive
4. **Monitoring**: Set up alerts for node health and earnings
5. **Security**: Never expose your private key in configuration files

## Troubleshooting

### Node Not Starting

Check logs for errors:
```bash
llm-provider logs
```

### Low Request Volume

- Verify your node is registered correctly
- Check your pricing is competitive
- Ensure your node has good latency to the network

### Connection Issues

- Verify your RPC URL is correct
- Check your internet connection
- Ensure your firewall allows outbound connections
