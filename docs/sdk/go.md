---
sidebar_position: 3
---

# Go SDK

Official Go SDK for LLM Share Network.

## Installation

```bash
go get github.com/llm-share-network/sdk-go
```

## Quick Start

```go
package main

import (
    "context"
    llm "github.com/llm-share-network/sdk-go"
)

func main() {
    client := llm.NewClient(
        llm.WithNetwork(llm.Mainnet),
        llm.WithPrivateKey("your-private-key"),
    )
    
    resp, err := client.Inference(context.Background(), &llm.InferenceRequest{
        ModelID:  "gpt-3.5-turbo",
        Prompt:   "Hello, world!",
        MaxTokens: 100,
    })
    
    if err != nil {
        panic(err)
    }
    
    fmt.Println(resp.Text)
}
```

## API Reference

### Client

```go
type Client struct {
    // contains filtered or unexported fields
}

func NewClient(opts ...Option) *Client

// Models
func (c *Client) ListModels(ctx context.Context, filters *ModelFilters) ([]*Model, error)
func (c *Client) GetModel(ctx context.Context, modelID string) (*Model, error)

// Inference
func (c *Client) Inference(ctx context.Context, req *InferenceRequest) (*InferenceResponse, error)
func (c *Client) InferenceStream(ctx context.Context, req *InferenceRequest) (*StreamReader, error)

// User
func (c *Client) GetBalance(ctx context.Context) (*TokenBalance, error)
func (c *Client) GetUsage(ctx context.Context, period string) (*UsageStats, error)
```

### Configuration

```go
type Config struct {
    Network    Network
    RPCURL     string
    PrivateKey string
    Timeout    time.Duration
    Retries    int
}

// Options
func WithNetwork(network Network) Option
func WithRPCURL(url string) Option
func WithPrivateKey(key string) Option
func WithTimeout(timeout time.Duration) Option
```

## Examples

### List Models

```go
models, err := client.ListModels(context.Background(), &llm.ModelFilters{
    Category:  "text-generation",
    MinRating: 4.0,
})

if err != nil {
    panic(err)
}

for _, model := range models {
    fmt.Printf("%s: %f LLM/1K tokens\n", model.Name, model.Pricing.Input)
}
```

### Run Inference

```go
resp, err := client.Inference(context.Background(), &llm.InferenceRequest{
    ModelID:   "gpt-3.5-turbo",
    Prompt:    "What is machine learning?",
    MaxTokens: 500,
    Temperature: 0.7,
})

if err != nil {
    panic(err)
}

fmt.Println(resp.Text)
```

### Stream Response

```go
stream, err := client.InferenceStream(context.Background(), &llm.InferenceRequest{
    ModelID:   "gpt-3.5-turbo",
    Prompt:    "Write a story",
    MaxTokens: 1000,
})

if err != nil {
    panic(err)
}

defer stream.Close()

for {
    chunk, err := stream.Next()
    if err == io.EOF {
        break
    }
    if err != nil {
        panic(err)
    }
    fmt.Print(chunk.Text)
}
```

### Check Balance

```go
balance, err := client.GetBalance(context.Background())
if err != nil {
    panic(err)
}

fmt.Printf("Balance: %f LLM\n", balance.Available)
fmt.Printf("Staked: %f LLM\n", balance.Staked)
```

## Type Definitions

```go
type Model struct {
    ID       string  `json:"id"`
    Name     string  `json:"name"`
    Provider string  `json:"provider"`
    Category string  `json:"category"`
    Pricing  Pricing `json:"pricing"`
    Rating   float64 `json:"rating"`
}

type Pricing struct {
    Input  float64 `json:"input"`
    Output float64 `json:"output"`
}

type InferenceRequest struct {
    ModelID    string  `json:"model_id"`
    Prompt     string  `json:"prompt"`
    MaxTokens  int     `json:"max_tokens,omitempty"`
    Temperature float64 `json:"temperature,omitempty"`
    TopP       float64 `json:"top_p,omitempty"`
}

type InferenceResponse struct {
    ID   string `json:"id"`
    Text string `json:"text"`
    Usage Usage `json:"usage"`
    Cost float64 `json:"cost"`
}

type Usage struct {
    PromptTokens     int `json:"prompt_tokens"`
    CompletionTokens int `json:"completion_tokens"`
    TotalTokens     int `json:"total_tokens"`
}
```

## Error Handling

```go
resp, err := client.Inference(ctx, req)
if err != nil {
    var apiErr *llm.APIError
    if errors.As(err, &apiErr) {
        switch apiErr.Code {
        case "INSUFFICIENT_BALANCE":
            fmt.Println("Please add more tokens")
        case "MODEL_NOT_FOUND":
            fmt.Println("Model not available")
        default:
            fmt.Printf("API Error: %s\n", apiErr.Message)
        }
    } else {
        fmt.Printf("Error: %v\n", err)
    }
}
```

## Middleware

Add custom middleware:

```go
client := llm.NewClient(
    llm.WithNetwork(llm.Mainnet),
    llm.WithPrivateKey("key"),
    llm.WithMiddleware(func(next llm.MiddlewareHandler) llm.MiddlewareHandler {
        return func(ctx context.Context, req interface{}) (interface{}, error) {
            // Pre-processing
            fmt.Println("Request:", req)
            resp, err := next(ctx, req)
            // Post-processing
            fmt.Println("Response:", resp)
            return resp, err
        }
    }),
)
```

## Concurrent Usage

The client is safe for concurrent use:

```go
var wg sync.WaitGroup
for i := 0; i < 10; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        resp, _ := client.Inference(ctx, req)
        fmt.Println(resp.Text)
    }()
}
wg.Wait()
```

## Testing

Use the test network:

```go
client := llm.NewClient(
    llm.WithNetwork(llm.Testnet),
    llm.WithPrivateKey("test-key"),
)

// Get test tokens
err := client.Faucet(context.Background())
```
