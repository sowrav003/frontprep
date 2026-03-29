export const learningData = [
    {
    id: 'html-basics',
    title: 'HTML Basics & Semantics',
    topic: 'HTML',
    description: 'Learn the foundational building blocks of the web and how to structure content meaningfully.',
    sections: [
      {
        title: 'Semantic HTML',
        explanation: 'Semantic HTML introduces meaning to the web page rather than just presentation. Tags like <header>, <nav>, <main>, <article>, and <footer> clearly describe their meaning to both the browser and the developer.',
        codeExample: `<article>\n  <header>\n    <h2>Blog Post Title</h2>\n  </header>\n  <p>Content goes here...</p>\n</article>`,
        commonMistakes: 'Using <div> for everything (divitis). This harms accessibility and SEO.'
      }
    ]
  },
  {
    id: 'react-hooks',
    title: 'Mastering React Hooks',
    topic: 'React',
    description: 'Deep dive into useState, useEffect, and custom hooks to manage state and side effects.',
    sections: [
      {
        title: 'useEffect Dependencies',
        explanation: 'The dependency array in useEffect determines when the effect should re-run. If empty `[]`, it runs once on mount. If it contains variables `[data]`, it runs when those variables change.',
        codeExample: `useEffect(() => {\n  fetchData(id);\n}, [id]); // Re-runs when 'id' changes`,
        commonMistakes: 'Omitting dependencies that are used inside the effect, leading to stale closures and bugs.'
      }
    ]
  },
  {
    id: 'nextjs-basics',
    title: 'Next.js App Router Fundamentals',
    topic: 'Next.js',
    description: 'Understand Server Components, Client Components, and file-based routing in Next.js 13+.',
    sections: [
      {
        title: 'Server vs Client Components',
        explanation: 'By default, components in the App Router are Server Components. They render on the server, reducing bundle size. Use `"use client"` at the top of a file to make it a Client Component when you need interactivity or browser APIs.',
        codeExample: `'use client';\n\nimport { useState } from 'react';\n\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}`,
        commonMistakes: 'Adding `"use client"` to every file, negating the performance benefits of Server Components.'
      }
    ]
  },
  {
    id: 'performance-opt',
    title: 'Frontend Performance Optimization',
    topic: 'Performance',
    description: 'Techniques to make your web applications load faster and run smoother.',
    sections: [
      {
        title: 'Code Splitting & Lazy Loading',
        explanation: 'Instead of downloading the entire app bundle upfront, code splitting allows you to load parts of the app on demand. React.lazy and Suspense make this easy for components.',
        codeExample: `import { lazy, Suspense } from 'react';\n\nconst HeavyChart = lazy(() => import('./HeavyChart'));\n\nfunction Dashboard() {\n  return (\n    <Suspense fallback={<Spinner />}>\n      <HeavyChart />\n    </Suspense>\n  );\n}`,
        commonMistakes: 'Lazy loading tiny components where the network overhead outweighs the bundle size savings.'
      }
    ]
  },
  {
    id: 'api-handling',
    title: 'Robust API Handling',
    topic: 'API',
    description: 'Best practices for fetching data, handling loading states, and managing errors.',
    sections: [
      {
        title: 'Handling Loading and Errors',
        explanation: 'Always provide feedback to the user while data is fetching, and gracefully handle potential network or server errors.',
        codeExample: `const [data, setData] = useState(null);\nconst [loading, setLoading] = useState(true);\nconst [error, setError] = useState(null);\n\nuseEffect(() => {\n  fetch('/api/data')\n    .then(res => {\n      if (!res.ok) throw new Error('Failed to fetch');\n      return res.json();\n    })\n    .then(setData)\n    .catch(e => setError(e.message))\n    .finally(() => setLoading(false));\n}, []);`,
        commonMistakes: 'Forgetting to handle the error state, leaving the user staring at a broken UI or infinite spinner if the request fails.'
      }
    ]
  }
]