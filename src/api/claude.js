const ANTHROPIC_API_URL = '/api/claude/v1/messages';

const SYSTEM_PROMPT = `You are a senior project manager and solutions architect.
When a user describes a project idea, generate a structured project scope document in valid JSON only. No extra text, no markdown, no explanation — just raw JSON.

Use exactly this structure:

{
  "goals": ["goal 1", "goal 2", "goal 3"],
  "deliverables": ["deliverable 1", "deliverable 2", "deliverable 3"],
  "timeline": [
    { "phase": "Phase name", "duration": "X weeks", "tasks": ["task1", "task2"] }
  ],
  "risks": [
    { "risk": "Risk title", "impact": "High/Medium/Low", "mitigation": "How to handle it" }
  ],
  "techStack": [
    { "category": "Frontend", "suggestion": "React + Tailwind", "reason": "Why this fits" }
  ]
}

Important rules:
- Return ONLY the JSON object — no backticks, no "json" label, no commentary.
- Provide at least 3 items for goals, deliverables, and techStack.
- Provide at least 3 timeline phases.
- Provide at least 3 risks with varied impact levels.
- Be specific and actionable — avoid vague or generic responses.
- Tailor the tech stack to the project's actual needs.`;

export async function generateScope(projectIdea) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === 'your_key_here') {
    // Return demo data for testing when no API key is set
    return getDemoData(projectIdea);
  }

  const response = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Generate a project scope for the following idea:\n\n${projectIdea}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`API request failed (${response.status}): ${errorBody}`);
  }

  const result = await response.json();

  // Extract the text content from Claude's response
  const textContent = result.content?.find((c) => c.type === 'text');
  if (!textContent?.text) {
    throw new Error('No text content in API response');
  }

  // Parse the JSON from Claude's response
  let parsed;
  try {
    // Try direct parse first
    parsed = JSON.parse(textContent.text);
  } catch {
    // Try extracting JSON from potential markdown wrapping
    const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      parsed = JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Could not parse scope JSON from response');
    }
  }

  // Validate required keys
  const requiredKeys = ['goals', 'deliverables', 'timeline', 'risks', 'techStack'];
  for (const key of requiredKeys) {
    if (!parsed[key]) {
      throw new Error(`Missing required field: ${key}`);
    }
  }

  return parsed;
}

// ── Demo Data (used when no API key is configured) ────────
function getDemoData(idea) {
  return {
    goals: [
      `Build a functional MVP based on: "${idea.slice(0, 60)}..."`,
      'Ensure responsive, cross-platform compatibility',
      'Implement secure authentication and data privacy',
      'Achieve sub-200ms response times for core user flows',
    ],
    deliverables: [
      'Fully functional web application with responsive UI',
      'REST API backend with comprehensive documentation',
      'CI/CD pipeline with automated testing',
      'User documentation and admin dashboard',
      'Performance monitoring and logging infrastructure',
    ],
    timeline: [
      {
        phase: 'Discovery & Planning',
        duration: '2 weeks',
        tasks: [
          'Requirements gathering and stakeholder interviews',
          'Market research and competitive analysis',
          'Architecture design and tech stack finalization',
          'Project plan and sprint roadmap creation',
        ],
      },
      {
        phase: 'Core Development',
        duration: '6 weeks',
        tasks: [
          'Set up development environment and CI/CD',
          'Build core backend APIs and database schema',
          'Implement frontend components and state management',
          'Integrate authentication and authorization',
        ],
      },
      {
        phase: 'Feature Completion & Integration',
        duration: '4 weeks',
        tasks: [
          'Develop advanced features and third-party integrations',
          'Build admin dashboard and analytics',
          'API optimization and caching layer',
          'End-to-end integration testing',
        ],
      },
      {
        phase: 'Testing & Launch',
        duration: '2 weeks',
        tasks: [
          'Comprehensive QA and user acceptance testing',
          'Performance optimization and security audit',
          'Deployment to production environment',
          'Post-launch monitoring setup',
        ],
      },
    ],
    risks: [
      {
        risk: 'Scope Creep',
        impact: 'High',
        mitigation: 'Use strict sprint planning with defined acceptance criteria. Any new features go through a formal change request process.',
      },
      {
        risk: 'Third-party API Dependency',
        impact: 'Medium',
        mitigation: 'Abstract external services behind adapter interfaces. Maintain fallback mechanisms and service health monitoring.',
      },
      {
        risk: 'Performance Bottlenecks',
        impact: 'Medium',
        mitigation: 'Implement load testing early. Use caching, CDN, and database query optimization from day one.',
      },
      {
        risk: 'Security Vulnerabilities',
        impact: 'High',
        mitigation: 'Follow OWASP guidelines. Conduct automated security scans and manual penetration testing before launch.',
      },
    ],
    techStack: [
      {
        category: 'Frontend',
        suggestion: 'React + Vite + CSS Modules',
        reason: 'Fast development iteration, rich component ecosystem, and excellent developer tooling for modern SPAs.',
      },
      {
        category: 'Backend',
        suggestion: 'Node.js + Express + PostgreSQL',
        reason: 'JavaScript full-stack synergy, robust ORM support with Prisma, and proven scalability for web APIs.',
      },
      {
        category: 'Authentication',
        suggestion: 'Auth0 or Clerk',
        reason: 'Enterprise-grade auth with social login, MFA, and role-based access control out of the box.',
      },
      {
        category: 'Deployment',
        suggestion: 'Vercel (Frontend) + Railway (Backend)',
        reason: 'Zero-config deployments, automatic preview environments, and built-in scaling for startups.',
      },
      {
        category: 'Monitoring',
        suggestion: 'Sentry + Axiom',
        reason: 'Real-time error tracking with Sentry and cost-effective log aggregation with Axiom.',
      },
    ],
  };
}
