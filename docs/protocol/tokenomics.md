---
sidebar_position: 2
---

# Tokenomics

Understanding the LLM Share Network token economics.

## Token Overview

| Property | Value |
|----------|-------|
| Token Name | LLM Share Network |
| Symbol | LLM |
| Decimals | 18 |
| Total Supply | 1,000,000,000 LLM |
| Contract | 0x123... |

## Token Distribution

| Allocation | Percentage | Amount |
|------------|------------|--------|
| Community & Rewards | 40% | 400M LLM |
| Team | 20% | 200M LLM |
| Investors | 20% | 200M LLM |
| Foundation | 15% | 150M LLM |
| Airdrop | 5% | 50M LLM |

## Token Utility

### 1. Payment

LLM tokens are used to pay for AI inference services:

```typescript
const response = await client.inference({
  modelId: 'gpt-3.5-turbo',
  prompt: 'Hello'
});
// Payment automatically deducted in LLM tokens
```

### 2. Staking

Providers must stake LLM tokens to participate in the network:

```bash
llm-provider stake --amount 1000
```

Minimum stake: 100 LLM tokens

### 3. Governance

LLM token holders can vote on protocol upgrades:

```typescript
const proposal = await governance.getProposal(1);
await governance.vote(proposalId, 'for');
```

### 4. Rewards

Providers earn LLM tokens for:
- Serving inference requests
- Maintaining network uptime
- Participating in governance

## Economic Model

### Provider Revenue

Providers earn tokens based on:
- Number of requests served
- Model pricing
- Network demand

```
Revenue = Requests × Price_per_Request
```

### Token Velocity

The token is designed to have low velocity:
- Staking reduces circulating supply
- Governance locks tokens
- Rewards encourage long-term holding

## Inflation/Deflation

- **Initial Supply**: 1B LLM
- **Inflation**: 2% annually for staking rewards
- **Burn**: 0.1% of transaction fees burned

## Vesting Schedule

| Group | Cliff | Duration |
|-------|-------|----------|
| Team | 12 months | 36 months |
| Investors | 6 months | 24 months |
| Foundation | None | 48 months |
| Community | None | Immediate |

## Getting LLM Tokens

1. **Purchase**: Decentralized exchanges (Uniswap, Sushiswap)
2. **Earn**: Provide AI inference services
3. **Faucet**: Testnet tokens for development

## Wallet Integration

```typescript
import { LLMClient, Network } from '@llm-share-network/sdk';

const client = new LLMClient({
  network: Network.MAINNET,
  signer: walletSigner
});

// Check balance
const balance = await client.getBalance();
console.log('LLM Balance:', balance);
```
