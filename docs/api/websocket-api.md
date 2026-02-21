---
sidebar_position: 2
---

# WebSocket API

Real-time communication with the LLM Share Network via WebSocket.

## Connection

Connect to the WebSocket endpoint:

```
wss://ws.llm-share-network.io/v1
```

## Authentication

Authenticate using your API key:

```javascript
const ws = new WebSocket('wss://ws.llm-share-network.io/v1');

ws.on('open', () => {
  ws.send(JSON.stringify({
    type: 'auth',
    apiKey: 'YOUR_API_KEY'
  }));
});
```

## Messages

### Client Messages

#### Subscribe

Subscribe to events:

```json
{
  "type": "subscribe",
  "channel": "inference",
  "filters": {
    "modelId": "gpt-3.5-turbo"
  }
}
```

#### Inference Request

Send an inference request:

```json
{
  "type": "inference",
  "id": "req_123",
  "model_id": "gpt-3.5-turbo",
  "prompt": "Hello",
  "max_tokens": 100
}
```

### Server Messages

#### Inference Response

```json
{
  "type": "inference",
  "id": "req_123",
  "status": "completed",
  "text": "Hello! How can I help?",
  "usage": {
    "total_tokens": 20
  }
}
```

#### Stream Chunk

```json
{
  "type": "stream",
  "id": "req_123",
  "chunk": "Hello"
}
```

#### Error

```json
{
  "type": "error",
  "code": "INSUFFICIENT_BALANCE",
  "message": "Not enough tokens"
}
```

## Channels

### Inference Channel

Receive inference requests and responses:

```javascript
ws.send(JSON.stringify({
  type: 'subscribe',
  channel: 'inference'
}));

ws.on('message', (data) => {
  const msg = JSON.parse(data);
  if (msg.type === 'inference') {
    console.log('New inference:', msg);
  }
});
```

### Block Channel

Receive block updates:

```javascript
ws.send(JSON.stringify({
  type: 'subscribe',
  channel: 'block'
}));

ws.on('message', (data) => {
  const msg = JSON.parse(data);
  if (msg.type === 'block') {
    console.log('New block:', msg.number);
  }
});
```

### Provider Channel

Provider-specific updates:

```javascript
ws.send(JSON.stringify({
  type: 'subscribe',
  channel: 'provider'
}));
```

## Streaming Inference

For streaming responses:

```javascript
const ws = new WebSocket('wss://ws.llm-share-network.io/v1');

ws.on('open', () => {
  ws.send(JSON.stringify({
    type: 'auth',
    apiKey: 'YOUR_API_KEY'
  }));

  ws.send(JSON.stringify({
    type: 'inference',
    id: 'req_stream_1',
    model_id: 'gpt-3.5-turbo',
    prompt: 'Count to 5',
    stream: true
  }));
});

ws.on('message', (data) => {
  const msg = JSON.parse(data);
  
  if (msg.type === 'stream') {
    process.stdout.write(msg.chunk);
  } else if (msg.type === 'inference' && msg.status === 'completed') {
    console.log('\nDone!');
  }
});
```

## Rate Limits

- Maximum 100 concurrent connections
- Maximum 1000 messages per minute

## Error Handling

```javascript
ws.on('error', (error) => {
  console.error('WebSocket error:', error);
});

ws.on('close', (code, reason) => {
  console.log('Connection closed:', code, reason);
  // Implement reconnection logic
});
```

## Reconnection

Implement automatic reconnection:

```javascript
function connect() {
  const ws = new WebSocket('wss://ws.llm-share-network.io/v1');
  
  ws.on('close', () => {
    setTimeout(connect, 5000);
  });
  
  return ws;
}
```
