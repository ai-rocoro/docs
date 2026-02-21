---
sidebar_position: 3
---

# Governance

Learn how the LLM Share Network is governed by its community.

## Overview

LLM Share Network uses a decentralized governance model where token holders can propose and vote on protocol changes.

## Token-Based Voting

Each LLM token represents one vote. The more tokens you hold, the more voting power you have.

### Voting Power

| Token Balance | Voting Power |
|---------------|--------------|
| 1 - 100 LLM | 1 vote per token |
| 101 - 1,000 LLM | 1.5x multiplier |
| 1,001 - 10,000 LLM | 2x multiplier |
| 10,000+ LLM | 3x multiplier |

## Governance Process

### 1. Proposal Creation

Any token holder with > 10,000 LLM can create a proposal:

```typescript
const proposal = await governance.createProposal({
  title: 'Reduce Minimum Stake',
  description: 'Reduce minimum stake from 100 to 50 LLM',
  executionData: '0x1234...',
  votingPeriod: 7 * 24 * 60 * 60 // 7 days
});
```

### 2. Discussion Period

After creation, there's a 3-day discussion period where community members can debate the proposal.

### 3. Voting

Token holders cast their votes:

```typescript
await governance.vote({
  proposalId: 1,
  vote: 'for', // 'for', 'against', or 'abstain'
  reason: 'Lower stake requirements will increase network participation'
});
```

### 4. Execution

If the proposal passes, it can be executed after a 2-day timelock:

```typescript
await governance.executeProposal(1);
```

## Proposal Types

### Parameter Changes

- Adjust minimum stake
- Modify fee structures
- Update tokenomics

### Protocol Upgrades

- Add new features
- Smart contract upgrades
- Integration changes

### Treasury

- Fund development
- Marketing budget
- Community grants

## Delegation

You can delegate your voting power to another address:

```typescript
await governance.delegate('0xdelegatee...');
```

To undelegate:

```typescript
await governance.delegate('0x0000000000000000000000000000000000000000');
```

## Governance Parameters

| Parameter | Value |
|-----------|-------|
| Minimum Proposal Threshold | 10,000 LLM |
| Voting Period | 7 days |
| Discussion Period | 3 days |
| Execution Delay | 2 days |
| Quorum | 10% of total voting power |

## Getting Started

### 1. Acquire LLM Tokens

Get LLM tokens through:
- Purchase on exchanges
- Earn by providing services

### 2. Connect Wallet

Connect your wallet to the governance portal:

```typescript
const governance = new GovernanceClient({
  signer: walletSigner
});
```

### 3. Vote

Browse active proposals and cast your vote on the [governance portal](https://governance.llm-share-network.io).

## FAQ

### How do I create a proposal?

You need at least 10,000 LLM tokens to create a proposal. Use the governance SDK or visit the governance portal.

### When can I vote?

Voting is open during the voting period (7 days after the discussion period ends).

### How long does it take for a proposal to execute?

After passing, there's a 2-day timelock before execution.

### Can I change my vote?

No, votes are final once cast.
