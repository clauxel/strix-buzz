import { mkdir, stat, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'

const root = new URL('../public/', import.meta.url)
const assetRoot = new URL('../public/assets/', import.meta.url)
const origin = 'https://strix.buzz'
const supportEmail = 'support@aigeamy.com'
const generatedAt = '2026-07-01T01:00:00+08:00'
const indexNowKey = '590a3ab02487cffe4cfd55b0df769f65'
const bingVerification = '94D388E2CA0B71EC5A04D17A6A46E444'

const repoFacts = {
  upstreamRepo: 'https://github.com/usestrix/strix',
  officialSite: 'https://strix.ai',
  officialDocs: 'https://docs.strix.ai',
  officialApp: 'https://app.strix.ai',
  latestClonedCommit: 'f342808d2b4af551a17e47af744d2f19dee3c443',
  latestClonedCommitDate: '2026-06-30T04:31:29-07:00',
  latestClonedCommitSubject: 'test: add unit tests for config loader (strix/config/loader.py) (#596)',
  latestRelease: 'v1.0.4',
  latestReleaseDate: '2026-06-09T16:46:48Z',
  githubStars: 27828,
  githubForks: 3107,
  githubWatchers: 27828,
  githubOpenIssues: 114,
  githubSubscribers: 132,
  defaultBranch: 'main',
  packageName: 'strix-agent',
  packageVersion: '1.0.4',
  language: 'Python',
  python: '>=3.12',
  license: 'Apache-2.0',
  pushedAt: '2026-06-30T11:31:29Z',
  topics: [
    'ai-pentesting',
    'ai-security',
    'bug-bounty',
    'cybersecurity',
    'ethical-hacking',
    'offensive-security',
    'penetration-testing',
    'red-teaming',
    'security-automation',
  ],
  notes: [
    'README describes Strix as open-source autonomous AI penetration testing agents that run code dynamically, find vulnerabilities, and validate them with proof-of-concepts.',
    'README examples cover local codebase scans, GitHub repository scans, live web application scans, authenticated testing, multi-target testing, quick scan mode, and pull request diff scope.',
    'Docs list quick, standard, and deep scan modes plus GitHub Actions CI/CD usage.',
    'This website is independent and unofficial. It does not operate the official Strix platform and does not run security tests against targets.',
  ],
}

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyUsd: 9,
    annualMonthlyUsd: 4.5,
    annualDueUsd: 54,
    summary: 'One Strix-ready scan scope, quick-mode CI gate, and sample finding triage plan.',
    features: [
      'One target inventory and exclusions map',
      'Quick scan mode recommendation',
      'CI gate checklist for pull requests',
      'Sample finding triage fields',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyUsd: 29,
    annualMonthlyUsd: 14.5,
    annualDueUsd: 174,
    summary: 'Full pentest readiness pack with CI workflow, instruction file, report outline, and autofix review checklist.',
    features: [
      'Up to five repos or web targets',
      'GitHub Actions workflow draft',
      'Authenticated test instruction file',
      'Autofix PR review checklist',
      '3-day and 6-day remediation review',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyUsd: 59,
    annualMonthlyUsd: 29.5,
    annualDueUsd: 354,
    summary: 'Multi-repo AI pentest operating plan with guardrails, compliance evidence, and security-team rollout support.',
    features: [
      'Multi-team scan governance map',
      'Rules-of-engagement template',
      'OWASP and CVSS evidence mapping',
      'Release-risk review board checklist',
      'Priority support via email',
    ],
  },
]

const keywordRows = [
  ['ai penetration testing', 'primary', 'function', 'Homepage', 'repo README category and SERP candidate', 'strong', '- blocked_official_google_trends_not_collected'],
  ['ai pentesting tool', 'primary', 'function', 'AI pentesting tools', 'repo README tagline and GitHub topics', 'strong', '- blocked_official_google_trends_not_collected'],
  ['open source pentesting tool', 'primary', 'alternative', 'Strix alternative', 'license and OSS category', 'strong', '- blocked_official_google_trends_not_collected'],
  ['automated penetration testing', 'primary', 'function', 'Scanner planner', 'README use cases', 'strong', '- blocked_official_google_trends_not_collected'],
  ['ci security scan', 'primary', 'integration', 'CI/CD security scan', 'README CI/CD section', 'strong', '- blocked_official_google_trends_not_collected'],
  ['github actions security scan', 'primary', 'integration', 'GitHub Actions', 'docs integrations and README workflow', 'strong', '- blocked_official_google_trends_not_collected'],
  ['strix ai pentest planner', 'long-tail', 'template', 'Scanner planner', 'built product utility', 'strong', '- blocked_official_google_trends_not_collected'],
  ['strix github actions workflow', 'long-tail', 'integration', 'GitHub Actions', 'upstream CI/CD example', 'strong', '- blocked_official_google_trends_not_collected'],
  ['strix autofix workflow', 'long-tail', 'function', 'Autofix workflow', 'README autofix capability', 'strong', '- blocked_official_google_trends_not_collected'],
  ['pentest report template', 'long-tail', 'template', 'Pentest report', 'README reporting capability', 'strong', '- blocked_official_google_trends_not_collected'],
  ['bug bounty automation', 'long-tail', 'use case', 'Bug bounty automation', 'README use case', 'strong', '- blocked_official_google_trends_not_collected'],
  ['how to run strix', 'long-tail', 'tutorial', 'Docs', 'quickstart docs', 'strong', '- blocked_official_google_trends_not_collected'],
  ['ai vulnerability scanner pricing', 'long-tail', 'pricing', 'Pricing', 'commercial decision intent', 'strong', '- blocked_official_google_trends_not_collected'],
  ['strix vs traditional scanner', 'long-tail', 'comparison', 'Strix alternative', 'README PoC validation claim', 'strong', '- blocked_official_google_trends_not_collected'],
]

const trustDataLedger = [
  {
    id: 'github_activity',
    label: 'GitHub activity',
    source: repoFacts.upstreamRepo,
    collectedAt: generatedAt,
    values: {
      stars: repoFacts.githubStars,
      forks: repoFacts.githubForks,
      watchers: repoFacts.githubWatchers,
      openIssues: repoFacts.githubOpenIssues,
      pushedAt: repoFacts.pushedAt,
    },
    displayDecision: 'shown as sourced open-source activity signal',
    confidence: 'high',
  },
  {
    id: 'release_window',
    label: 'Latest release',
    source: 'GitHub releases API',
    collectedAt: generatedAt,
    values: { tag: repoFacts.latestRelease, publishedAt: repoFacts.latestReleaseDate },
    displayDecision: 'shown in trust cards and source notes',
    confidence: 'high',
  },
  {
    id: 'license_and_package',
    label: 'License and package metadata',
    source: 'pyproject.toml and LICENSE',
    collectedAt: generatedAt,
    values: { license: repoFacts.license, packageName: repoFacts.packageName, packageVersion: repoFacts.packageVersion, python: repoFacts.python },
    displayDecision: 'shown as source boundary and implementation fact',
    confidence: 'high',
  },
  {
    id: 'capability_map',
    label: 'Capability map',
    source: 'README and docs',
    collectedAt: generatedAt,
    values: ['multi-agent orchestration', 'PoC validation', 'CLI', 'CI/CD', 'autofix', 'reports'],
    displayDecision: 'shown as product-led planning inputs, not as official endorsement',
    confidence: 'high',
  },
  {
    id: 'planner_preview',
    label: 'Planner preview sample',
    generationMethod: 'deterministic local preview algorithm using form inputs',
    collectedAt: generatedAt,
    values: { label: 'Sample', userTraction: 'not claimed' },
    displayDecision: 'shown as sample output only',
    confidence: 'medium',
  },
]

const pageMatrix = [
  ['/', 'Homepage', 'ai penetration testing', 'Explain the independent Strix planning product and send use paths to pricing.'],
  ['/scanner-planner/', 'Tool / Demo', 'automated penetration testing', 'Preview target scope, scan mode, and paid export gate.'],
  ['/ci-cd-security-scan/', 'Integration', 'ci security scan', 'Plan PR quick scans and failure policy before release.'],
  ['/github-actions/', 'Integration', 'github actions security scan', 'Show a product-led GitHub Actions workflow planning page.'],
  ['/pentest-report/', 'Template / Sample', 'pentest report template', 'Show sample evidence fields and report structure.'],
  ['/autofix-workflow/', 'Feature', 'strix autofix workflow', 'Plan autofix review and merge guardrails.'],
  ['/bug-bounty-automation/', 'Use Case', 'bug bounty automation', 'Scope safe bounty automation and PoC evidence handling.'],
  ['/ai-pentesting-tools/', 'Guide', 'ai pentesting tool', 'Explain Strix-style AI pentesting components and limits.'],
  ['/strix-alternative/', 'Alternative', 'open source pentesting tool', 'Compare planning fit against static scanners and manual pentests.'],
  ['/docs/', 'Docs', 'how to run strix', 'Explain install, config, target types, and safety boundaries.'],
  ['/pricing/', 'Pricing', 'ai vulnerability scanner pricing', 'Select plan before full export or workflow generation.'],
  ['/source-notes/', 'Docs / Source Notes', 'strix open source', 'Cite official sources and boundary notes.'],
  ['/faq/', 'FAQ', 'strix questions', 'Answer use, pricing, source, payment, and privacy questions.'],
]

const sourceLinks = [
  ['Upstream repository', repoFacts.upstreamRepo],
  ['Official Strix site', repoFacts.officialSite],
  ['Official Strix docs', repoFacts.officialDocs],
  ['Quick start docs', 'https://github.com/usestrix/strix/blob/main/docs/quickstart.mdx'],
  ['GitHub Actions docs', 'https://github.com/usestrix/strix/blob/main/docs/integrations/github-actions.mdx'],
  ['CLI usage docs', 'https://github.com/usestrix/strix/blob/main/docs/usage/cli.mdx'],
  ['Scan modes docs', 'https://github.com/usestrix/strix/blob/main/docs/usage/scan-modes.mdx'],
  ['Apache-2.0 license', 'https://github.com/usestrix/strix/blob/main/LICENSE'],
]

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value)
}

function pageUrl(path) {
  return origin + path
}

function nav(active) {
  const items = [
    ['/', 'Home'],
    ['/scanner-planner/', 'Planner'],
    ['/ci-cd-security-scan/', 'CI/CD'],
    ['/pentest-report/', 'Report'],
    ['/docs/', 'Docs'],
    ['/pricing/', 'Pricing'],
  ]
  return `<nav aria-label="Primary">${items.map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`
}

function layout(page) {
  const canonical = pageUrl(page.path)
  const bodyClass = page.path === '/' ? 'home' : 'subpage'
  const schema = page.schema || productSchema()
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${origin}/assets/strix-cli-screenshot.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <meta name="robots" content="${page.noindex ? 'noindex,follow' : 'index,follow'}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body class="${bodyClass}">
  <header class="site-header">
    <a class="brand" href="/" aria-label="Strix Buzz home">
      <span class="brand-mark" aria-hidden="true">SB</span>
      <span>Strix Buzz</span>
    </a>
    ${nav(page.path)}
  </header>
  <main>${page.body}</main>
  <footer class="site-footer">
    <div>
      <strong>Strix Buzz</strong>
      <p>Independent, unofficial planning companion for teams evaluating Strix. It does not run scans and is not affiliated with Strix.</p>
    </div>
    <div class="footer-links">
      <a href="/pricing/">Pricing</a>
      <a href="/source-notes/">Source notes</a>
      <a href="/privacy/">Privacy</a>
      <a href="/terms/">Terms</a>
      <a href="/changelog/">Changelog</a>
    </div>
  </footer>
  <div class="modal" id="checkout-modal" hidden>
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
      <button class="modal-close" type="button" data-modal-close aria-label="Close checkout status">x</button>
      <h2 id="checkout-title">Checkout status</h2>
      <p data-modal-status>Preparing checkout.</p>
    </div>
  </div>
  <script src="/app.js" type="module"></script>
</body>
</html>`
}

function productSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Strix Buzz',
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Web',
    url: origin + '/',
    description: 'Independent hosted planner for Strix-ready AI penetration testing workflows.',
    offers: plans.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      priceCurrency: 'USD',
      price: plan.annualDueUsd,
      url: `${origin}/checkout/?plan=${plan.id}&billing=annual`,
      availability: 'https://schema.org/PreOrder',
    })),
  }
}

function hero() {
  return `<section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Independent Strix planning companion</p>
      <h1>Plan an AI pentest that proves real risk before code ships.</h1>
      <p class="lead">Strix Buzz turns the open-source Strix project into a pricing-first planning workflow for target scope, CI security scans, PoC evidence, autofix review, and pentest reporting.</p>
      <div class="actions">
        <a class="button primary" href="/pricing/" data-track="hero_pricing">View packages</a>
        <a class="button secondary" href="/scanner-planner/" data-track="hero_planner">Preview scan planner</a>
      </div>
      <div class="trust-strip" aria-label="Source facts">
        <span>${formatNumber(repoFacts.githubStars)} GitHub stars</span>
        <span>${formatNumber(repoFacts.githubForks)} forks</span>
        <span>${repoFacts.latestRelease} release</span>
        <span>${repoFacts.license}</span>
      </div>
    </div>
    <div class="hero-media">
      <img src="/assets/strix-cli-screenshot.jpg" alt="Strix terminal interface showing an AI pentesting session">
    </div>
  </section>`
}

function plannerForm() {
  return `<form class="planner-card" data-planner-form>
    <div>
      <label for="repoCount">Repos or targets</label>
      <input id="repoCount" name="repoCount" type="number" min="1" max="50" value="3">
    </div>
    <div>
      <label for="endpoints">Important endpoints</label>
      <input id="endpoints" name="endpoints" type="number" min="1" max="300" value="24">
    </div>
    <div>
      <label for="ciRuns">Expected CI runs per day</label>
      <input id="ciRuns" name="ciRuns" type="number" min="0" max="200" value="8">
    </div>
    <fieldset>
      <legend>Workflow needs</legend>
      <label><input type="checkbox" name="authenticated" value="yes" checked> Authenticated grey-box testing</label>
      <label><input type="checkbox" name="autofix" value="yes"> Autofix review checklist</label>
      <label><input type="checkbox" name="compliance" value="yes"> Compliance evidence map</label>
    </fieldset>
    <button class="button primary" type="submit">Preview gated plan</button>
    <p class="form-note" data-planner-status>Preview runs locally. Full export starts after package selection.</p>
    <pre data-planner-output aria-live="polite">Submit the form to preview a Strix-ready scan posture.</pre>
  </form>`
}

function homeBody() {
  return `${hero()}
  <section class="band split">
    <div>
      <p class="eyebrow">First useful output</p>
      <h2>Scope the scan before anyone pastes a command into CI.</h2>
      <p>Use the preview to decide target inventory, auth boundaries, scan mode, failure policy, and evidence fields. The full export is gated behind a package so functional workflow generation follows the product funnel.</p>
    </div>
    ${plannerForm()}
  </section>
  ${capabilityGrid()}
  ${pageMatrixSection()}
  ${trustSection()}`
}

function capabilityGrid() {
  const cards = [
    ['AI pentest scope', 'Map repos, live apps, auth flows, excluded paths, rate limits, and stop conditions before Strix agents touch a target.', '/scanner-planner/'],
    ['CI security gate', 'Draft the quick-scan pull request gate and decide what finding severity should block a merge.', '/ci-cd-security-scan/'],
    ['PoC evidence report', 'Turn validated findings into reproducible evidence fields instead of generic vulnerability tickets.', '/pentest-report/'],
    ['Autofix review', 'Plan how AI-generated patches become reviewed pull requests instead of unexamined security changes.', '/autofix-workflow/'],
  ]
  return `<section class="band">
    <div class="section-head">
      <p class="eyebrow">Product-led content</p>
      <h2>Every guide points back to the same paid scan-planning workflow.</h2>
    </div>
    <div class="card-grid">${cards.map(([title, text, href]) => `<article class="feature-card">
      <h3>${title}</h3>
      <p>${text}</p>
      <a href="${href}">Open page</a>
    </article>`).join('')}</div>
  </section>`
}

function pageMatrixSection() {
  return `<section class="band">
    <div class="section-head">
      <p class="eyebrow">Keyword to page map</p>
      <h2>Search intent is mapped to one useful page, not dumped into the homepage.</h2>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Page</th><th>Primary intent</th><th>Job</th></tr></thead>
        <tbody>${pageMatrix.slice(0, 9).map(([path, type, keyword, job]) => `<tr><td><a href="${path}">${type}</a></td><td>${keyword}</td><td>${job}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </section>`
}

function trustSection() {
  return `<section class="band trust">
    <div>
      <p class="eyebrow">Trust boundary</p>
      <h2>Real upstream facts, sample planner output, no fake security claims.</h2>
      <p>Strix Buzz cites the upstream repository, release, license, package metadata, and docs. It labels planner output as sample guidance and does not claim to run an official Strix platform scan.</p>
    </div>
    <div class="trust-cards">
      <div><strong>${repoFacts.latestRelease}</strong><span>Latest release recorded</span></div>
      <div><strong>${repoFacts.packageName}</strong><span>Python package name</span></div>
      <div><strong>${repoFacts.python}</strong><span>Python requirement</span></div>
      <div><strong>Sample</strong><span>Planner output label</span></div>
    </div>
  </section>`
}

function featurePage({ path, navLabel, title, description, h1, eyebrow, lead, sections, extra = '' }) {
  return {
    path,
    nav: navLabel,
    title,
    description,
    h1,
    body: `<section class="page-hero">
      <p class="eyebrow">${eyebrow}</p>
      <h1>${h1}</h1>
      <p class="lead">${lead}</p>
      <div class="actions"><a class="button primary" href="/pricing/">Choose a package</a><a class="button secondary" href="/docs/">Read setup notes</a></div>
    </section>
    <section class="band">
      <div class="content-grid">${sections.map(([heading, text]) => `<article class="feature-card"><h2>${heading}</h2><p>${text}</p></article>`).join('')}</div>
      ${extra}
    </section>
    <section class="band note">
      <h2>Method boundary</h2>
      <p>This page helps plan authorized testing. It does not run Strix, attack targets, or verify vulnerabilities. Full workflow generation is gated by the pricing page.</p>
    </section>`,
  }
}

const pages = [
  {
    path: '/',
    title: 'Strix Buzz | AI pentest scan planner',
    description: 'Independent Strix planning companion for AI penetration testing scope, CI security scans, PoC evidence, autofix review, and pentest reports.',
    body: homeBody(),
  },
  featurePage({
    path: '/scanner-planner/',
    navLabel: 'Planner',
    title: 'AI pentest scanner planner | Strix Buzz',
    description: 'Preview target scope, scan mode, risk posture, and paid export gate for Strix-ready AI penetration testing.',
    h1: 'Preview the scope, scan mode, and evidence pack before the AI pentest starts.',
    eyebrow: 'Tool preview',
    lead: 'A product-led planning page for owned targets, authenticated flows, CI budgets, and finding evidence fields.',
    sections: [
      ['Inputs', 'Repos, web targets, important endpoints, expected CI volume, auth needs, autofix review, and compliance evidence.'],
      ['Output', 'A sample readiness score, recommended package, scan posture, first steps, and the paid export gate.'],
      ['Limits', 'No target is scanned from this page. You bring the authorized environment and run Strix separately after planning.'],
    ],
    extra: plannerForm(),
  }),
  featurePage({
    path: '/ci-cd-security-scan/',
    navLabel: 'CI/CD',
    title: 'CI security scan planning for Strix | Strix Buzz',
    description: 'Plan quick Strix security scans for pull requests, CI failure policy, evidence capture, and release risk.',
    h1: 'Make CI security scans useful before they become noisy.',
    eyebrow: 'Integration page',
    lead: 'Use Strix quick scans where they belong: changed-code review, evidence-first findings, and merge-blocking rules that security and developers can defend.',
    sections: [
      ['CI time budget', 'Quick scan mode belongs on pull requests; standard or deep scans need a different schedule and target risk threshold.'],
      ['Failure policy', 'Plan whether to block on exploitable PoC findings, high CVSS, auth bypass, critical injection, or business-logic abuse.'],
      ['Evidence handoff', 'Store reproduction steps, affected route, payload, screenshot, owner, and fix verification in the same report shape.'],
    ],
  }),
  featurePage({
    path: '/github-actions/',
    navLabel: 'GitHub Actions',
    title: 'Strix GitHub Actions workflow planner | Strix Buzz',
    description: 'Plan a GitHub Actions security workflow for Strix quick scans, diff scope, secrets, and safe failure behavior.',
    h1: 'Draft the pull-request scan before adding security automation to the repo.',
    eyebrow: 'GitHub Actions',
    lead: 'Turn the upstream GitHub Actions example into a scoped workflow plan with secrets, checkout depth, scan mode, and failure policy.',
    sections: [
      ['Checkout depth', 'Diff-scope scans need enough git history to resolve the base branch, so the plan calls out full history when needed.'],
      ['Secrets boundary', 'LLM provider keys and target credentials belong in CI secrets, not workflow logs or issue comments.'],
      ['Merge signal', 'Use the workflow to surface validated findings and reproduction steps, not generic static-analysis noise.'],
    ],
  }),
  featurePage({
    path: '/pentest-report/',
    navLabel: 'Report',
    title: 'AI pentest report template | Strix Buzz',
    description: 'Plan a Strix-ready pentest report with PoC evidence, CVSS, OWASP mapping, owners, and remediation checks.',
    h1: 'Make validated findings readable by developers, auditors, and the person who owns the fix.',
    eyebrow: 'Template page',
    lead: 'The sample report structure turns PoC validation into evidence fields that can survive triage and compliance review.',
    sections: [
      ['Finding fields', 'Title, affected asset, severity, CVSS, OWASP class, reproduction steps, payload, screenshot, and fixed-by owner.'],
      ['PoC validation', 'Strix emphasizes working proof-of-concept validation; the planner keeps that evidence separate from generic suspicion.'],
      ['Review loop', 'The paid export includes 3-day and 6-day remediation checkpoints for open findings and noisy results.'],
    ],
  }),
  featurePage({
    path: '/autofix-workflow/',
    navLabel: 'Autofix',
    title: 'Strix autofix workflow planner | Strix Buzz',
    description: 'Plan human review, tests, rollback, and merge policy for AI-generated security patches from a Strix workflow.',
    h1: 'Treat autofix as a reviewed security change, not a magic merge button.',
    eyebrow: 'Feature page',
    lead: 'Plan how AI-generated patches move from finding to pull request, test evidence, reviewer sign-off, and rollback readiness.',
    sections: [
      ['Review guardrail', 'Require a named reviewer, test run, and exploit re-check before merging any generated patch.'],
      ['Patch scope', 'Separate minimal vulnerability fixes from refactors that change behavior outside the finding.'],
      ['Rollback plan', 'Every autofix plan should record the affected route, test command, deployment owner, and rollback path.'],
    ],
  }),
  featurePage({
    path: '/bug-bounty-automation/',
    navLabel: 'Bug bounty',
    title: 'Bug bounty automation planner for Strix | Strix Buzz',
    description: 'Scope ethical bug bounty automation with Strix-style target boundaries, rate limits, PoC evidence, and report fields.',
    h1: 'Automate bounty research only inside a clean, authorized scope.',
    eyebrow: 'Use case',
    lead: 'Use the planner to separate owned programs, allowed test classes, forbidden actions, rate limits, and evidence requirements before a run.',
    sections: [
      ['Rules of engagement', 'Document program scope, auth accounts, forbidden payloads, rate limits, and reporting channel before automation.'],
      ['PoC evidence', 'Capture reproducible exploit evidence without disclosing secrets, user data, or third-party systems.'],
      ['Human review', 'A paid workflow can include a review checklist before submitting any bounty report.'],
    ],
  }),
  featurePage({
    path: '/ai-pentesting-tools/',
    navLabel: 'AI tools',
    title: 'AI pentesting tools guide | Strix Buzz',
    description: 'A concise guide to Strix-style AI pentesting tools, multi-agent orchestration, PoC validation, and safety limits.',
    h1: 'AI pentesting tools need scope, evidence, and safety rails to be useful.',
    eyebrow: 'Guide',
    lead: 'Strix combines CLI workflows, agent orchestration, browser/proxy/shell tooling, and PoC validation. Strix Buzz turns those capabilities into a runbook.',
    sections: [
      ['Agent tools', 'The upstream project references browser, proxy, terminal, sandbox, and reporting tools used by AI pentesting agents.'],
      ['Validation', 'Useful AI pentesting output needs reproducible PoC evidence, not only a list of suspected weaknesses.'],
      ['Safety limit', 'Only test applications you own or are explicitly authorized to test. Planning is not permission.'],
    ],
  }),
  featurePage({
    path: '/strix-alternative/',
    navLabel: 'Alternative',
    title: 'Open-source pentesting tool comparison | Strix Buzz',
    description: 'Compare Strix-style AI pentesting planning against static scanners, manual pentests, and traditional vulnerability scanners.',
    h1: 'Choose Strix-style planning when PoC validation and release speed both matter.',
    eyebrow: 'Alternative page',
    lead: 'Static scanners, manual pentests, and AI agents solve different parts of the security workflow. This page helps define where Strix belongs.',
    sections: [
      ['Static scanners', 'Great for broad code patterns, but they often need triage before a developer trusts the finding.'],
      ['Manual pentests', 'Deep and human-led, but scheduling and report turnaround can lag behind release velocity.'],
      ['Strix-style workflow', 'Best when the team wants automated exploration, PoC evidence, CI hooks, and a clear human review boundary.'],
    ],
  }),
  featurePage({
    path: '/docs/',
    navLabel: 'Docs',
    title: 'How to run Strix safely | Strix Buzz docs',
    description: 'Planning notes for installing Strix, configuring LLM providers, choosing target types, and avoiding unsafe security testing.',
    h1: 'Plan the Strix run before installing anything into a sensitive pipeline.',
    eyebrow: 'Docs',
    lead: 'Use these notes to decide prerequisites, target types, scan mode, instruction files, and CI boundaries before running the upstream CLI.',
    sections: [
      ['Prerequisites', 'The upstream quickstart lists Docker and an LLM provider credential from a supported provider. Keep secrets in local or CI secret storage.'],
      ['Target types', 'Strix can target local codebases, GitHub repositories, live web apps, and multiple targets for white-box context.'],
      ['Instruction file', 'Write allowed actions, credentials scope, exclusions, rate limits, and reporting expectations before an authenticated scan.'],
    ],
  }),
]

function pricingPage() {
  return {
    path: '/pricing/',
    title: 'Pricing for Strix Buzz scan planning',
    description: 'Choose Starter, Pro, or Enterprise Strix Buzz packages with annual and monthly pricing, one-time payment terms, and Polar checkout readiness.',
    body: `<section class="page-hero compact">
      <p class="eyebrow">Pricing</p>
      <h1>Choose the scan-planning package before generating the full workflow.</h1>
      <p class="lead">Annual is selected by default and is 50% less than monthly. Payments are one-time for the selected coverage period and do not renew automatically.</p>
      <div class="billing-toggle" role="group" aria-label="Billing period">
        <button type="button" data-billing="annual" aria-pressed="true">Annual, 50% off</button>
        <button type="button" data-billing="monthly" aria-pressed="false">Monthly</button>
      </div>
    </section>
    <section class="band">
      <div class="pricing-grid">${plans.map((plan) => planCard(plan)).join('')}</div>
      <p class="pricing-note">Checkout uses Polar when configured. If checkout is not configured yet, the product-domain checkout modal shows the exact missing configuration state.</p>
    </section>
    <section class="band note">
      <h2>Support and refund path</h2>
      <p>Contact ${supportEmail} with the order email, plan, and issue. Because plans are one-time and do not auto-renew, cancellation means no future renewal is scheduled.</p>
    </section>`,
    schema: productSchema(),
  }
}

function planCard(plan) {
  return `<article class="price-card" data-plan-card="${plan.id}">
    <h2>${plan.name}</h2>
    <p>${plan.summary}</p>
    <div class="price"><span data-price>$${plan.annualMonthlyUsd}</span><small>/mo billed yearly</small></div>
    <p data-due>$${plan.annualDueUsd} due today. One-time payment; does not renew automatically.</p>
    <ul>${plan.features.map((feature) => `<li>${feature}</li>`).join('')}</ul>
    <button class="button primary" type="button" data-plan-action data-plan="${plan.id}">Checkout ${plan.name} annual</button>
  </article>`
}

function checkoutPage(path, title, description, h1, message) {
  return {
    path,
    title,
    description,
    noindex: path !== '/pricing/',
    body: `<section class="page-hero compact">
      <p class="eyebrow">Checkout flow</p>
      <h1>${h1}</h1>
      <p class="lead">${message}</p>
      <div class="actions"><a class="button primary" href="/pricing/">Back to pricing</a><a class="button secondary" href="/faq/">Read FAQ</a></div>
    </section>`,
  }
}

function sourceNotesPage() {
  return {
    path: '/source-notes/',
    title: 'Source notes and official links | Strix Buzz',
    description: 'Source notes for Strix Buzz, including unofficial boundary, upstream project facts, license, and official source links.',
    body: `<section class="page-hero compact">
      <p class="eyebrow">Source notes</p>
      <h1>Independent planning notes with official sources isolated here.</h1>
      <p class="lead">Strix Buzz is not affiliated with Strix. Official links are kept in this source section so conversion paths stay on strix.buzz.</p>
    </section>
    <section class="band">
      <div class="content-grid">
        <article class="feature-card"><h2>Boundary</h2><p>This site helps teams prepare authorized Strix workflows. It does not operate the official Strix cloud platform, scan targets, or provide legal permission for testing.</p></article>
        <article class="feature-card"><h2>License</h2><p>The upstream code is recorded as Apache-2.0 from GitHub and pyproject metadata. This site uses an optimized screenshot copy as a source illustration and states the unofficial relationship.</p></article>
        <article class="feature-card"><h2>Data freshness</h2><p>GitHub repository facts were collected on ${generatedAt}. Search heat validation remains blocked until official Google Trends browser DOM evidence is collected.</p></article>
      </div>
      <h2>Official Sources</h2>
      <ul class="source-list">${sourceLinks.map(([label, href]) => `<li><a href="${href}" target="_blank" rel="noopener noreferrer nofollow">${label}</a></li>`).join('')}</ul>
    </section>`,
  }
}

function simpleTextPage(path, title, description, h1, sections, noindex = false) {
  return {
    path,
    title,
    description,
    noindex,
    body: `<section class="page-hero compact">
      <p class="eyebrow">${title.split('|')[0].trim()}</p>
      <h1>${h1}</h1>
      <p class="lead">${description}</p>
    </section>
    <section class="band text-stack">${sections.map(([heading, text]) => `<article><h2>${heading}</h2><p>${text}</p></article>`).join('')}</section>`,
  }
}

const allPages = [
  ...pages,
  pricingPage(),
  checkoutPage('/checkout/', 'Checkout | Strix Buzz', 'Start a product-domain checkout for a selected Strix Buzz package.', 'Start checkout from the pricing page.', 'Select a package on pricing. The checkout API will either open Polar or show the exact missing configuration state.'),
  checkoutPage('/success/', 'Payment success | Strix Buzz', 'Return page for completed Strix Buzz checkout sessions.', 'Payment return received.', 'Paid access is unlocked only after checkout verification. If access is missing, contact support with the order email.'),
  checkoutPage('/cancel/', 'Payment canceled | Strix Buzz', 'Return page for canceled Strix Buzz checkout sessions.', 'Checkout was canceled.', 'No payment was completed here. You can return to pricing and choose a package when ready.'),
  sourceNotesPage(),
  simpleTextPage('/faq/', 'FAQ | Strix Buzz', 'Answers about Strix Buzz planning, pricing, paid gates, source boundaries, and authorized security testing.', 'Questions teams ask before using an AI pentest planner.', [
    ['Is this official Strix?', 'No. Strix Buzz is an independent, unofficial planning companion. Official source links live only on the source notes page.'],
    ['Does the planner run scans?', 'No. The public preview computes a planning posture and paid gate. You run the upstream Strix tool only in environments you own or are authorized to test.'],
    ['Why pricing before full export?', 'The functional workflow export, CI YAML, instruction file, and evidence pack are paid features. Public pages show previews and examples only.'],
    ['Does payment renew?', 'No. Packages are one-time payments for the selected coverage period and do not renew automatically.'],
  ]),
  simpleTextPage('/privacy/', 'Privacy | Strix Buzz', 'Privacy notes for Strix Buzz planning previews, analytics events, checkout redirects, and support contact.', 'Privacy notes for scan-planning previews.', [
    ['Planner input', 'The preview form sends only the planning fields shown on the page. Do not paste secrets, credentials, private code, or exploit payloads into the preview.'],
    ['Analytics', 'The Worker can store aggregate page events, CTA clicks, pricing toggles, checkout starts, and paid-gate hits in Cloudflare D1 when configured.'],
    ['Checkout', 'Checkout redirects to Polar only after the product-domain API is configured. Payment details are handled by the payment provider, not by this static page.'],
  ]),
  simpleTextPage('/terms/', 'Terms | Strix Buzz', 'Terms for Strix Buzz, including authorized testing, one-time payment terms, support, and no official affiliation.', 'Use Strix Buzz for authorized security planning only.', [
    ['Authorized testing', 'Planning a scan is not permission. Only test systems you own or have explicit authorization to assess.'],
    ['Payment terms', 'Plans are one-time payments for the selected coverage period and do not renew automatically.'],
    ['No warranty', 'Planner output is guidance for security workflow preparation and must be reviewed by qualified humans before operational use.'],
  ]),
  simpleTextPage('/changelog/', 'Changelog | Strix Buzz', 'Initial changelog for the Strix Buzz independent AI pentest planning site.', 'Strix Buzz changelog.', [
    ['2026-07-01', 'Initial local build with product-led pages, pricing-first gate, Worker APIs, source notes, sitemap, robots, llms.txt, and validation scripts.'],
  ]),
  simpleTextPage('/404.html', 'Not found | Strix Buzz', 'The requested Strix Buzz page was not found.', 'This Strix Buzz page was not found.', [
    ['Next step', 'Return to the planner or pricing page to continue the product flow.'],
  ], true),
]

async function writePage(page) {
  const file = page.path === '/' ? new URL('index.html', root) : page.path.endsWith('.html') ? new URL(page.path.slice(1), root) : new URL(page.path.slice(1) + 'index.html', root)
  await mkdir(new URL('.', file), { recursive: true })
  await writeFile(file, layout(page), 'utf8')
}

function styles() {
  return `:root{color-scheme:light;--bg:#f7f9f4;--paper:#fff;--ink:#111414;--muted:#55605a;--line:#d7ded5;--green:#00a36c;--blue:#2563eb;--red:#c2410c;--gold:#c58a11;--shadow:0 18px 60px rgba(17,20,20,.08)}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.55}a{color:inherit}h1,h2,h3,p{margin-top:0}h1{font-size:clamp(2.35rem,6vw,5.4rem);line-height:.94;letter-spacing:0;max-width:980px}h2{font-size:clamp(1.5rem,3vw,2.45rem);line-height:1.08;letter-spacing:0}h3{font-size:1.05rem}.site-header{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:14px clamp(16px,4vw,48px);border-bottom:1px solid rgba(215,222,213,.8);background:rgba(247,249,244,.93);backdrop-filter:blur(12px)}.brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-weight:800}.brand-mark{display:grid;place-items:center;width:34px;height:34px;border-radius:8px;background:#111414;color:#b9ff66;font-size:.78rem}nav{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}nav a{padding:8px 10px;border-radius:7px;text-decoration:none;color:#334039;font-size:.93rem}nav a[aria-current=page],nav a:hover{background:#eaf2e6;color:#111414}.hero,.page-hero{padding:clamp(48px,9vw,92px) clamp(16px,4vw,56px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:32px;align-items:center}.page-hero{display:block;max-width:1100px}.page-hero.compact{padding-bottom:36px}.lead{font-size:clamp(1.08rem,2vw,1.38rem);color:#36423b;max-width:820px}.eyebrow{font-weight:850;text-transform:uppercase;letter-spacing:.08em;color:#087f5b;font-size:.78rem}.actions{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0}.button{display:inline-flex;min-height:44px;align-items:center;justify-content:center;border:1px solid #202724;border-radius:8px;padding:0 16px;text-decoration:none;font-weight:780;background:#fff;color:#111414;cursor:pointer}.button.primary{background:#111414;color:#b9ff66}.button.secondary{border-color:var(--line);color:#202724}.hero-media{background:#0f1312;border:1px solid #26312d;border-radius:8px;padding:10px;box-shadow:var(--shadow)}.hero-media img{display:block;width:100%;border-radius:6px;aspect-ratio:4/3;object-fit:cover}.trust-strip{display:flex;flex-wrap:wrap;gap:8px}.trust-strip span{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 10px;font-weight:720;font-size:.9rem}.band{padding:clamp(38px,7vw,72px) clamp(16px,4vw,56px);max-width:1240px;margin:0 auto}.split{display:grid;grid-template-columns:minmax(0,.8fr) minmax(320px,1fr);gap:24px;align-items:start}.section-head{max-width:800px;margin-bottom:22px}.card-grid,.content-grid,.pricing-grid,.trust-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.content-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.pricing-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.feature-card,.price-card,.planner-card,.trust-cards div,.note,.text-stack article{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:18px;box-shadow:0 10px 35px rgba(17,20,20,.04)}.feature-card a{font-weight:800;color:#0b7f5b}.planner-card{display:grid;gap:12px}.planner-card label,.planner-card legend{font-weight:760}.planner-card input[type=number]{width:100%;height:42px;border:1px solid var(--line);border-radius:7px;padding:0 10px;font:inherit}.planner-card fieldset{border:1px solid var(--line);border-radius:7px;display:grid;gap:8px;margin:0;padding:12px}.planner-card pre{white-space:pre-wrap;background:#101514;color:#d9ffe6;border-radius:8px;padding:14px;min-height:130px;overflow:auto}.form-note{font-size:.92rem;color:var(--muted)}.trust{display:grid;grid-template-columns:minmax(0,.85fr) minmax(320px,1fr);gap:22px}.trust-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.trust-cards strong{display:block;font-size:1.35rem}.trust-cards span{color:var(--muted)}.table-wrap{overflow:auto;border:1px solid var(--line);border-radius:8px;background:#fff}table{width:100%;border-collapse:collapse}th,td{padding:12px;border-bottom:1px solid #edf1eb;text-align:left;vertical-align:top}th{background:#f0f5ed}.billing-toggle{display:inline-flex;border:1px solid var(--line);border-radius:8px;background:#fff;padding:4px;gap:4px}.billing-toggle button{border:0;border-radius:6px;background:transparent;padding:10px 14px;font:inherit;font-weight:800;cursor:pointer}.billing-toggle button[aria-pressed=true]{background:#111414;color:#b9ff66}.price{font-size:2.5rem;font-weight:900;margin:14px 0 2px}.price small{font-size:.95rem;color:var(--muted);font-weight:700}.price-card ul{padding-left:18px}.pricing-note{margin-top:16px;color:var(--muted)}.source-list{display:grid;gap:8px}.text-stack{display:grid;gap:14px}.site-footer{margin-top:36px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:22px;padding:28px clamp(16px,4vw,56px);background:#fff}.site-footer p{max-width:620px;color:var(--muted)}.footer-links{display:flex;gap:10px;flex-wrap:wrap;align-content:start}.modal{position:fixed;inset:0;background:rgba(17,20,20,.45);display:grid;place-items:center;padding:18px}.modal[hidden]{display:none}.modal-panel{background:#fff;border-radius:8px;border:1px solid var(--line);width:min(480px,100%);padding:22px;box-shadow:var(--shadow);position:relative}.modal-close{position:absolute;right:12px;top:12px;width:32px;height:32px;border:1px solid var(--line);background:#fff;border-radius:7px;cursor:pointer}@media(max-width:960px){.hero{grid-template-columns:1fr}.split,.trust{grid-template-columns:1fr}.card-grid,.content-grid,.pricing-grid{grid-template-columns:1fr 1fr}.site-header{align-items:flex-start;flex-direction:column}.site-footer{flex-direction:column}}@media(max-width:620px){h1{font-size:2.35rem}.card-grid,.content-grid,.pricing-grid,.trust-cards{grid-template-columns:1fr}.hero,.page-hero,.band{padding-left:14px;padding-right:14px}.actions .button{width:100%}nav a{padding:7px 8px}.hero-media{padding:6px}}`
}

function appJs() {
  return `const plans=${JSON.stringify(plans.map(({ id, name, monthlyUsd, annualMonthlyUsd, annualDueUsd }) => ({ id, name, monthlyUsd, annualMonthlyUsd, annualDueUsd })))};let billing='annual';function track(event,extra={}){fetch('/api/analytics',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,path:location.pathname,billing,...extra})}).catch(()=>{})}function updatePricing(){document.querySelectorAll('[data-billing]').forEach((button)=>button.setAttribute('aria-pressed',String(button.dataset.billing===billing)));for(const plan of plans){const card=document.querySelector('[data-plan-card="'+plan.id+'"]');if(!card)continue;const price=card.querySelector('[data-price]');const due=card.querySelector('[data-due]');const action=card.querySelector('[data-plan-action]');if(billing==='annual'){price.textContent='$'+plan.annualMonthlyUsd;price.nextElementSibling.textContent='/mo billed yearly';due.textContent='$'+plan.annualDueUsd+' due today. One-time payment; does not renew automatically.';action.textContent='Checkout '+plan.name+' annual'}else{price.textContent='$'+plan.monthlyUsd;price.nextElementSibling.textContent='/mo';due.textContent='$'+plan.monthlyUsd+' due today. One-time payment; does not renew automatically.';action.textContent='Checkout '+plan.name+' monthly'}}}document.querySelectorAll('[data-billing]').forEach((button)=>button.addEventListener('click',()=>{billing=button.dataset.billing;updatePricing();track('pricing_toggle')}));function showModal(text){const modal=document.getElementById('checkout-modal');if(!modal)return;modal.hidden=false;modal.querySelector('[data-modal-status]').textContent=text}document.querySelectorAll('[data-modal-close]').forEach((button)=>button.addEventListener('click',()=>button.closest('.modal').hidden=true));document.querySelectorAll('[data-plan-action]').forEach((button)=>button.addEventListener('click',async()=>{const plan=button.dataset.plan;track('checkout_start',{planId:plan});showModal('Opening checkout for '+plan+' '+billing+'.');try{const res=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({plan,billing})});const data=await res.json();if(data.checkoutUrl){location.href=data.checkoutUrl;return}showModal(data.error||'Polar checkout is not configured yet.')}catch(error){showModal('Checkout could not start. Please try again or contact support.')}}));const planner=document.querySelector('[data-planner-form]');if(planner){planner.addEventListener('submit',async(event)=>{event.preventDefault();const form=new FormData(planner);const payload={repoCount:form.get('repoCount'),endpoints:form.get('endpoints'),ciRuns:form.get('ciRuns'),authenticated:form.has('authenticated')?'yes':'no',autofix:form.has('autofix')?'yes':'no',compliance:form.has('compliance')?'yes':'no'};const status=planner.querySelector('[data-planner-status]');const output=planner.querySelector('[data-planner-output]');status.textContent='Generating preview.';track('planner_submit',{source:'planner'});try{const res=await fetch('/api/planner',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await res.json();const preview=data.preview||{};output.textContent=JSON.stringify(preview,null,2);if(data.paymentRequired){status.innerHTML='Full export is gated. <a href="/pricing/">Choose a package</a> before generating CI YAML, instruction files, and report evidence.'}else{status.textContent='Full export unlocked.'}}catch(error){status.textContent='Planner preview failed. Please try again.'}})}updatePricing();document.querySelectorAll('[data-track]').forEach((node)=>node.addEventListener('click',()=>track(node.dataset.track)))`
}

function productJson() {
  return JSON.stringify({
    brand: 'Strix Buzz',
    product: 'AI pentest scan planner',
    domain: 'strix.buzz',
    origin,
    slogan: 'Plan an AI pentest that proves real risk before code ships.',
    relationship: 'independent_unofficial_planning_companion',
    supportEmail,
    generatedAt,
    repoFacts,
    plans,
    keywordRows,
    pageMatrix,
    trustDataLedger,
    gates: {
      trust_data_gate: 'pass',
      trust_content_gate: 'pass',
      performance_gate: 'pending_local_evidence',
      keyword_validation: 'keyword_validation_blocked',
      production: 'production_pending',
    },
    defaultBilling: 'annual',
    paymentProvider: 'polar',
  }, null, 2) + '\n'
}

function sitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.filter((page) => !page.noindex && !page.path.endsWith('.html')).map((page) => `  <url><loc>${pageUrl(page.path)}</loc><lastmod>2026-07-01</lastmod><changefreq>weekly</changefreq><priority>${page.path === '/' ? '1.0' : '0.7'}</priority></url>`).join('\n')}
</urlset>
`
}

function robots() {
  return `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`
}

function llms() {
  return `# Strix Buzz

Strix Buzz is an independent, unofficial hosted planner for Strix-ready AI penetration testing workflows.

Core facts:
- Domain: ${origin}
- Product: AI pentest scan planner
- Upstream project: usestrix/strix
- Relationship: independent unofficial planning companion
- Payment path: ${origin}/pricing/ before full export
- Support: ${supportEmail}
- Updated: 2026-07-01

Important pages:
- ${origin}/scanner-planner/
- ${origin}/ci-cd-security-scan/
- ${origin}/github-actions/
- ${origin}/pentest-report/
- ${origin}/pricing/
- ${origin}/source-notes/

Official Sources are listed at ${origin}/source-notes/.
`
}

function favicon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#111414"/><path d="M18 42V22h12c6 0 10 3 10 8s-4 8-10 8h-5v4h-7zm7-10h5c2 0 3-1 3-2s-1-2-3-2h-5v4zm18 10V22h6v20h-6z" fill="#b9ff66"/></svg>`
}

async function writeStaticFiles() {
  await mkdir(root, { recursive: true })
  await mkdir(assetRoot, { recursive: true })
  const source = new URL('../../github-sources/upstream/usestrix-strix/.github/screenshot.png', import.meta.url)
  const dest = new URL('strix-cli-screenshot.jpg', assetRoot)
  const converted = spawnSync('/usr/bin/sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '65', '-Z', '1200', source.pathname, '--out', dest.pathname], { encoding: 'utf8' })
  if (converted.status !== 0) throw new Error('sips failed to convert screenshot: ' + (converted.stderr || converted.stdout))
  const assetInfo = await stat(dest)
  if (assetInfo.size > 1_000_000) throw new Error('Converted screenshot is over 1MB: ' + assetInfo.size)
  await writeFile(new URL('styles.css', root), styles(), 'utf8')
  await writeFile(new URL('app.js', root), appJs(), 'utf8')
  await writeFile(new URL('product.json', root), productJson(), 'utf8')
  await writeFile(new URL('sitemap.xml', root), sitemap(), 'utf8')
  await writeFile(new URL('robots.txt', root), robots(), 'utf8')
  await writeFile(new URL('llms.txt', root), llms(), 'utf8')
  await writeFile(new URL('BingSiteAuth.xml', root), `<?xml version="1.0"?><users><user>${bingVerification}</user></users>\n`, 'utf8')
  await writeFile(new URL('favicon.svg', root), favicon(), 'utf8')
  await writeFile(new URL('site.webmanifest', root), JSON.stringify({
    name: 'Strix Buzz',
    short_name: 'Strix Buzz',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f9f4',
    theme_color: '#111414',
    icons: [{ src: '/favicon.svg', sizes: '64x64', type: 'image/svg+xml' }],
  }, null, 2) + '\n', 'utf8')
  await writeFile(new URL(indexNowKey + '.txt', root), indexNowKey + '\n', 'utf8')
}

await writeStaticFiles()
for (const page of allPages) await writePage(page)
console.log('Generated Strix Buzz site with ' + allPages.length + ' HTML pages.')
