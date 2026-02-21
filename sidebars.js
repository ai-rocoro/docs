const sidebars = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/installation',
        'getting-started/quickstart',
        'getting-started/configuration',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      items: [
        'guides/provider-guide',
        'guides/consumer-guide',
        'guides/sdk-guide',
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      items: [
        'api/rest-api',
        'api/websocket-api',
        'api/smart-contracts',
      ],
    },
    {
      type: 'category',
      label: 'Protocol',
      items: [
        'protocol/overview',
        'protocol/tokenomics',
        'protocol/governance',
      ],
    },
    {
      type: 'category',
      label: 'SDK',
      items: [
        'sdk/typescript',
        'sdk/python',
        'sdk/go',
      ],
    },
    'faq',
    'glossary',
    'changelog',
  ],
};

export default sidebars;
