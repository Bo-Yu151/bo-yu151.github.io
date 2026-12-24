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
  position: 'Research Assistant Intern · Project Lead, On-Chain Tracing Agent',
  dates: 'Dec 2025 - Present',
  details: [
    ['Fund tracing', 'Reproduced XBlockFlow and found that a transfer below the cutoff could hide an entire chain of transactions. Proposed a multi-branch investigation agent and led its design, development and evaluation.'],
    ['Agent design', 'Separated fund tracing from account screening. An LLM uses the latest transaction records to decide which accounts to investigate next. The agent can follow funds through a low-risk account without flagging it as suspicious.'],
    ['Model training and deployment', 'Helped build research datasets and train models. Deployed a local inference service with vLLM.'],
    ['Results', 'The multi-branch agent outperformed the single-path baseline at identifying suspicious accounts on both development sets. Paper submitted for review.']
  ]
}

const copy = {
  xblockflow: {
    name: 'A Multi-Branch Fund Tracing Agent for On-Chain Money Laundering Investigations', tab: 'Fund Tracing',
    summary: 'When funds split across several accounts, should investigators follow the largest payment or the recipient who moved the money on immediately? I built an agent that tests both leads in separate branches from the same starting addresses. It returns a shortlist of suspicious accounts with the transfer paths behind each lead.',
    details: [
      ['A common representation for tracing algorithms', 'I defined common inputs and outputs for looking up transfers, allocating funds and filtering payments. Haircut and Poison can then share a workflow. Only the allocation rule changes. Haircut splits the traced amount in proportion to the outgoing payments. Poison counts each outgoing payment in full.'],
      ['Adapting the workflow to execution feedback', 'After each hop, the agent counts the new addresses. If the remaining budget is tight, it tests filters based on the fraction of funds forwarded, the share allocated to each payment and the time held. It compares how many addresses and how much money each filter retains before choosing the next step.'],
      ['Correcting a strategy without labels', 'Investigators do not know in advance which accounts are suspicious. The agent tests a proposed rule change on a separate branch and compares the actual shortlist size with its estimate. If the list is empty or still too long, it tries an alternative. If neither works, it keeps the original branch for review.']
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
    name: 'Shepherd', title: 'An AI teammate for real-time strategy and tactical simulation',
    summary: 'I built Shepherd, an AI teammate for Red Alert 2, with RA2WEB and Chrono Divide. Players can describe a strategy by text or voice, map it out on a tactics board and test it in accelerated simulations. During a match, Shepherd revises and runs tactical scripts as the battle changes or players give new orders to build, move or attack. Afterward, it uses the replay to review key decisions and assess the strategy.',
    details: [
      ['Compiling instructions', '“Once the barracks are ready, train two dogs and scout in different directions” specifies a trigger, production order, count and division of work. I check each change to the tactics board against the original instruction. Executable rules yield a short summary of the opening, attack and defense. The preview highlights each step as it happens.'],
      ['Writing and revising scripts', 'One order was to send the three tanks closest to an approaching enemy to defend the base. The first script sent none. Shepherd used feedback from isolated QuickJS tests to revise and retest the code. In a live match, the revised script dispatched three tanks and released them once the threat passed.'],
      ['Simulation and replay', 'Four headless matches run in parallel. A tactical map shows terrain, unit positions and army strength. Players can compare runs with a skill on and off using the same maps and seeds, then replay each match to find where it first diverged from the plan.'],
      ['Verifying actions', 'Build, train and move commands carry a tactic version and task ID. For a building, I follow the order through the queue, placement and appearance of the building itself. When the player moves a group of tanks manually, the agent yields those units temporarily while the rest continue the plan.'],
      ['Revising a tactic', 'The review places key events and player interventions on a timeline. Players can revisit a late retreat or stalled attack, discuss the cause and edit the tactics board. Each save keeps revisions, simulation scores and match records. Two versions can play directly against each other.']
    ]
  },
  holmes: {
    name: 'Holmes', title: 'Detective Cat · AI research and interactive visual briefings',
    summary: `I built Holmes to explore how an AI agent could combine visuals, text and speech and let people ask questions about what they see.

Holmes researches people, events and financial topics in stages. It presents the findings in narrated briefings, moving the camera to the evidence as it speaks. Viewers can click any card to ask a follow-up question.

A structured script drives reusable components that lay out cards, guide the camera and sync captions with speech. Holmes can cover a new topic without regenerating the page or animation code.`,
    details: [
      ['Reusable scenes', 'The model returns a JSON storyboard linking each passage to a card. I built reusable components for layout, camera movement and highlights, saving the tokens it would take to generate page and animation code for every brief.'],
      ['Follow-up questions', 'During a briefing on Steve Jobs, select Steve Wozniak’s card and ask “What’s the source for that?” Excerpts and links appear beside the card. If the dossier lacks an answer, readers can start a new search with the selected person and question.'],
      ['Search planning', 'The planner divides the investigation into stages. Text and image searches run in parallel. The agent asks for clarification when names are ambiguous and flags gaps when evidence is too sparse for a brief.'],
      ['Checking sources', 'Reports of similar incidents in one city on the same day can get mixed together. CaseGuard checks individual claims against summaries of the cited pages and keeps only those about the event under investigation.'],
      ['Grouping market news', 'I combined Twelve Data prices, SEC EDGAR filings and SerpAPI news. Hierarchical clustering groups reports by headline similarity and time so readers can compare coverage of the same event alongside price changes and filings.']
    ]
  },
  'subconscious-ai': {
    name: 'Subconscious AI', tab: 'Memory', title: 'How agents recover after a loss',
    homeSummary: 'Once bitten, twice shy. After one devastating raid, will an AI defend against every opening that looks familiar? Between games, I let the agent “dream” by comparing the defeat with similar openings that ended safely. Can it learn to spot a real raid without jumping at every false alarm?',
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
    ward: {
      sections: 'Word Auction sections', game: 'The game', tab: 'WARD · Security agent',
      summary: 'Two Chinese words for wallpaper once received different bids. “墙纸” was valued at 50 and “壁纸” at 100. That discrepancy led me to build WARD, the Word Auction Risk Detector. Maintainers can ask where a price came from, which other entries a change would affect and what went wrong during a match.',
      details: [
        ['Explaining a price', 'WARD looks for likely synonyms with large price gaps in the same category and sends them for model review. Maintainers can compare the original quote, the current unit of sale and related entries to see whether the terms refer to the same item.'],
        ['Following up in context', 'After “Which words need attention?”, a maintainer can ask “What happened to the first one?” and “What else would change?” WARD follows the original list and identifies other terms that share a price. It flags when the records cannot establish how many players are affected.'],
        ['Tracking incidents', 'WARD records slow responses, rate limits and failed match settlements, including successful retries. Ask “Has the second alert cleared?” and it looks up the original event, checks its latest status and distinguishes recovery from any action taken.'],
        ['Automatic safeguards', 'Repeated failed logins can briefly pause access to the training area for that source while games continue. If model errors spike or spending reaches the budget, WARD suspends its own model calls and keeps local queries and rule checks available.'],
        ['Keeping a decision history', 'Maintainers can save their reasoning and revisit earlier decisions by item. Chat is read-only and a note leaves the price unchanged. A price change still requires human review and publication.']
      ]
    },
    name: 'Word Auction', title: 'Multiplayer word chains with AI pricing',
    summary: 'Players link items by sound and compete for the highest total valuation from DeepSeek. The game supports solo play, shared screens and private rooms for two to eight. I built WARD to monitor pricing and service alerts.',
    details: [
      ['Checking valuations', 'I validate the item, category and price, then check banned words against the rules for that match. Incomplete or contradictory responses never enter the score.'],
      ['WARD security agent', 'Two words for wallpaper received bids of 50 and 100. I built WARD to flag price gaps between synonyms, explain valuations and preserve review decisions. It tracks failed settlements, limits repeated login attempts and pauses its own model calls when spending reaches the budget.'],
      ['Preventing duplicates', 'I bind submissions to a seat and game revision. Retries return the original ruling. Changing the word or action requires a new ID. Results count once per game ID.'],
      ['Recovering a room', 'Snapshots preserve seats, rules, receipts and results. After reconnecting, players keep completed valuations. An interrupted call keeps its failure receipt and requires a fresh submission ID.'],
      ['Inference costs', 'ModelGuard caps concurrency, queue length, call rate and daily tokens. Rooms share cached prices. I attribute each shared call to the match that initiated it. I log tokens, latency and cache hits per match.']
    ]
  },
  muse: {
    name: 'Muse', title: 'AI music selection and a 3D record player',
    summary: 'I built Muse to explore how AI could turn an everyday remark into music that fits the moment. The plug-in lets listeners describe what they want to hear in any language. They can request a track like “Huo Li Quan Kai,” ask for Leehom Wang or simply say “I’m exhausted.” Muse picks up on their mood and builds a playlist around it. It can also chat and explain the basics of music theory. Once the music is chosen, the agent sends the queue to the 3D record player, which automatically retrieves and changes records.',
    details: [
      ['Conversation context', 'Muse uses the recent conversation, current track and active filters to tell a new request from a refinement. Follow-ups update only the preferences mentioned. Pause and resume run locally.'],
      ['Recognizing versions', 'I combined NetEase Cloud Music playlists, Bilibili favorites and local audio under shared track IDs. Cached artist, genre and style tags support retrieval. Separating originals, covers, live takes, clips and tutorials helps preserve the requested recording and filter out unrelated videos.'],
      ['Ranking and fallback', 'The local ranker records matches on title, artist, mood, activity and genre. It downweights recent plays and spaces out songs by the same artist. When a query is too narrow, Muse keeps the named artist or song, relaxes other filters first and flags that change in the interface.'],
      ['Handling records', 'Track IDs locate records on a three.js carousel. One arm loads the first record while another sorts the rest. Audio runs independently, so a rapid skip changes the music immediately and the arm catches up.']
    ]
  }
}

export const projects = originals.map(({ id, stack, playUrl, details }) => {
  const translation = copy[id]
  if (translation?.details.length !== details.length) throw Error('Incomplete translation for ' + id)
  return { id, stack, playUrl, ...translation }
})
