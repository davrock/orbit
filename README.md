English | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Español](README.es.md) | [Polski](README.pl.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [中文](README.zh.md) | [日本語](README.ja.md) | [हिन्दी](README.hi.md)

# 🛸 ORBIT - Orchestrated Robotic Build & Integration Toolkit

AI-powered autonomous software development with self-improvement, smart model selection, and best practices enforcement.

> "Houston, we have liftoff!" 🚀

**Now powered by TypeScript for better reliability and type safety!**

Core missions run through the GitHub Copilot CLI, which must be installed and authenticated. Use `--dry-run` to preview a workflow without starting Copilot or editing source files; the run may still record state under `.orbit/`.

📚 **[Interactive Documentation](docs/index.html)** - Try ORBIT commands in the browser playground!

## Quick Start

Requirements: Node.js 20+ and the GitHub Copilot CLI installed and authenticated.

### Install

```bash
# Option 1: npm (any platform)
npm install -g @davrock/orbit

# Option 2: From source (Unix/macOS)
git clone https://github.com/davrock/orbit.git && cd orbit && ./install.sh

# Option 3: From source (Windows PowerShell)
git clone https://github.com/davrock/orbit.git; cd orbit; .\install.ps1
```

### Use

```bash
# Initialize a new project once
orbit init

# Full feature workflow
orbit launch "add user authentication"

# Bug fix (uses cheaper models)
orbit repair "fix login crash"

# Self-improvement loop (processes queue first)
orbit evolve

# Check detected configuration
orbit config
```

For a new project, run `orbit init` once before the first mission. It creates `.orbit/` project state, adds ORBIT instructions to `.github/copilot-instructions.md`, and adds `orbit:*` npm shortcuts when the project has a `package.json`.

## 🚀 Missions (Workflows)

| Mission | Phases | Use Case |
|---------|--------|----------|
| `launch` | plan → implement → test → review | New features |
| `repair` | debug → implement → test | Bug fixes |
| `warp` | implement | Quick changes |
| `mayday` | debug → implement | Hotfixes |
| `preflight` | test → implement → test → review | TDD workflow |
| `shields-up` | plan → implement → security → test → review | Security-sensitive |
| `dock` | plan → implement → test → document | API development |
| `transmit` | implement → review | Documentation |
| `apollo` | all phases | Comprehensive |
| `ralph` | implement → test → review | **Persistent mode** (never gives up) |
| `plan` | interview → requirements | **Requirements gathering** (planning interview) |
| `ultrawork` | plan → implement → review | **Parallel execution** (independent subtasks) |
| `swarm` | plan → implement → review | **Coordinated parallel** (with dependencies) |
| `pipeline` | plan → implement → test → review | **Sequential stages** (handoffs between stages) |

These are the configured execution phases. ORBIT includes commit and push instructions in the final phase rather than displaying a separate `commit` phase.

```bash
orbit missions  # List all
```

### 🎤 Plan Mode - Interactive Requirements Gathering

The `plan` command conducts an interactive planning interview to gather detailed requirements before execution:

```bash
# Standalone requirements gathering
orbit plan "add shopping cart feature"

# Use with any mission via --plan flag
orbit launch --plan "add user authentication"
orbit warp --plan "refactor database layer"
```

**How it works:**
- **AI-Generated Questions**: Generates 5-7 clarifying questions based on your task
- **Interactive Interview**: Asks questions via Copilot CLI interaction
- **Smart Synthesis**: Creates detailed requirements specification from answers
- **Automatic Integration**: Requirements flow to crew members during execution
- **Saves Specification**: Stores gathered requirements in `.orbit/state/plan_requirements.json`

**Perfect for:**
- Features with unclear or incomplete requirements
- Complex tasks needing detailed specification
- Gathering acceptance criteria before implementation
- Ensuring alignment on technical approach

**What gets captured:**
- Detailed requirements (comprehensive description)
- Technical approach (recommended implementation)
- Acceptance criteria (testable success conditions)
- User interview Q&A (for context)

### 🔄 Ralph Mode - Persistence That Never Gives Up

The `ralph` mission is a special persistence mode that won't give up until the task is verified complete:

```bash
orbit ralph "implement complex feature"
orbit ralph --max-attempts 15 "difficult refactor"
```

**How it works:**
- **Automatic Retry**: Retries failed phases up to 10 times (configurable)
- **Smart Escalation**: Escalates model tier (fast → standard → premium) after 2 attempts
- **Crew Rotation**: Switches crew member after 4 attempts for fresh perspective
- **Approach Variation**: Tries different implementation strategies every 3 attempts
- **Verification**: Validates each phase completion before moving forward
- **Progress Tracking**: Shows attempt count, escalation level, and errors

**Perfect for:**
- Complex features that might need multiple approaches
- Difficult bugs that require persistence
- Tasks where you want guaranteed completion
- Learning from different implementation strategies

### ⚡ Parallel Execution Modes

ORBIT offers two modes for parallel task execution:

#### 🚀 Ultrawork Mode - Independent Parallel Tasks

Distributes independent subtasks across concurrent sessions:

```bash
orbit ultrawork "refactor codebase with multiple independent modules"
orbit ultrawork --concurrency 6 "optimize performance across components"
```

**How it works:**
- Breaks task into 3-8 independent subtasks
- Executes subtasks in parallel batches (respects max concurrency)
- Each subtask runs completely independently
- Best for tasks where subtasks don't depend on each other

#### 🐝 Swarm Mode - Coordinated Parallel Execution

Intelligent task distribution with dependency awareness:

```bash
orbit swarm "implement user authentication system"
orbit swarm --concurrency 4 "build API with database and tests"
orbit swarm --no-coordination "simple parallel tasks"
```

**How it works:**
- Analyzes task and creates dependency graph
- Executes tasks in waves based on dependencies
- Tasks within a wave run in parallel
- Dependent tasks wait for prerequisites to complete
- Shares context between dependent tasks (coordination)
- Detects and prevents dependency deadlocks

**Perfect for:**
- Complex features with natural task dependencies
- Multi-component systems (backend + frontend + tests)
- When task order matters but some work can parallelize
- Maximum efficiency with intelligent coordination

**Ultrawork vs Swarm:**
- **Ultrawork**: Simple parallelization, all tasks independent, faster planning
- **Swarm**: Smart coordination, respects dependencies, better for complex work

#### 🔀 Pipeline Mode - Sequential Multi-Stage Processing

Sequential execution with explicit handoffs between stages:

```bash
orbit pipeline "implement data processing system"
orbit pipeline --premium "complex refactoring with multiple stages"
orbit pipeline --ecomode "step-by-step feature implementation"
```

**How it works:**
- Breaks task into 3-7 sequential stages
- Each stage completes before next begins
- Stages hand off context to the next stage
- Different crews can handle different stages
- Clear progression from setup → implementation → testing → review
- Each stage receives output from previous stage

**Perfect for:**
- Complex features that need step-by-step execution
- When order matters and stages build on each other
- Multi-phase implementations (setup → core → testing)
- Learning-intensive tasks where each stage informs the next
- Clear separation of concerns across stages

**Pipeline vs Swarm vs Ultrawork:**
- **Pipeline**: Sequential handoffs, stages build on each other, clear progression
- **Swarm**: Parallel waves with dependencies, coordinated execution
- **Ultrawork**: Pure parallel execution, all tasks independent

## 🧠 Smart Model Selection

Auto-selects optimal LLM model per task to save tokens:

| Tier | Icon | Cost | Use Case |
|------|------|------|----------|
| `premium` | 🔥 | 3x | Architecture, security, complex debugging |
| `standard` | ⚡ | 1x | General development, tests, reviews |
| `fast` | 💨 | 0.5x | Docs, formatting, simple fixes |
| `ecomode` | 🌱 | 0.6x | **Budget-conscious** (30-50% savings, uses fast/standard mix) |

```bash
orbit launch --premium "security audit"  # Force premium
orbit transmit --economy "update README" # Force fast
orbit launch --ecomode "add feature"     # Budget-conscious mode
orbit fuel                               # View token usage
```

**Ecomode:** Aggressively uses fast models for reviews, tests, planning, and docs, while keeping standard for implementation and critical security tasks. Perfect for cost-conscious development.

Auto-escalation: If a task fails with standard model, retries with premium.

## 🤖 AI Provider Integration

Optional cross-validation and consistency checks using multiple AI providers:

```bash
# Set up external providers (optional)
export GEMINI_API_KEY="your-key"
export OPENAI_API_KEY="your-key"
export ANTHROPIC_API_KEY="your-key"

# Enable cross-validation across providers
orbit launch "implement payment API" --cross-validate

# Enable design consistency checks
orbit warp "add new component" --consistency-check

# Use both for critical changes
orbit launch "security fix" --cross-validate --consistency-check --premium
```

**Features:**
- 🔍 **Cross-validation**: Validate changes across multiple AI models (Gemini, Codex, Claude)
- 📐 **Design consistency**: Check new code against existing patterns
- 🎯 **Consensus building**: Calculate agreement rates across providers
- 🛡️ **Quality assurance**: Catch issues that a single AI might miss

**When to use:**
- Security-critical implementations
- Complex architectural changes
- Production-ready features
- Team collaboration projects

See [AI Provider Integration docs](./docs/AI_PROVIDER_INTEGRATION.md) for detailed configuration and usage.

## 📚 Best Practices

All crew members use the standards file shipped with ORBIT at `dist/config/best-practices.yaml`:
- Coding standards (TypeScript, Python, JavaScript)
- Testing patterns (arrange-act-assert, naming)
- Security guidelines (OWASP, input validation)
- Documentation conventions
- Git commit standards

## 🧑‍🚀 Crew (Agents)

| Crew | Role | Model |
|------|------|-------|
| `commander` | System architect | 🔥 premium |
| `pilot` | Implementer | ⚡ standard |
| `engineer` | Bug detective | 🔥 premium |
| `navigator` | Code reviewer | ⚡ standard |
| `specialist` | QA hero | ⚡ standard |
| `security-officer` | Security ninja | 🔥 premium |
| `propulsion` | Performance | ⚡ standard |
| `comms` | Documentation | 💨 fast |
| `ground-control` | DevOps | ⚡ standard |
| `mission-planner` | Planner | ⚡ standard |
| `hal` | Self-improve | ⚡ standard |

```bash
orbit crews
orbit launch --crew security-officer "add auth"
```

## 🧬 Self-Improvement Loop

Priority order: **Queue → GitHub Issues → Self-Improve**

```bash
orbit evolve              # Run until stopped
orbit evolve --once       # Single cycle
orbit evolve --turbo      # Fast mode (30s delay)
orbit evolve --max 50     # Limit cycles
orbit status              # Show history
orbit reset               # Reset failsafe counters
```

### Cargo Manifest (Task Queue)

```bash
# Add tasks
orbit cargo-add "Add user authentication" --priority high
orbit cargo-add "Add dark mode toggle"

# View queue
orbit cargo

# Process all
orbit cargo-run
```

### Ground Control Failsafes 🚨

Prevents infinite loops:
- ✓ Max 3 consecutive failures → cooldown
- ✓ Max 5 no-progress cycles → abort mission
- ✓ Detects repetitive improvements → variety required
- ✓ Space quotes ("Houston, we have a problem!")

## 📋 Implementation Planning

Generate detailed plans and GitHub issues:

```bash
# Create a flight plan for a feature
orbit flight-plan new "Add OAuth2 authentication"

# Deeper analysis
orbit flight-plan new "Refactor database layer" --depth 3

# List all plans
orbit flight-plan list

# View a specific plan
orbit flight-plan show plan-001

# Generate GitHub issues from a plan
orbit flight-plan issues plan-001
```

### Plan Depth Levels

| Depth | Description |
|-------|-------------|
| 1 | Quick: 3-5 high-level tasks |
| 2 | Standard: 8-12 tasks with decisions (default) |
| 3 | Detailed: 15+ tasks, architecture, risks, testing |

## Files

```
orbit/
├── src/                 # TypeScript source
│   ├── cli/             # CLI commands
│   ├── core/            # Types, detection, state
│   ├── workflows/       # Mission control, launch sequence, etc.
│   └── utils/           # Output, git, exec utilities
├── dist/                # Compiled JavaScript
├── .orbit/              # Per-project state created by `orbit init`
│   ├── cargo_manifest.txt
│   ├── plans/
│   ├── skills/
│   ├── state/
│   └── metrics.json
├── docs/                # Interactive playground and guides
├── package.json
├── tsconfig.json
├── QUICKSTART.md
└── README.md
```

## Development

```bash
# Development mode (uses tsx)
npm run dev -- launch "task"

# Build TypeScript
npm run build

# Type check
npm run typecheck

# Link globally
npm link
```

## 💖 Support & Contribute

### Sponsor

If ORBIT saves you time and boosts your productivity, consider sponsoring:

- ⭐ **Star this repo** - it helps others discover ORBIT
- 💰 **GitHub Sponsors** - [Sponsor @davrock](https://github.com/sponsors/davrock)
- ☕ **Buy me a coffee** - Support continued development

### Contribute

Contributions welcome! Here's how:

```bash
# Fork and clone
git clone https://github.com/your-username/orbit.git
cd orbit

# Install dependencies
npm install

# Make your changes
npm run dev -- launch "your improvement"

# Build and test
npm run build
npm run typecheck

# Submit PR
git push origin feature/your-improvement
```

**Ways to contribute:**
- 🐛 Report bugs and issues
- 💡 Suggest new features or missions
- 📚 Improve documentation
- 🧪 Add tests and improve coverage
- 🌍 Add translations
- 🎨 Enhance UI/UX

See the [documentation index](docs/README.md) for available guides.

## License

MIT
