'use strict';

const cases = {
  "coursebuilder": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "AI Course Builder",
    "intro": "A Moodle authoring workflow for generating, reviewing, and publishing learning materials, with output-aware previews and a persistent build audit trail.",
    "sections": [
      [
        "The work",
        "I worked on structured activity briefs, generated learning content, teacher review, publication, and output-specific preview and download behavior. Earlier iterations explored SCORM, PDF, PowerPoint, video, and generated images; later authoring flows focused on SCORM materials and quizzes."
      ],
      [
        "Reliability and sources",
        "The work included AI/web picture sourcing, local image storage, attribution, graceful handling of optional web-search failures, and a factual Build decisions record attached to the draft."
      ],
      [
        "An architectural choice",
        "PowerPoint preview used the actual downloadable artifact converted through Gotenberg. In-Moodle PowerPoint editing was removed after evaluating the identity, storage, and protocol requirements; preview and external editing were the supported path."
      ]
    ],
    "status": "Implemented; workflow evolved through 2026"
  },
  "bmp": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "Add BMP: learning materials into Moodle",
    "intro": "Course-aware Azure PDF import, SCORM publication, resumable page navigation, and learning-progress instrumentation.",
    "sections": [
      [
        "The work",
        "I built a Moodle plugin that lets teachers choose course-scoped learning modules from private Azure storage and publish them as SCORM activities. Source selection and credentials remain server-side."
      ],
      [
        "Reader and progress",
        "The reader work introduced last-page restoration, visited-page progress, session time, and automatic completion after all pages are displayed. Later versions moved new packages to rendered page images and per-page SCO tracking."
      ],
      [
        "Resource decisions",
        "Shared versioned reader assets avoid duplicating a full viewer runtime in every package. Page display and session time are interaction telemetry; they do not prove reading or comprehension."
      ]
    ],
    "status": "Deployed; subsequently upgraded"
  },
  "references": {
    "category": "DATA / ENGINEERING WORK",
    "title": "Private reference indexing for AI generation",
    "intro": "Retrieve relevant passages from course-scoped teaching materials without re-extracting unchanged PDFs for every build.",
    "sections": [
      [
        "The work",
        "I added a shared private, page-aware text index used by material and quiz builders. Course-scoped discovery supports nested folders, with a shared manual picker alongside automatic reference selection."
      ],
      [
        "The decisions",
        "Blob ETags and extractor versions control reuse and invalidation. Background jobs bound extraction work, and PostgreSQL full-text search selects a limited set of passages from topic and learning objectives. No embedding service or vector database was added."
      ],
      [
        "Traceability and limits",
        "Build decisions retain source version and physical PDF page references. Retrieval is keyword-based, so terminology differences can reduce recall. The index and shared picker were activated on Moodle LTS with focused verification. Broader acceptance of the complete live generation flow remains a separate validation step."
      ]
    ],
    "status": "Activated on Moodle LTS; acceptance scope documented"
  },
  "quizbuilder": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "SCORM quizzes with resumable attempts",
    "intro": "Multi-question formative quizzes with teacher review, deferred feedback, attempt restoration, and per-question reporting.",
    "sections": [
      [
        "The work",
        "I extended the builder to support up to ten questions, editable choices and explanations, selected maximum counts, and backward compatibility with earlier single-question drafts."
      ],
      [
        "Learner behavior",
        "Answers and position survive an interrupted attempt. Correct answers and explanations appear after final submission, and completed attempts reopen in review mode. The runtime records interactions and overall percentage score."
      ],
      [
        "Validation boundary",
        "The recorded checks covered runtime behavior, actual Moodle form rendering, review/save round trips, and a generated ten-question package. The quiz was designed for formative practice, with feedback shown after submission. Further learner-browser acceptance remained separate."
      ]
    ],
    "status": "Implemented and repository delivered"
  },
  "scormguard": {
    "category": "RELIABILITY / ENGINEERING WORK",
    "title": "PDF access boundaries & SCORM Guard",
    "intro": "Keep original PDFs out of newly published learner packages and add targeted archive-download checks without changing Moodle core.",
    "sections": [
      [
        "The work",
        "I worked on private original-file storage, reusable rendering keyed by content hash, image-based packages, and a separate guard that recognizes builder manifests. Server-side playback-only gates support destination installations without authoring credentials."
      ],
      [
        "What was checked",
        "Verification used disposable fixtures to exercise access checks, rendering, cache reuse, and generated packages. The plugin was subsequently integrated with the upgraded platform."
      ],
      [
        "Deliberate boundaries",
        "The work preserved the platform's existing permission model and treated content access, authoring, and playback as separate responsibilities. Detailed access policies and acceptance findings are omitted from this public summary."
      ]
    ],
    "status": "Implemented; installed during the later Moodle upgrade"
  },
  "migration": {
    "category": "RELIABILITY / ENGINEERING WORK",
    "title": "Moodle LTS migration & production recovery",
    "intro": "Rehearse an LTS upgrade, preserve institutional customizations and learning data, then complete production cutover and public-network recovery.",
    "sections": [
      [
        "Preparation and upgrade",
        "I worked through an isolated application, database, and file-copy rehearsal before promoting the reviewed upgrade. Compatibility work covered assignment customizations, plugins, theme behavior, and the application runtime."
      ],
      [
        "Recorded verification",
        "Verification covered assignment behavior, custom plugins, application access, and comparisons of course and learning records before promotion."
      ],
      [
        "Cutover and recovery",
        "The upgrade used a rehearsed production switch, public-site reachability checks, user acceptance, and a rollback plan that preserved the matching application, database, and files."
      ]
    ],
    "status": "Production cutover completed in November 2026"
  },
  "assignmentguards": {
    "category": "RELIABILITY / ENGINEERING WORK",
    "title": "Assignment submission guards & repository migration",
    "intro": "Transfer focused grading-policy changes into the canonical Moodle repository while preserving the local runtime.",
    "sections": [
      [
        "The work",
        "The assignment changes require a submission before grading and restrict the policy controls to administrators. I transferred a focused change set into the canonical repository using a dedicated worktree and ordered cherry-picks."
      ],
      [
        "Preservation",
        "The base files were checked before transplanting the change set, and runtime configuration and local plugin files were preserved during checkout."
      ],
      [
        "Verification and delivery",
        "Content comparisons and PHP syntax checks verified the transferred change set before delivery to a canonical feature branch. Full integration acceptance and merge were separate steps."
      ]
    ],
    "status": "Feature branch pushed; merge remained pending"
  },
  "reports": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "Tutor report generation across two platforms",
    "intro": "One report API with dual-source tutor lookup, course-specific PDF behavior, grade attachments, and uploaded screenshot pages.",
    "sections": [
      [
        "The work",
        "I extended report generation to support both the e-learning and Silayar data sources, with an explicit lookup fallback and corrected source-schema mapping."
      ],
      [
        "Output behavior",
        "Regular courses include a summary and converted grade attachment. Practice-based and Silayar reports use a summary with supporting screenshot pages. The endpoint accepts JSON and multipart form data and validates screenshot types."
      ],
      [
        "Verification",
        "The journal records successful TypeScript builds and valid PDFs from representative e-learning and Silayar end-to-end requests. Verification also covered schema mapping, multipart parsing, and document-engine configuration."
      ]
    ],
    "status": "Implemented; two source paths tested end to end"
  },
  "notifications": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "Event-driven student notifications",
    "intro": "Supporting notification services, database-change events, and queue-based handling of student identity dependencies.",
    "sections": [
      [
        "The work",
        "My original portfolio records improving the student-platform notification system through a supporting service, PostgreSQL change listening, and queued work."
      ],
      [
        "The problem underneath",
        "Notification delivery depended on resolving the correct user identity. The queue was part of addressing a long-running identity-handling problem rather than simply adding another service."
      ],
      [
        "Scope",
        "This is a distinct contribution within the shared student record platform. MongoDB was used for notification logging in the documented architecture; this entry makes no current delivery-rate or latency claim."
      ]
    ],
    "status": "Historical implementation from the original portfolio"
  },
  "sisupel": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "Sisupel: service feedback & reporting",
    "intro": "Backend work on a university service-feedback platform, including survey calculations and spreadsheet reporting.",
    "sections": [
      [
        "The project",
        "Sisupel collects student feedback and service ratings. The original portfolio lists a NestJS, MongoDB, Redis, and Vue stack."
      ],
      [
        "My work",
        "The work history includes survey-calculation changes, Excel reporting, and investigation of aggregation, caching, indexing, and API behavior."
      ],
      [
        "Scope",
        "This preserves an institutional project from the original portfolio and the supporting engineering history. The entry does not imply the old public endpoint is still available."
      ]
    ],
    "status": "Historical institutional project"
  },
  "praktikum": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "Aplikasi Praktikum",
    "intro": "A university application for practice-based subjects, developed with a service-oriented backend.",
    "sections": [
      [
        "The project",
        "The original portfolio describes an application supporting students in practice-based subjects, using Express with TypeScript, MongoDB, MySQL, Redis, and Vue."
      ],
      [
        "Architecture",
        "The project used a microservice architecture. It provides a different reference point from the more consolidated student record platform and its supporting services."
      ],
      [
        "Status",
        "Development was postponed in the original account. I retain that status rather than presenting it as a completed production launch."
      ]
    ],
    "status": "Development paused in the original project record"
  },
  "examsync": {
    "category": "DATA / ENGINEERING WORK",
    "title": "Incremental synchronization between exam sites",
    "intro": "Design grade transfer and question synchronization between separate student-facing and administration Moodle sites.",
    "sections": [
      [
        "The requirement",
        "Grades move from the exam-student site to administration, while questions and related exam structures move in the other direction. Source systems need to remain available."
      ],
      [
        "The design",
        "I worked through programmatic extraction, staging, academic identifier mapping, and a last-synchronized marker instead of a direct foreign-data-wrapper integration."
      ],
      [
        "The hard parts",
        "Incremental boundaries can race with source updates. Validation, repeatable processing, retries, and mapping ownership need to be explicit. The source history supports the design work, not an independently measured production synchronization result."
      ]
    ],
    "status": "Architecture and implementation planning"
  },
  "loadtesting": {
    "category": "RELIABILITY / ENGINEERING WORK",
    "title": "Large-scale LMS load-test planning",
    "intro": "Model a realistic student journey and examine the data distribution needed for a large concurrency exercise.",
    "sections": [
      [
        "The workload",
        "The planned journey covered login, landing, course navigation, discussion viewing, assignment upload, and logout."
      ],
      [
        "The decisions",
        "I compared concentrated enrollment with many smaller courses and worked through recording, proxy setup, concurrency, and iteration configuration. Course distribution matters because it changes which bottlenecks a test exercises."
      ],
      [
        "The boundary",
        "The exercise focused on workload design and capacity-test methodology. Internal concurrency targets are omitted, and no achieved-capacity result is claimed."
      ]
    ],
    "status": "Test design; target was not an achieved result"
  },
  "azureintegration": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "Microsoft identity & storage integrations",
    "intro": "Work through Azure AD/MSAL sign-in, Microsoft Graph account diagnostics, and application-controlled access to Azure blobs.",
    "sections": [
      [
        "Identity",
        "My work history includes Microsoft identity application registration, MSAL initialization and redirect flows, sign-in diagnostics, account state, and authentication-method questions."
      ],
      [
        "Storage",
        "I worked on uploading generated content directly from memory and on access designs for users without Azure accounts, including application authorization and limited storage access."
      ],
      [
        "Scope",
        "These are related integration tasks and investigations across projects. They are not a claim of tenant-wide administration, a complete identity audit, or a single delivered SSO platform."
      ]
    ],
    "status": "Implementation support and integration investigations"
  },
  "mentoring": {
    "category": "BACKEND / ENGINEERING WORK",
    "title": "Backend learning challenges & knowledge sharing",
    "intro": "Turn backend experience into practical exercises, technical discussions, and examples other developers can work through.",
    "sections": [
      [
        "The work",
        "I prepared a TypeScript backend challenge for a junior developer and regularly worked through backend implementation and architecture questions with colleagues."
      ],
      [
        "The approach",
        "Use concrete API and data-handling problems to make design choices discussable, then share small examples and debugging lessons through code snippets and writing."
      ],
      [
        "Scope",
        "This entry describes knowledge sharing and exercise preparation, with no invented participant count or training outcome."
      ]
    ],
    "status": "Mentoring and learning material"
  }
,
  etl: {
    category: 'DATA ENGINEERING / MOODLE',
    title: 'From forum posts to assessment records.',
    intro: 'A discussion post carries more than its text. Downstream assessment needs its course, student, discussion, academic period, parent context, and supporting files.',
    sections: [
      ['The challenge', 'Extract graded-discussion data from Moodle and prepare it for another system. The pipeline has to resolve related records while handling repeated runs and growing batches.'],
      ['My contribution', 'I worked on a Node.js and PostgreSQL extraction flow that checked existing records, resolved file URLs, looked up parent posts, and prepared bulk inserts into an assessment dataset.'],
      ['The decisions under discussion', 'The initial per-post sequence made database round trips an important scaling question. Our work examined batching, bulk inserts, and how to retain course and academic-period context as the extraction grew.'],
      ['Scope', 'This case describes the implementation and scaling work discussed for the graded-discussion pipeline. Batch size was a scaling question rather than a demonstrated throughput result.']
    ],
    status: 'Implementation and scaling investigation. No unverified throughput or production completion claim.'
  },
  auth: {
    category: 'GO / API INTEGRATION',
    title: 'One entry point. Two identity systems.',
    intro: 'The external e-learning API needed to bridge Moodle authentication and its own application session.',
    sections: [
      ['The challenge', 'Accept a login request, authenticate it through the Moodle token endpoint, associate it with the local integration user, and return an application token.'],
      ['My contribution', 'I worked on a Go service using Gin and pgxpool, with Moodle authentication, PostgreSQL user lookup and creation, environment-based configuration, and JWT issuance.'],
      ['The integration boundary', 'The design separated application sessions from the learning-platform integration. I also worked through request contexts and shared database-pool lifecycle management.'],
      ['Scope', 'This describes the authentication integration developed in the API project. It is not a claim that the entire service has undergone a security audit or production rollout.']
    ],
    status: 'Backend implementation work. Credentials, tokens, and private service configuration are excluded.'
  },
  consent: {
    category: 'CONCURRENCY / DATA INTEGRITY',
    title: 'Correctness when requests overlap.',
    intro: 'Concurrent consent requests need consistent application behavior and sound database integrity.',
    sections: [
      ['The challenge', 'Reason about overlapping consent writes in a Moodle feature and verify the database integrity rules that support them.'],
      ['My contribution', 'I worked through operation-scoped locking, appropriate database constraints, and PostgreSQL sequence diagnostics.'],
      ['The important distinction', 'A scoped lock coordinates cooperating writers for the same operation. A sequence diagnostic addresses ID generation. Neither should be treated as a substitute for the correct database constraints.'],
      ['Scope', 'This case captures the concurrency design and database-integrity investigation for the consent feature.']
    ],
    status: 'Concurrency design and database-integrity investigation.'
  },
  performance: {
    category: 'PERFORMANCE / OPERATIONS',
    title: 'Finding the bottleneck underneath.',
    intro: 'A slow system can be limited by a query, worker behavior, memory pressure, or a queue. Choosing a fix starts with distinguishing those causes.',
    sections: [
      ['The investigations', 'The investigations covered PostgreSQL execution plans, worker allocation, cache behavior, and queue pressure.'],
      ['My contribution', 'I investigated query plans and indexing options, discussed batch sizes and worker concurrency, and examined cache and queue symptoms to understand where service behavior was coming from.'],
      ['The engineering decisions', 'Increasing the number of workers is a hypothesis to test against database capacity and downstream limits. A high cache-hit ratio also needs to be read alongside memory failures and the workload it serves.'],
      ['Scope', 'These are related operational investigations across services, not one benchmark or a single optimization project. Proposed index and concurrency changes are not presented as measured performance gains.']
    ],
    status: 'Selected debugging and performance investigations. No invented before-and-after benchmark.'
  },
  analytics: {
    category: 'DATA ENGINEERING / ANALYTICS',
    title: 'Making learning data useful.',
    intro: 'Moodle captures a lot of activity. Turning that activity into useful reporting means deciding what each metric represents, where it comes from, and how to keep it current.',
    sections: [
      ['The challenge', 'Operational learning data and reporting have different needs. Tutor analytics must bring together activity and academic context without making every dashboard request repeat expensive work against the learning platform.'],
      ['My contribution', 'I worked on a reporting pipeline using PostgreSQL source data, Python processing, ClickHouse analytics, and Metabase dashboards. The work included incremental synchronization, local aggregates, and investigating the queries behind tutor and faculty reporting.'],
      ['The engineering decisions', 'Keep reporting work separate from the operational source. Make synchronization repeatable, and make metric definitions explicit before optimizing the query. A fast answer is useful only when it answers the right question.'],
      ['What the checks showed', 'I checked dataset consistency and representative query behavior while developing the reporting flow. The public case study focuses on the approach rather than internal record counts or benchmark figures.']
    ],
    status: 'Institutional analytics contribution; internal datasets and performance figures are omitted.'
  },
  ai: {
    category: 'BACKEND / AI ORCHESTRATION',
    title: 'AI that fits the learning workflow.',
    intro: 'An assessment model is one part of the system. The integration also needs to know which work to evaluate, how instructions are inherited, and how results make their way back into Moodle.',
    sections: [
      ['The challenge', 'Connect student submissions to AI evaluation while keeping job execution, rating, and feedback consistent. Retries and repeated events must not create duplicate work or publish the wrong result.'],
      ['My contribution', 'I worked across Moodle PHP, Node.js, Go, and PostgreSQL integration points: event-driven submission handling, evaluation jobs, inherited prompts, and reconciling results with the learning workflow.'],
      ['The engineering decisions', 'Treat evaluation as a job with durable state. Use idempotent processing so a retry can be safe. Keep grading and feedback identities separate, and make configuration and publishing explicit parts of the workflow.'],
      ['Validation and scope', 'The newer integration was validated end to end locally. That establishes a working local flow, with production rollout and operational behavior remaining separate questions.']
    ],
    status: 'Local end-to-end validation. This case study does not claim the newer integration has been deployed to production.'
  },
  records: {
    category: 'BACKEND / SYSTEM INTEGRATION',
    title: 'The services behind student life.',
    intro: 'Student systems connect many kinds of work: academic records, account workflows, supporting services, and notifications. Much of my contribution happens in the connections between them.',
    sections: [
      ['The challenge', 'Deliver backend features while reasoning about service boundaries, data access, and asynchronous work. Each integration has to fit the existing platform and remain understandable when something fails.'],
      ['My contribution', 'I contributed backend features and architecture discussions using NestJS, TypeScript, GraphQL, PostgreSQL, Redis, and RabbitMQ. My work included connecting supporting services, notification workflows, debugging, and evaluating implementation choices.'],
      ['The engineering decisions', 'Use asynchronous messaging when work can be decoupled. Apply caching to a specific read problem. Keep API responsibilities clear, and choose the simplest design that still handles the real operational constraints.'],
      ['Working as part of a platform team', 'This is shared institutional work. The case study describes my backend and integration contributions, rather than claiming ownership of the entire student platform.']
    ],
    status: 'Team contribution at Universitas Terbuka. The illustration is a conceptual view of supporting services, not a production infrastructure map.'
  },
  communication: {
    category: 'INTEGRATION / COMMUNICATION ANALYTICS',
    title: 'Connecting conversations, carefully.',
    intro: 'Comparing classroom communication across systems is a data integrity problem before it is a dashboard problem. The origin and confidence of a timestamp matter as much as the message count.',
    sections: [
      ['The challenge', 'Recover Moodle message history and reconcile communication data across Moodle and WhatsApp without losing the distinction between a known source timestamp and one reconstructed from other evidence.'],
      ['My contribution', 'I worked on message-history recovery, reconciliation, and provenance metadata with Node.js, PostgreSQL, and a Nuxt interface. The work preserved evidence about where timestamps came from and how confidently they could be interpreted.'],
      ['The engineering decisions', 'Carry source and confidence metadata with the data. Preserve uncertainty instead of silently converting it into a precise-looking time. Make backfills and comparison logic inspectable.'],
      ['Progress and scope', 'The documented provenance backfill was completed. The broader communication integration is described at feature-branch scope; that completion does not imply a production rollout of every related feature.']
    ],
    status: 'Feature-branch work with a completed provenance backfill. No student messages or private institutional data are included here.'
  },
  'note-data': {
    category: 'ENGINEERING NOTE / DATA SYSTEMS',
    title: 'Your dashboard is only as good as its definitions.',
    intro: 'A number can be perfectly calculated and still answer the wrong question.',
    sections: [
      ['Start with the meaning', 'Before optimizing a report, define what counts as activity, which academic period it belongs to, and which people belong in the denominator. A join can change a metric as easily as a formula can.'],
      ['Keep the evidence', 'Record source timestamps, synchronization state, and confidence when values have been reconstructed. A reader should be able to distinguish an observed fact from an inferred value.'],
      ['Then make it fast', 'Use aggregates and an analytics store when they fit the access pattern. Check performance against a stated dataset and query, and keep those conditions beside the measurement.']
    ]
  },
  'note-jobs': {
    category: 'ENGINEERING NOTE / RELIABILITY',
    title: 'A job should survive more than the happy path.',
    intro: 'The interesting question is often what happens when a worker stops halfway through.',
    sections: [
      ['Persist the work', 'When the work matters, represent it with durable state. An event can wake a worker, but the pending job should still exist if the notification is missed.'],
      ['Make claiming deliberate', 'Database-backed workers need a way to claim different jobs without processing the same row at once. Transactional claiming with FOR UPDATE SKIP LOCKED can fit this pattern, with recovery designed around the actual transaction and external-call boundaries.'],
      ['Make retries safe', 'A crash can happen after an external service succeeds and before the local status is updated. Idempotency needs to cover that gap. Track attempts and outcomes so failed work can be inspected and recovered.']
    ]
  },
  'note-architecture': {
    category: 'ENGINEERING NOTE / ARCHITECTURE',
    title: 'The simplest system still needs the right boundaries.',
    intro: 'The point of a boundary is to make responsibility clear, not to multiply services.',
    sections: [
      ['Follow the constraint', 'Separate reporting from an operational database when workload makes that separation useful. Introduce a queue when work should outlive the request. Start with the concrete reason for each component.'],
      ['Ask what can go wrong', 'What happens when a source is unavailable, a message arrives twice, or a process restarts? These questions often matter more than choosing the most fashionable architecture.'],
      ['Keep it understandable', 'An architecture should help the next person investigate a failure. Clear ownership, explicit data flow, and visible state are usually more valuable than another layer of abstraction.']
    ]
  }
};

const dialog = document.getElementById('case-dialog');
const content = document.getElementById('case-content');
let opener;

document.querySelectorAll('[data-case]').forEach(button => {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    const study = cases[button.dataset.case];
    if (!study) return;
    opener = button;
    content.replaceChildren();
    const category = document.createElement('p');
    category.className = 'eyebrow';
    category.textContent = study.category;
    const title = document.createElement('h2');
    title.id = 'case-title';
    title.textContent = study.title;
    title.tabIndex = -1;
    const intro = document.createElement('p');
    intro.className = 'case-lead';
    intro.textContent = study.intro;
    content.append(category, title, intro);
    study.sections.forEach(([heading, body]) => {
      const sectionTitle = document.createElement('h3');
      sectionTitle.textContent = heading;
      const paragraph = document.createElement('p');
      paragraph.textContent = body;
      content.append(sectionTitle, paragraph);
    });
    if (study.status) {
      const status = document.createElement('div');
      status.className = 'case-status';
      status.textContent = study.status;
      content.append(status);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  });
});

document.querySelectorAll('.dialog-close, .dialog-done').forEach(button => {
  button.addEventListener('click', () => dialog.close());
});
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let count = 0;
    document.querySelectorAll('[data-filter]').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.project').forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
      if (!project.hidden) count++;
    });
    document.getElementById('filter-status').textContent = `Showing ${count} work entries. ${button.textContent.trim()}.`;
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  const expanded = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(expanded));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuToggle.focus();
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
