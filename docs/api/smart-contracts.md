---
sidebar_position: 3
---

# Smart Contracts

Reference documentation for LLM Share Network smart contracts.

## Overview

The protocol is built on Ethereum-compatible smart contracts that handle:
- Token transfers and staking
- Provider registration and management
- Inference request settlement
- Governance voting

## Contract Addresses

| Network | Address |
|---------|---------|
| Mainnet | `0x1234567890abcdef1234567890abcdef12345678` |
| Testnet | `0xabcdef1234567890abcdef1234567890abcdef12` |

## Core Contracts

### LLMToken

The native token contract.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract LLMToken is ERC20 {
    constructor() ERC20("LLM Share Network", "LLM") {
        _mint(msg.sender, 1_000_000_000 * 10**decimals());
    }
    
    function faucet() external {
        _mint(msg.sender, 1000 * 10**decimals());
    }
}
```

#### Functions

| Function | Description |
|----------|-------------|
| `faucet()` | Mint test tokens (testnet only) |
| `transfer(address to, uint256 amount)` | Transfer tokens |
| `approve(address spender, uint256 amount)` | Approve token spending |

### ProviderRegistry

Manages provider registration and staking.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface IProviderRegistry {
    function registerProvider(
        string memory name,
        string[] memory modelIds,
        uint256 stakeAmount
    ) external;
    
    function updateProvider(
        string memory name,
        string[] memory modelIds
    ) external;
    
    function unstake(uint256 amount) external;
    
    function getProvider(address provider) external view returns (
        string memory name,
        uint256 stake,
        bool active,
        uint256 rating
    );
}
```

### InferenceMarket

Handles inference requests and payments.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface IInferenceMarket {
    function requestInference(
        address provider,
        string memory modelId,
        bytes32 promptHash,
        uint256 maxPayment
    ) external returns (bytes32 requestId);
    
    function settleInference(
        bytes32 requestId,
        string memory response,
        uint256 payment
    ) external;
    
    function disputeInference(bytes32 requestId) external;
}
```

## Integration Examples

### JavaScript (Ethers.js)

```javascript
const { ethers } = require('ethers');

const providerRegistryAddress = '0x...';
const providerRegistryABI = [
  'function registerProvider(string name, string[] modelIds, uint256 stakeAmount) external',
  'function getProvider(address provider) external view returns (string memory, uint256, bool, uint256)'
];

async function registerProvider(name, modelIds, stakeAmount) {
  const contract = new ethers.Contract(
    providerRegistryAddress,
    providerRegistryABI,
    wallet
  );
  
  const tx = await contract.registerProvider(name, modelIds, stakeAmount);
  await tx.wait();
  
  console.log('Provider registered!');
}
```

### Python (Web3.py)

```python
from web3 import Web3

w3 = Web3(Web3.HTTPProvider('https://mainnet.llm-share-network.io'))

contract = w3.eth.contract(
    address='0x...',
    abi=[...]
)

tx = contract.functions.registerProvider(
    'My Provider',
    ['gpt-3.5-turbo'],
    1000
).buildTransaction({
    'from': wallet.address,
    'gas': 200000
})

signed_tx = wallet.sign_transaction(tx)
tx_hash = w3.eth.send_raw_transaction(signed_tx.rawTransaction)
```

## Events

### ProviderRegistry Events

```solidity
event ProviderRegistered(
    address indexed provider,
    string name,
    uint256 stake
);

event ProviderUpdated(
    address indexed provider,
    string name
);

event ProviderUnstaked(
    address indexed provider,
    uint256 amount
);
```

### InferenceMarket Events

```solidity
event InferenceRequested(
    bytes32 indexed requestId,
    address indexed consumer,
    address indexed provider,
    string modelId
);

event InferenceSettled(
    bytes32 indexed requestId,
    uint256 payment
);

event InferenceDisputed(
    bytes32 indexed requestId,
    address indexed disputer
);
```

## Security Considerations

1. **Access Control**: Only authorized addresses can perform administrative actions
2. **Reentrancy Protection**: All functions use OpenZeppelin's ReentrancyGuard
3. **Pausing**: Emergency pause functionality for critical issues
4. **Rate Limiting**: Prevents abuse through rate limiting

## Gas Optimization

| Operation | Estimated Gas |
|-----------|---------------|
| Register Provider | ~200,000 |
| Update Provider | ~100,000 |
| Request Inference | ~150,000 |
| Settle Inference | ~100,000 |
