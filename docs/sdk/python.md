---
sidebar_position: 2
---

# Python SDK

Official Python SDK for LLM Share Network.

## Installation

```bash
pip install llm-share-network
```

## Quick Start

```python
from llm_share_network import LLMClient, Network

client = LLMClient(
    network=Network.MAINNET,
    private_key="your-private-key"
)
```

## API Reference

### LLMClient

The main client for interacting with the network.

```python
class LLMClient:
    def __init__(self, config: ClientConfig)
    
    # Models
    def list_models(self, filters: ModelFilters) -> List[Model]
    def get_model(self, model_id: str) -> Model
    
    # Inference
    def inference(self, request: InferenceRequest) -> InferenceResponse
    def inference_stream(self, request: InferenceRequest) -> Generator[StreamChunk]
    
    # User
    def get_balance(self) -> TokenBalance
    def get_usage(self, period: str) -> UsageStats
```

### Configuration

```python
@dataclass
class ClientConfig:
    network: Network
    rpc_url: Optional[str] = None
    private_key: str
    timeout: int = 30000
    retries: int = 3
```

## Examples

### List Models

```python
models = client.list_models(
    category="text-generation",
    min_rating=4.0
)

for model in models:
    print(f"{model.name}: {model.pricing.input} LLM/1K tokens")
```

### Run Inference

```python
response = client.inference(
    model_id="gpt-3.5-turbo",
    prompt="What is machine learning?",
    max_tokens=500,
    temperature=0.7
)

print(response.text)
```

### Stream Response

```python
for chunk in client.inference_stream(
    model_id="gpt-3.5-turbo",
    prompt="Write a story",
    max_tokens=1000
):
    print(chunk.text, end="")
```

### Check Balance

```python
balance = client.get_balance()
print(f"Balance: {balance.available} LLM")
print(f"Staked: {balance.staked} LLM")
```

## Type Definitions

```python
@dataclass
class Model:
    id: str
    name: str
    provider: str
    category: str
    pricing: Pricing
    rating: float

@dataclass
class Pricing:
    input: float
    output: float

@dataclass
class InferenceRequest:
    model_id: str
    prompt: str
    max_tokens: Optional[int] = 1000
    temperature: Optional[float] = 0.7
    top_p: Optional[float] = 1.0

@dataclass
class InferenceResponse:
    id: str
    text: str
    usage: Usage
    cost: float

@dataclass
class Usage:
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
```

## Async Support

For async operations:

```python
import asyncio
from llm_share_network import AsyncLLMClient

async def main():
    client = AsyncLLMClient(
        network=Network.MAINNET,
        private_key="your-private-key"
    )
    
    response = await client.inference(
        model_id="gpt-3.5-turbo",
        prompt="Hello"
    )
    
    print(response.text)

asyncio.run(main())
```

## Django Integration

```python
# settings.py
LLM_SHARE_CONFIG = {
    'network': 'mainnet',
    'private_key': os.environ.get('LLM_PRIVATE_KEY')
}

# views.py
from llm_share_network import LLMClient
from django.conf import settings

def generate_text(request):
    client = LLMClient(
        network=settings.LLM_SHARE_CONFIG['network'],
        private_key=settings.LLM_SHARE_CONFIG['private_key']
    )
    
    response = client.inference(
        model_id="gpt-3.5-turbo",
        prompt=request.POST['prompt']
    )
    
    return JsonResponse({'text': response.text})
```

## Flask Integration

```python
from flask import Flask, request, jsonify
from llm_share_network import LLMClient, Network

app = Flask(__name__)
client = LLMClient(network=Network.MAINNET, private_key="key")

@app.route('/generate', methods=['POST'])
def generate():
    response = client.inference(
        model_id="gpt-3.5-turbo",
        prompt=request.json['prompt']
    )
    return jsonify({'text': response.text})
```
