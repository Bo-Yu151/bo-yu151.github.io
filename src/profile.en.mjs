import { profile as base, projects as originals } from './profile.mjs'

export const profile = {
  ...base,
  name: base.english,
  headline: 'LLM agent harnesses, environments, evaluation and memory',
  greetings: [
    [['plain', "Hi, I'm "], ['keyword', 'Bo Yu'], ['plain', '.']],
    [['plain', 'I build '], ['function', 'AI agents'], ['plain', ' and use them '], ['string', 'every day'], ['plain', '.']],
    [['plain', 'I study AI at '], ['keyword', 'Monash University'], ['plain', '.']],
    [['plain', 'Can I '], ['function', 'step in'], ['plain', ' without '], ['string', 'starting over'], ['plain', '?']]
  ],
  intro: [
    ['As a user', 'I work with coding agents every day. When I was deciding how to present my projects, I had an agent build three layouts for this site so I could try each one.'],
    ['As a builder', 'I design agents around the moments when I want to step in. My desktop assistant lets me revise one task while the others keep running. In a strategy game, I can take over one squad and leave the rest to my AI teammate.']
  ],
  tags: ['Agent runtimes', 'Multimodal interaction', 'Interactive environments', 'Trajectory evaluation', 'Memory and adaptation'],
  skills: [
    ['Agent runtimes', 'Built a Windows voice agent with DeepSeek Harness and MCP. One scheduler routes speech, runs concurrent tasks, coordinates desktop access and tracks approvals. Users can revise or cancel individual tasks and save reusable skills.'],
    ['Interactive evaluation', 'Compiled natural-language tactics into engine commands with explicit triggers and completion criteria. Linked actions and state snapshots to tactic versions, compared matches with identical seeds and used replays to locate missed orders.'],
    ['Graphs and evidence', 'Used Python, NetworkX and Neo4j to trace transactions and screen accounts across investigation branches. Checked claims against original sources and grouped reports using text embeddings and publication dates.'],
    ['Model experiments', 'Contributed to dataset construction and model training, and served models locally with vLLM. Tested how memory gating, post-match consolidation and rule updates affect risk detection, false alarms and recovery after a loss.']
  ]
}

export const education = [
  ['Monash University', 'Master of Artificial Intelligence', 'Feb 2025 - Dec 2026'],
  ['The University of Manchester', 'Bachelor’s degree in Computer Science', 'Sep 2021 - Jul 2024']
]

export const internship = {
  lab: 'Blockchain Lab, Zhejiang University',
  position: 'Research Assistant Intern · Project Lead, XBlockFlow',
  dates: 'Dec 2025 - Present',
  details: [
    ['Tracing split transfers', 'I worked on blockchain agents, research datasets and model training, and deployed local inference with vLLM. While reproducing XBlockFlow, I found that pruning by a single transfer ratio could lose an intermediary and every subsequent hop when funds split. I proposed and led a multi-branch investigation project, from algorithm design through evaluation. I separated two questions. Can we find the path? Which accounts on it have enough evidence to warrant investigation?'],
    ['Following up on leads', 'An LLM plans account lookups, path sampling and multi-hop traces from the case summary and seed accounts. Each round records observations and keeps a separate list of accounts reached but still unexplored. The executor merges rule-based follow-ups with the model’s suggestions, removes duplicates and validates each action. It stops when it runs out of actions, new evidence or tool calls. The trace shows whether we missed a path or reached an account and later filtered it out.'],
    ['Account-level evaluation', 'I ran each agent five times on 22 cases derived from CryptoFlowBench and 51 from AMLGuard. I computed F1, AUROC, AUPRC and AP per case, macro-averaged within each dataset and reported the mean and standard deviation across runs. On these development sets, macro F1 rose from 0.327 to 0.427 and from 0.468 to 0.527. The multi-branch agent used more tracing calls, so these gains reflect the full system. I also replayed two selection rules on fixed candidate lists to isolate their effects. Paper submitted for review.']
  ]
}

const copy = {
  xblockflow: {
    name: 'XBlockFlow', title: 'Tracing blockchain transactions across multiple leads',
    summary: 'A missed transfer can hide every account downstream. I built an agent that explores a transaction graph along multiple branches, screens accounts using independent detectors and keeps the evidence behind each shortlist.',
    details: [
      ['Reusable traces', 'I implemented layered tracing, per-hop filtering and directed reachability as separate graph operations. Filters combine the share of funds transferred, the recipient’s outgoing activity, holding time and amount. Separating tracing from screening lets me test several vote thresholds on the same paths without querying the graph again.'],
      ['Connecting leads to a case', 'A detector may flag a risky account unrelated to the investigation. Starting with the case seeds, I attach a follow-up trace only if at least one of its starting accounts is already reachable. I revisit pending traces until the reachable set stops growing. This keeps disconnected flows out of the case.'],
      ['Screening accounts', 'An intermediary can carry funds even when it scores low. The agent keeps it in the path during exploration. Seven independent detectors each cast at most one vote per account on the original graph. Branches share those votes and apply their own thresholds, so the final list can omit an address the trace passed through.'],
      ['Consensus and review', 'I calculated pairwise Dice similarity between nonempty shortlists and selected the list with the highest average overlap, retaining its full branch history. Pooling votes by account scored higher on F1 in both development sets, but some decisions required evidence from several branches. I evaluated accuracy and review effort separately.']
    ]
  },
  edith: {
    name: 'Edith', title: 'A voice agent for the Windows desktop',
    summary: 'I built a resident Windows agent on DeepSeek Harness. A single voice interface handles conversation, screen context and tasks across apps. While work runs in the background, users can start another task, add a constraint, ask for progress or stop one job.',
    details: [
      ['When to listen', 'Voice activity detection segments speech, SenseVoice transcribes it locally and CAM++ verifies the speaker. In wake-word-free mode, the last reply and a follow-up window help determine whether speech is meant for Edith. During playback, the runtime checks for its own echo before deciding to interrupt.'],
      ['Routing mixed requests', 'A user can ask for progress and give a new instruction in one breath. FrontDesk reads the transcript, active task summaries and recent dialogue, then splits it into starts, status checks, updates or cancellations. Updates go to the worker by task ID. If that task has finished, Edith opens a new one.'],
      ['Desktop tools', 'I exposed 55 Python MCP tools over stdio for screen reading, windows, input, app control and memory. Edith first looks up controls by name or index in the foreground window’s accessibility tree. Screenshots, magnified regions and the pointer fill in gaps. After acting, it waits for the expected window or control to appear or disappear.'],
      ['Sharing the screen', 'A warm pool supplies independent dsh worker processes. Background jobs run in parallel. A GUI lease keeps sequences of screenshots, mouse actions and keystrokes together until the task ends or the screen goes idle. Users confirm sensitive actions by voice or dialog and can follow the steps in a control panel.'],
      ['Teaching a skill', 'Users can teach a sequence or give a completed task a trigger phrase. The compiler extracts repeatable tool calls, skips observations such as screen reads and rejects absolute coordinates that could misfire after a window moves. The next time it hears the phrase, Edith runs the script and logs the outcome and duration.']
    ]
  },
  shepherd: {
    name: 'Shepherd', title: 'A real-time strategy teammate you can coach',
    summary: 'I built an AI teammate for Red Alert 2 with RA2WEB and Chrono Divide. Players teach a tactic by voice or text in the hangar, preview it on a tactical map and test it in four matches against the computer. They can take over a squad in play and revise the plan from the replay.',
    details: [
      ['Compiling instructions', '“Once the barracks are ready, train two dogs and scout in different directions” specifies a trigger, production order, count and division of work. I check each change to the tactics board against the original instruction. Executable rules yield a short summary of the opening, attack and defense. The preview highlights each step as it happens.'],
      ['Testing new skills', 'When existing tactics cannot express a request, the model writes a skill and runs tests in an isolated QuickJS environment. I log state before and after the trigger and inspect the actions it issued. Paired simulations on the same maps and seeds, with the skill on and off, let players decide whether to adopt it.'],
      ['Four parallel matches', 'The war room runs four headless games and streams terrain, unit positions and army values from each. Players switch between matches on one map driven by the game clock. A post-match check compares instructions with recorded events, and each replay helps locate the first departure from the plan.'],
      ['Verifying actions', 'Build, train and move commands carry a tactic version and task ID. For a building, I follow the order through the queue, placement and appearance of the building itself. When the player moves a group of tanks manually, the agent yields those units temporarily while the rest continue the plan.'],
      ['Revising a tactic', 'The review places key events and player interventions on a timeline. Players can revisit a late retreat or stalled attack, discuss the cause and edit the tactics board. Each save keeps revisions, simulation scores and match records. Two versions can play directly against each other.']
    ]
  },
  holmes: {
    name: 'Holmes', title: 'A research workspace for checking evidence',
    summary: 'I built a research agent for people, events and financial markets. It plans searches, verifies individual claims and turns the resulting evidence into sourced briefs, timelines and interactive cards.',
    details: [
      ['Parallel search', 'The planner identifies the subject and task, then breaks the search into stages. Up to five threads run queries with independent timers and failure handling. FastAPI streams the plan, query status and cited excerpts to the interface. The first image search runs alongside text research and draws on the same image budget as later stages.'],
      ['When to stop', 'A successful search response may contain only “no relevant information found.” I check both the number of useful notes and the volume of evidence. Holmes asks for identifying details when a name is ambiguous. If evidence is sparse, it reports the search scope and gaps, then stops before drafting a brief or cards.'],
      ['Separating similar events', 'Reports of two incidents in one city on the same day can end up in a single note. CaseGuard breaks notes into checkable claims, retrieves summaries from the cited URLs and tests each claim against the question and target event. Only verified claims reach the brief, images and references. Original notes remain available for review.'],
      ['Reading back to the source', 'Each citation retains the search stage, query and source URL. The case stores its plan and execution history. Briefing writes from verified material and Director breaks the narrative into scenes. Readers can pick an event on the timeline and follow its evidence card back to the article that supports it.'],
      ['Grouping market news', 'I combined Twelve Data prices, SEC EDGAR filings and SerpAPI news. Average-linkage clustering uses cosine distance between headline embeddings plus a date penalty. A headline near the cluster center represents each event. Writing its ID back to the evidence preserves the source, time and credibility of reports behind a price move.']
    ]
  },
  'subconscious-ai': {
    name: 'Subconscious AI', tab: 'Memory', title: 'How agents recover after a loss',
    summary: 'After one disastrous raid, an agent may defend heavily in every similar opening. I tested whether gating memories during play and revising them afterward could reduce false alarms and help the agent recover.',
    details: [
      ['Memory gating', 'Changes in state value and prediction error determine how strongly an experience affects the agent. I temporarily isolate high-impact memories and retrieve similar states by cosine similarity. Separate switches control access to the memory and the warning or action limit triggered by a learned rule.'],
      ['Post-match review', 'The agent compares a memory with similar episodes and proposes rules to separate threats from safe states. A reviewer checks threat recall and safe-state recognition against logs. It rejects updates with too few safe examples. Accepted rules reduce the memory’s impact and trigger a review of its isolation.'],
      ['RaidWorld ablation', 'I ran each combination of gating and consolidation 30 times, tracking false alarms, sensitivity d′ and games to recovery. Gating alone raised the false alarm rate from 0.45 to 0.74. The full mechanism showed no statistically significant difference from baseline on either primary measure.'],
      ['Chrono Divide pilot', 'I ran 1,020 matches in Shepherd’s headless environment across five groups with four runs each. The standard opponent launched an early raid in about 57% of games. Sustained defense could be rational. The design could not separate the effect of an earlier loss from repeated attacks.']
    ]
  },
  touditai: {
    name: 'Touditai', title: 'A workspace for job applications',
    summary: 'I built a workspace for tailoring one résumé to several roles. Each edit links back to the job description, the original wording and the version submitted. A browser extension helps fill repeated forms.',
    details: [
      ['Job snapshots', 'I normalized employers, roles, channels and source IDs, merged updates and kept the first saved description. One check of JD.com’s recruitment API returned 236 distinct roles, including 132 graduate positions and 104 internships. Saved requirements, résumés and tasks survive changes to the listing.'],
      ['Checking edits', 'The job description and base résumé feed a structured review prompt. Each suggestion is matched to its source sentence and checked for new numbers. The interface shows the original, proposed edit and supporting requirement together. Unmatched claims are flagged. Approved edits apply only to that role’s draft.'],
      ['Form filling', 'Answer reuse is scoped by data type, employer and role. The extension previews its choices and skips populated, hidden, read-only or ambiguous fields. A page change invalidates the preview. Marking an application as submitted freezes its résumé and answers for later review.'],
      ['Concurrent edits', 'Cloudflare Workers writes an immutable snapshot to R2, then updates the D1 pointer only if the user ID and revision match. If another device has saved a newer draft, the server removes the unused snapshot and returns HTTP 409. The client keeps local edits while fetching the latest version.']
    ]
  },
  'word-auction': {
    name: 'Word Auction', title: 'Multiplayer word chains with AI pricing',
    summary: 'Players link items by sound and compete for the highest total valuation from DeepSeek. The game supports solo play, shared screens and private rooms for two to eight. I built WARD to monitor pricing and service alerts.',
    details: [
      ['Checking valuations', 'I validate the item, category and price, then check banned words against the rules for that match. Incomplete or contradictory responses never enter the score.'],
      ['WARD security agent', 'Two words for wallpaper received prices of 50 and 100. WARD finds synonyms and flags price gaps for model review. A human approves any price change. Refining the criteria cut candidate pairs from 227 to 23 in an offline test on 667 items. WARD also tracks login failures, rate limits and failed settlements. Asked “Has the second alert cleared?”, it checks the original event against the latest records.'],
      ['Preventing duplicates', 'I bind submissions to a seat and game revision. Retries return the original ruling. Changing the word or action requires a new ID. Results count once per game ID.'],
      ['Recovering a room', 'Snapshots preserve seats, rules, receipts and results. After reconnecting, players keep completed valuations. An interrupted call keeps its failure receipt and requires a fresh submission ID.'],
      ['Inference costs', 'ModelGuard caps concurrency, queue length, call rate and daily tokens. Rooms share cached prices. I attribute each shared call to the match that initiated it. I log tokens, latency and cache hits per match.']
    ]
  },
  muse: {
    name: 'Muse', title: 'A voice-controlled 3D record player',
    summary: '“Play something for a late night of coding.” Then, “A little slower, and skip live versions.” Muse turns the conversation into filters, reranks tracks in a personal library and updates the queue.',
    details: [
      ['Following a conversation', 'Recent dialogue, the current track and active filters help distinguish playback commands, a fresh search and a refinement. A follow-up changes only the fields the listener mentions. Starting over resets the filters. Pause and resume run locally without rebuilding the playlist.'],
      ['Recognizing versions', 'I combined NetEase Cloud Music playlists, Bilibili favorites and local audio under shared track IDs. Cached artist, genre and style tags support retrieval. Separating originals, covers, live takes, clips and tutorials helps preserve the requested recording and filter out unrelated videos.'],
      ['Ranking and fallback', 'The local ranker records matches on title, artist, mood, activity and genre. It downweights recent plays and spaces out songs by the same artist. When a query is too narrow, Muse keeps the named artist or song, relaxes other filters first and flags that change in the interface.'],
      ['Handling records', 'Track IDs map the queue to positions in a three.js carousel. One arm places the first record on the turntable while a smaller arm sorts the rest. Audio and animation run independently. Rapid skips change the audio immediately and the arm catches up with the final selection.']
    ]
  }
}

export const projects = originals.map(({ id, stack, playUrl, details }) => {
  const translation = copy[id]
  if (translation?.details.length !== details.length) throw Error('Incomplete translation for ' + id)
  return { id, stack, playUrl, ...translation }
})
