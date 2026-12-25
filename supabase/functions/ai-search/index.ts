/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const ALLOWED_ORIGINS = [
  "https://jagmariappan.com",
  "https://jags.lovable.app",
  "https://id-preview--e0d0d81a-efe4-4bbe-ab48-6beb60927c6f.lovable.app",
];

function getCorsHeaders(req: Request) {
  const origin = req.headers.get("Origin") || "";
  const allowedOrigin = ALLOWED_ORIGINS.find((o) => origin.startsWith(o)) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  };
}

// Simple in-memory rate limiter: max 10 requests per minute per IP
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

interface SearchDocument {
  id: string;
  title: string;
  content: string;
  url: string;
  keywords: string[];
}

const searchIndex: SearchDocument[] = [
  {
    "id": "the-number-that-looks-fine",
    "title": "The number that looks fine",
    "content": "Research computing, healthcare AI The number that looks fine Three simple health data queries, 100,000 synthetic patients, and three wrong answers that raised no error. Jag Mariappan · December 2026 · All patient data here is simulated I wanted to know how wrong a count can be when the query behind it runs perfectly. So I took three questions researchers ask of health records and answered each one twice: the quick way, and the right way. The quick count of new gout cases came out at 12.7 times the true number . The quick glucose check missed about one in five people it should have flagged. The quick cervical screening rate read 59% when the truth was 75% . None of the queries failed. That matters more now that AI agents are writing them. In a September 2026 preprint, 156 questions each hid one mistake of this kind. A fixed AI pipeline avoided the mistake on half of them. An agent that could check its results and try again managed 75%, and 83% when told to critique its own work. 1 Question Quick answer True answer What went wrong New gout cases this year 2,540 200 Old cases counted as new Glucose of 126 mg/dL or more 7.2% 8.9% Two units in one column Cervical screening rate 59.2% 75.0% Ineligible women in the denominator Averages over 500 simulated populations of 100,000 people. How many new gout cases did we see this year? The quick query counts everyone with a gout code this year. But gout is long-lasting. About 3.9% of US adults report having it, 2 while only 0.1% to 0.3% develop it in a given year. 3 Most of the people with a code this year aren't new. They're back. The fix is a look-back: search earlier years and remove anyone who already had the diagnosis. How far back you search changes the answer a great deal. Fig. 1. One year of history isn't enough Known patients with a gout code in a given year Adults who develop gout each year Cases counted as new per 100,000 adults, by years of history searched. Bars are expected values from the exact formula, which matched 500 simulated populations. At the starting settings, the simulated ratio with no look-back ranged from 11.1 to 14.6 in 95% of runs. Prevalence is fixed at 3.9%. With one year of history the count was still 4.5 times the truth. With five years it was 1.3 times. The size depends on my assumptions, so move the sliders. In every combination I tried, the count with no look-back was at least 4.9 times the truth. Real data shows the same pattern. In Korean insurance records, a one-year look-back misclassified 32.8% of apparently new uterine fibroid cases, falling to 6.3% with eleven years. 4 A Canadian study found that four years or more kept the error under 20% for most of the chronic diseases it studied. 5 How many people have high glucose? Some labs report glucose in mg/dL and others in mmol/L. The same result is 126 in one and 7.0 in the other. Put both in one column, apply one cutoff, and every mmol/L result looks healthy. Fig. 2. The missing patients don't announce themselves Results recorded in mmol/L Share of people at or above 126 mg/dL. Synthetic glucose values; the 20% starting mix is my assumption, not a measured rate. A single high reading is not a diabetes diagnosis. The reverse mistake is louder. Apply 7.0 to the raw column and 82% of people are flagged. Someone would notice that. Nobody notices 7.2% in place of 8.9%. The clue was in the data all along. One result in five was below 30, a level that would be a medical emergency in mg/dL. One look at the distribution would have caught it. What share of women are up to date on cervical screening? The quick query divides women screened by all women. But a woman whose cervix has been removed doesn't need the test. About 21% of US women surveyed in 2016 had had a hysterectomy. 6 Leave them in the denominator and a good program looks like a failing one. Fig. 3. Same care, lower score Women with a prior hysterectomy True screening among eligible women is fixed at 75%, my assumption. The model treats every hysterectomy as removing the cervix, which overstates the gap, because some leave it in place. This one can do harm in the other direction. A clinic with older patients would score worse than a clinic with younger ones while giving exactly the same care. Why didn't anything catch it? Because nothing was broken. The code ran, the types matched, and every number was plausible. These are errors of meaning, and a database doesn't know what \"new\" means. That is why I'm skeptical when an AI agent hands back a clean number. A loop helps, but it only checks what it thinks to question. The same goes for people. So before anyone uses a count, I'd ask for three lines beside it: How far back did you look , and what happens to the number if you double it? What did the raw values look like before the cutoff was applied? Who is in the denominator who could never have been in the numerator? The ones who get value from these agents will be the ones who can answer all three. How I tested this Each run created 100,000 synthetic people per question, and I repeated it 500 times. No real patient records were used. Published figures set the gout prevalence, the gout incidence range and the hysterectomy rate. The rest are my assumptions: 60% of known gout patients get a code in a given year, with variation between patients; 20% of glucose results are in mmol/L; and 75% of eligible women are screened. What this doesn't show. It shows how the errors behave, not how often they happen in real studies. It assumes every new case is coded in its first year and that everyone has a full history. Real records are messier, and patients who are new to a health system have no history to search. I didn't test any AI model here; the agent results come from the cited paper. The simulation was written and run with help from an AI assistant. View the core of the simulation (Python) rng = np.random.default_rng(20261224) N = 100_000 # Gout: who already had it, who is new, who shows up this year prior = rng.random(N) < 0.039 new = ~prior & (rng.random(N) < 0.002 / (1 - 0.039)) p = rng.beta(1.8, 1.2, prior.sum()) # averages 60% now = rng.random(p.size) < p past = rng.random((p.size, 10)) < p[:, None] # ten earlier years for years in (0, 1, 2, 3, 5, 10): seen = past[:, :years].any(axis=1) counted = new.sum() + (now & ~seen).sum() # Glucose: one column, two units dm = rng.random(N) < 0.12 v = np.where(dm, rng.lognormal(np.log(150), .28, N), rng.normal(98, 9.5, N)) v = np.clip(v, 50, 600) mm = rng.random(N) < 0.20 raw = np.where(mm, np.round(v / 18.016, 1), np.round(v)) quick, true = (raw >= 126).mean(), (v >= 126).mean() # Screening: who belongs in the denominator hyst = rng.random(N) < 0.211 screened = ~hyst & (rng.random(N) < 0.75) quick, true = screened.mean(), screened.sum() / (~hyst).sum() References Ziletti A, D'Ambrosi L, Tuchardt M, Kondziella T. Ascent: An Agentic System over the Model Context Protocol for Real-World Clinical Data Analysis. arXiv 2609.24620 (2026, preprint). arxiv.org/abs/2609.24620 Chen-Xu M, et al. Contemporary Prevalence of Gout and Hyperuricemia in the United States and Decadal Trends. Arthritis Rheumatol 71, 991–999 (2019). doi.org/10.1002/art.40807 Singh JA, Gaffo A. Gout epidemiology and comorbidities. Semin Arthritis Rheum 50, S11–S16 (2020). doi.org/10.1016/j.semarthrit.2020.04.008 Kim M, et al. The effect of the look-back period for estimating incidence using administrative data. BMC Health Serv Res 20, 166 (2020). doi.org/10.1186/s12913-020-5016-y Nanditha NGA, et al. The impact of lookback windows on the prevalence and incidence of chronic diseases among people living with HIV. BMC Med Res Methodol 22, 1 (2022). doi.org/10.1186/s12874-021-01448-x Harvey SV, et al. Trends and predictors of hysterectomy prevalence among women in the United States. Am J Obstet Gynecol 227, 611.e1–611.e12 (2022). doi.org/10.1016/j.ajog.2022.06.028 References 2 to 6 were found through PubMed. Cite this Mariappan, J. The number that looks fine. jagmariappan.com (December 2026). Copy citation Views here are my own.",
    "url": "https://jagmariappan.com/writing/the-number-that-looks-fine",
    "keywords": [
        "the number that looks fine",
        "research",
        "research computing",
        "healthcare ai",
        "clinical data",
        "synthetic patients",
        "gout",
        "incidence",
        "look-back",
        "glucose",
        "mg/dl",
        "mmol/l",
        "cervical screening",
        "hysterectomy",
        "denominator",
        "simulation",
        "silent errors"
    ]
},
  {
    id: "home",
    title: "Jag Mariappan - Research Computing, HPC & Biomedical Discovery",
    content: "Jag Mariappan is Executive Director at Beth Israel Lahey Health, a role he began in September 2026. He leads work across research computing, HPC, AI infrastructure, biomedical discovery, and enterprise governance. Stanford Medicine is a prior role through August 2026.",
    url: "https://jagmariappan.com/",
    keywords: ["jag mariappan", "beth israel lahey health", "stanford medicine", "research computing", "hpc", "high-performance computing", "biomedical discovery", "ai infrastructure", "healthcare", "leadership", "executive"],
  },
  {
    id: "work",
    title: "Work & Ventures",
    content: "Experience and ventures: Beth Israel Lahey Health (Executive Director, September 2026–present), Stanford Medicine (prior role through August 2026), Bairo Healthcare (Founder & CEO, Sold), VerityAxis (Co-Founder, Sold), PrismOS (COO, Live), PodoraHQ (CPO, Live), AxiomAppeals (Executive Advisor, Live), AXIVA (Founder, Live), and Medhara (Founder, Live).",
    url: "https://jagmariappan.com/work",
    keywords: ["ventures", "exits", "bairo", "verityaxis", "prismos", "podora", "axiomappeals", "axiva", "medhara", "startups", "healthcare technology"],
  },
  {
    id: "stanford",
    title: "Stanford Medicine Prior Role",
    content: "At Stanford Medicine through August 2026, Jag led enterprise-scale portfolios spanning digital health, AI-enabled patient experience, research informatics, and data and security governance.",
    url: "https://jagmariappan.com/work",
    keywords: ["stanford", "stanford medicine", "enterprise operations", "digital health", "healthcare"],
  },
  {
    id: "ai-products",
    title: "AI Products Built",
    content: "AI products built by Jag Mariappan: AXIVA (Executive Narrative Engineering Platform), Medhara (Evidence-Driven Healthcare Search), FocusDay (AI productivity), PrismOS (Clinical decision support), Podora (AI-powered decisions), AxiomAppeals (Healthcare revenue cycle).",
    url: "https://jagmariappan.com/work",
    keywords: ["ai products", "axiva", "medhara", "focusday", "prismos", "podora", "axiomappeals", "artificial intelligence"],
  },
  {
    id: "axiva",
    title: "AXIVA - Executive Narrative Engineering",
    content: "AXIVA transforms unstructured inputs—documents, transcripts, strategy notes—into executive-grade narratives, investor decks, and board-ready communication. Applies structured intelligence, visual block composition, and adaptive reasoning. Available at AXIVA.ai.",
    url: "https://axiva.ai/",
    keywords: ["axiva", "narrative", "executive", "investor deck", "board", "communication", "ai"],
  },
  {
    id: "medhara",
    title: "Medhara - Healthcare Search Intelligence",
    content: "Medhara is a precision search engine for healthcare professionals requiring fast, accurate, cited answers across CPT guidance, LCD/NCD policies, prior authorization, HIPAA rules, and clinical evidence. Every answer is sourced, structured, and defensible. Available at medhara.axiomappeals.com.",
    url: "https://medhara.axiomappeals.com/",
    keywords: ["medhara", "healthcare search", "cpt", "hipaa", "clinical", "medical", "compliance"],
  },
  {
    id: "principles",
    title: "Operating Principles",
    content: "Leadership and operating principles: Clarity reduces friction. Cadence creates alignment. Decision quality defines outcomes. Operational clarity, execution cadence, AI governance structures, cross-functional decision systems, and enterprise portfolio discipline.",
    url: "https://jagmariappan.com/principles",
    keywords: ["principles", "leadership", "clarity", "cadence", "decisions", "governance", "philosophy"],
  },
  {
    id: "expertise",
    title: "Areas of Expertise",
    content: "Expertise areas: Healthcare Operations, AI Systems, Enterprise Governance, Digital Transformation, Portfolio Management, Cross Functional Execution, Vendor Management, Operational Strategy, AI Governance.",
    url: "https://jagmariappan.com/faq",
    keywords: ["expertise", "skills", "healthcare", "ai", "governance", "transformation", "operations"],
  },
  {
    id: "contact",
    title: "Contact & Connect",
    content: "Connect with Jag Mariappan on LinkedIn (linkedin.com/in/jagawins/) or X/Twitter (@AXORAHQ). Website: jagmariappan.com.",
    url: "https://jagmariappan.com/about",
    keywords: ["contact", "linkedin", "twitter", "connect", "social"],
  },
  {
    id: "faq",
    title: "FAQ - Frequently Asked Questions",
    content: "FAQ: What does Jag specialize in? Healthcare operations, AI systems leadership, enterprise governance. What roles? Enterprise Operations, Digital Health, AI Systems Delivery, Chief of Staff, VP-level leadership. Industries? Healthcare, public sector, enterprise technology, AI platforms.",
    url: "https://jagmariappan.com/faq",
    keywords: ["faq", "questions", "roles", "industries", "specialization"],
  },
];

function retrieveRelevantDocuments(query: string, topK: number = 5): SearchDocument[] {
  const queryLower = query.toLowerCase();
  const queryTerms = queryLower.split(/\s+/).filter((term) => term.length > 2);

  const scoredDocs = searchIndex.map((doc) => {
    let score = 0;

    for (const keyword of doc.keywords) {
      if (queryLower.includes(keyword)) {
        score += 10;
      }
      for (const term of queryTerms) {
        if (keyword.includes(term)) {
          score += 5;
        }
      }
    }

    const titleLower = doc.title.toLowerCase();
    for (const term of queryTerms) {
      if (titleLower.includes(term)) {
        score += 8;
      }
    }

    const contentLower = doc.content.toLowerCase();
    for (const term of queryTerms) {
      if (contentLower.includes(term)) {
        score += 3;
      }
    }

    return { doc, score };
  });

  return scoredDocs
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((item) => item.doc);
}

Deno.serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Rate limiting
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please try again later." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { query } = await req.json();

    if (!query || typeof query !== "string" || query.trim().length === 0 || query.length > 500) {
      return new Response(
        JSON.stringify({ error: "Invalid query" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
    if (!OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ error: "OpenAI API key not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Retrieve relevant documents
    const relevantDocs = retrieveRelevantDocuments(query, 5);

    if (relevantDocs.length === 0) {
      return new Response(
        JSON.stringify({
          answer: "I don't have information about that in my knowledge base. Please ask about Jag Mariappan's work, expertise, ventures, or leadership philosophy.",
          sources: [],
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Format context for AI
    const context = relevantDocs
      .map((doc, index) => `[Source ${index + 1}: ${doc.title}]\n${doc.content}`)
      .join("\n\n");

    const systemPrompt = `You are an AI assistant for Jag Mariappan's portfolio website. Answer questions ONLY using the provided sources. Be concise and professional. If the information is not in the sources, say so. Always cite which sources you used.`;

    const userPrompt = `Context from knowledge base:\n${context}\n\nQuestion: ${query}\n\nProvide a concise answer based only on the sources above.`;

    // Call OpenAI
    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    if (!openaiResponse.ok) {
      const errorText = await openaiResponse.text();
      console.error("OpenAI error:", openaiResponse.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to get AI response" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const openaiData = await openaiResponse.json();
    const answer = openaiData.choices?.[0]?.message?.content || "Unable to generate answer.";

    // Extract unique source URLs
    const sources = [...new Set(relevantDocs.map((doc) => doc.url))];

    return new Response(
      JSON.stringify({ answer, sources }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("AI Search error:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
