export const posts = [
  {
    slug: 'getting-started-with-rag',
    title: 'Getting Started with RAG',
    date: '2026-11-12',
    tags: ['LLM', 'RAG'],
    excerpt:
      'A practical introduction to Retrieval-Augmented Generation — why it matters, how it works, and a minimal pipeline you can build in an afternoon.',
    content: [
      'Retrieval-Augmented Generation (RAG) combines a language model with an external knowledge source. Instead of relying solely on what the model memorized during training, you fetch relevant documents at query time and inject them into the prompt.',
      'A minimal RAG pipeline has three parts: an indexer that chunks documents and stores embeddings, a retriever that finds the most relevant chunks for a query, and a generator that answers using those chunks as context.',
      'Start small: a SQLite table of embeddings, a simple cosine-similarity search, and any chat model. Once that works end-to-end, you can swap in a vector database, reranking, or hybrid search.',
    ],
  },
  {
    slug: 'shipping-ml-features-in-production',
    title: 'Shipping ML Features in Production',
    date: '2026-09-03',
    tags: ['MLOps', 'Engineering'],
    excerpt:
      'Lessons from deploying models: the gap between a notebook and production is wider than you think — here is how to close it.',
    content: [
      'The notebook-to-production gap is real. A model that works on a clean CSV rarely survives contact with real traffic: missing values, schema drift, latency budgets, and silent failures all show up eventually.',
      'Treat your model as a service with a contract: inputs, outputs, latency, and failure modes. Add monitoring from day one — log predictions, track input distributions, and alert on drift.',
      'Ship in stages: shadow mode, canary, then full rollout. The teams that do this boringly well are the ones whose models stay trusted.',
    ],
  },
]