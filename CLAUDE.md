# CLAUDE.md

Working notes for anyone — human or agent — changing this repository. The
[`README.md`](./README.md) says what JiPange is and how to run it; this file
says what will bite you.

## The one rule everything else follows from

**People make money decisions from these numbers.** A wrong figure here is not
a rendering bug, it is somebody putting a year's savings in the wrong rung. So
every rule below prefers *no answer* or *a loud failure* over a plausible one:

- Never invent, estimate, or "reasonably assume" a rate, a tax band, or an
  inflation figure. If the source is unreachable, the correct outcome is a
  refusal that says so — see `scripts/sync-rates.mjs`, whose exit codes are
  `0` updated-or-current, `1` refused, and which leaves the snapshot untouched
  on every failure path.
- Never edit `web/lib/rates-snapshot.json` to make a test pass. It is data,
  and the only things allowed to move it are the sync script and a hand-sync
  that reproduces exactly what the script would have written (see below).
- A figure shown without its date and publisher is how a stale number becomes
  a confident wrong claim. `attribution()`, `inflationAttribution()` and the
  `fallback` flag exist for that and are not optional decoration.

## Where things live

```
web/app/          Next.js App Router. One directory per calculator.
web/lib/          The maths. Pure, no React — correctness lives here.
web/lib/__tests__ Unit tests, beside the code they test.
web/components/   UI. Renders; never computes a number.
web/e2e/          Playwright.
scripts/          Rates sync, the rates doctor, the Netlify build gate.
```

`lib/` computes, `components/` renders. When that blurs, a number gets computed
twice and the two copies drift — and the copy that drifts is never the one that
gets corrected.

**One tool, one page.** The same rule applies to pages. Take-home pay, the
50/25/25 split, the payday router, the tax shield and salary negotiation were
each a page AND a tab of the Salary & Pay Hub (`/tools/salary`), running the same
calculation twice. They are one tool now: the hub is the page, and the five old
addresses (`/tools/take-home-pay`, `budget-split`, `payday-router`, `tax-shield`,
`salary-negotiation`) are permanent redirects in `next.config.mjs` to the matching
tab, `/tools/salary#takehome`, `#allocate`, `#route`, `#shield`, `#negotiate`. The
hub reads the tab from the address (an external store, not an effect) so every
tab is linkable and the back button works. **Link to the `#tab` address, never to
a retired page, and do not recreate those pages**: if a tool is a tab of another,
it does not also get a route. Before adding a calculator, check it is not one
more view of numbers an existing one already produces.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Vitest, from the root |
| `npm run lint` / `--workspace web typecheck` | ESLint / `tsc --noEmit` |
| `npm run build` | Production build |
| `npm run sync:rates` | Refresh the snapshot from the live feed |
| **`npm run doctor`** | **Is anything still refreshing the rates?** |
| **`npm run verify`** | **Everything CI used to run, in one command** (`verify:all` adds e2e) |

Run `npm test` and `npm run lint` before pushing; `npm run build` if you touched
`web/app`.

## Claims about the market are data, not prose

The shape of the T-bill curve changes, and copy that states it is a claim with
an expiry date. This has already gone wrong once: the DhowCSD ladder shipped
the preset hint *"the 364-day rung, which pays most"* for weeks after the
30 July 2026 pricing correction made the 182-day rung the best-paying one — the
app told readers to lock money away for a year to earn less, while the feed in
the same build disagreed.

So: **nothing names a best-paying tenor in prose.** Ask
`bestPayingTenor()` in `web/lib/rates-feed.ts`, which derives it from the
shipped snapshot. `lib/__tests__/tenor-weights.test.ts` scans `components/` and
fails on any line that states it instead.

The guard meant to catch this was itself wrong — `y364 < y91 || y364 > y182`,
with the second operator inverted, so it passed on exactly the case it existed
to catch and only went red when the curve became humped. When you write a
guard, write the property (`y364 < Math.max(y91, y182)`), not a case analysis
of today's data.

## Arithmetic that cannot emit garbage

Every calculator is swept in `web/lib/__tests__/arithmetic-sweep.test.ts`
against the values a number field can actually deliver. The contract is
deliberately weak so it survives rewriting:

> **A finite input may never produce a non-finite output.**

It found **twelve** faults across nine modules, and every one was the same
bug wearing a different file name: `(1 + r)^n` either overflows to Infinity,
or — for a rate at or below −100% — raises a non-positive base to a power and
divides by zero. What came back was Infinity in a shilling figure, or NaN, and
both render.

So the bound is declared once, in `lib/money.ts`, beside `positiveAmount()`
and for the same stated reason — a guard living in twenty-four components is
wrong in at least one of them:

- `MAX_ANNUAL_RATE` / `MIN_ANNUAL_RATE` — 10,000% and −99%, past any
  instrument a Kenyan reader meets
- `isSaneRate(rate)` — bound the inputs
- `finiteOr(value, fallback)` — bound the result too, because a *sane* rate
  over an absurd horizon overflows just as well

**When you add a calculator, add it to the sweep.** Not to the list of things
you meant to do — the sweep is the only thing that drives these functions
directly, and it found three faults in the first thirteen calculators and nine
more in the rest.

**NaN is never allowed. Infinity sometimes is.** Four cases legitimately
answer Infinity — "no monthly amount reaches a target in zero years",
"contributions never catch a target inflating away from them". Those carry an
`infinityMeans` string saying what the sentinel means, so the allowance can be
read and challenged rather than silently granted. An infinite *shilling* figure
is always a fault.

Note what the sweep is NOT. `e2e/hostile-input.spec.ts` zeroes one field at a
time through the UI and found nothing — correctly, within its scope, which it
states plainly. It only tries zero, and it goes through parsers that clamp
first. Neither replaces the other.

## When the rates stop refreshing

`npm run doctor` is the first thing to run. It reads only committed files, so
it works offline and outside CI.

**A four-second workflow failure is not a bad rate.** On 20 August 2026 every
workflow in this repository — the twice-daily sync *and* CI — began failing in
about four seconds, before a single step ran and with no runner assigned. The
cause is now known and is **billing on the GitHub account** — confirmed by the
account owner on 11 September 2026, so it is no longer worth diagnosing.
Nothing in this repository can fix it, and re-running it will not help. The
symptoms downstream were: the snapshot froze at 19 August, four commits landed
on `main` with no CI at all, and the false ladder copy above shipped unnoticed.

Note what did *not* fail: the app's own `isStale()` notice reached readers at
14 days, as designed. The reader-facing honesty layer held; the operational
alarms did not, because all three of them lived inside the thing that died.
That is why `npm run doctor` exists outside it.

**Hand-syncing, when and only when it is safe.** If the workflow cannot run and
the feed is reachable from your machine, run `npm run sync:rates` locally and
commit what it writes. Do not hand-edit values from a screenshot: the commit
message on `78cac88` is the standard — it names the feed's `generatedAt`, every
yield that moved, and the validations re-checked. If you cannot reach the feed,
**leave the snapshot alone**; a twenty-day-old figure that says it is twenty
days old beats a fresh-looking guess.

**When HTTP to the feed is blocked, the feed is still in git.** Mwangaza
publishes from a public repository, and `public/data/rates.json` there is the
same file served at the URL:

```bash
git clone --depth 1 https://github.com/PapaDanico/mwangaza-yield /tmp/my
node scripts/sync-rates.mjs --from /tmp/my/public/data/rates.json
```

`--from` is the script's own documented path, so every validation still runs —
schema, tenors, net-below-gross-above-quote, and the one-day move bound. This
is a git-verified route to the publisher's own bytes, which is if anything
better provenance than an HTTP fetch. It is NOT a licence to hand-edit.

**The frozen `generatedAt` of August–September 2026 is fixed — upstream.**
From 19 August to 26 September Mwangaza stamped its feed with its
pipeline's last run rather than its newest evidence, so our snapshot read 37
days old while the yields in it were current, and readers were shown the
stale notice throughout. Mwangaza fixed the stamp in
PapaDanico/Mwangaza-Yield#312, and #225 here synced the corrected feed
(dated 24 September; it also now carries an additive `pipelineRanAt`).

Two rules came out of it and still stand:

- **Do not re-base `isStale()` onto `auctionDate` to get green.**
  `generatedAt` is the field the publisher vouches for; substituting our own
  freshness signal invents a claim they have not made. We waited five weeks
  for the fix rather than do that, and the stale notice was right to show.
  Being over-cautious about freshness is the safe direction.
- **Check which platform actually serves a domain before explaining an
  outage.** A first pass blamed a blocked Vercel project named
  `mwangaza-yield` (DN Consultancy team, `readyState: BLOCKED`). It is a
  disused duplicate; mwangazayield.org is the Netlify project
  `mwangazayield` (`16fef5cc-…`), and it was publishing normally the whole
  time. A plausible cause assembled from one side of the evidence is the
  precise failure mode the top of this file exists to forbid.

If `npm run doctor` ever reports that divergence again (a stale
`generatedAt` over current `tbills.json`), it is the same class of upstream
bug, and the fix is theirs.

The 403 from `https://mwangazayield.org/data/rates.json` inside an agent
session was a *separate* thing: the egress policy, not the origin. **Re-tested
27 Nov 2026: it is gone.** `mwangazayield.org`, `jipangefinance.org`,
`centralbank.go.ke`, `treasury.go.ke` and `kra.go.ke` all answer 200 from a
session, so the feed can be fetched over HTTP and the live site loaded to check
a deploy. The git route stays as the fallback if the policy closes again;
re-test before relying on either.

## Deploying, while CI is dead

> **Update, 25 December 2026: GitHub Actions runs again.** GitHub Pro was bought on 23 Dec 2026, so runners are assigned: `Build and Test` and the `Sync rates from Mwangaza Yield` schedule run for real (the sync succeeded from 23 Dec and correctly committed nothing when the feed carried no new rates). A red check is now this PR's failure until shown otherwise. Mwangaza's own scheduled refresh briefly committed failed scrapes to its feed on 23-24 Dec; that was reverted upstream (Mwangaza #525) and its schedule can no longer commit. The section below describes Aug-Dec 2026 and is kept for the history.

**Nothing in GitHub Actions runs, because of account billing.** No runner has
been assigned since 20 August 2026; every workflow fails in about three seconds
before a step executes. The account owner confirmed the cause on 11 September
2026: it is a **payment/billing problem on the GitHub account**, not a
repository or workflow fault, and it is being left as it is for now. So do not
debug it, do not rewrite a workflow to work around it, and do not re-run a
failed job — treat CI as absent and verify locally.

How to recognise it rather than re-deriving it, because the checks DO still get
created and reported and so look like real failures. On PR #217 all three
checks went red on push; the job API said why:

```
created_at 09:50:57  completed_at 09:50:59   # two seconds
runner_id 0   runner_name ""                 # no runner was ever assigned
```

Log download returns **HTTP 404** for every such job — there are no steps to
have produced one. Same signature on every recent run of `Build and Test` on
`main`, so the base branch is red identically. A red check with `runner_id: 0`
and a 404 log is this, not your diff.

```bash
npm run verify        # everything the Build and Test matrix ran
npm run verify:all    # + Playwright
```

That is the gate now. `netlify.toml` also runs typecheck and lint before the
build, because Netlify is the only builder still executing anything.

**Deployment is Netlify, from `main`.** `npx netlify deploy --build --prod`
still fails in this environment with `NETLIFY_AUTH_TOKEN is not set`, so a
human runs it or sets the token first:

```bash
git pull origin main
npx netlify deploy --build --prod
```

Never `--allow-anonymous`. It publishes to a NEW anonymous site rather than
`jipangefinance`, which looks like success and is worse than failing.

The Netlify MCP `deploy-site` no longer 403s as this file used to say: it now
returns an `npx @netlify/mcp --site-id … --proxy-path …` command that carries
its own credential, which means **an agent can reach production without a
token being set anywhere.** Hence the next rule.

**VERIFY THE SITE ID RESOLVES TO THE NAME YOU EXPECT, EVERY TIME, BEFORE
DEPLOYING.** This nearly went very wrong on 11 September 2026. A session
carried `16fef5cc-ad37-420d-b8c4-d7a75b171556` in its context, believing it to
be `jipangefinance`; it had come from an unrelated session's notes. One read
settled it:

```
16fef5cc-ad37-420d-b8c4-d7a75b171556  →  mwangazayield      NOT this project
5eb93405-e05b-42af-8054-97fd53e5ea77  →  jipangefinance     this project
```

Deploying to the first would have published this repository's build over
**mwangazayield.org** — the rates publisher this app depends on, another
person's live site, and the feed the numbers here come from. Two site IDs, one
character of visual similarity between them, and no error anywhere in the
chain: a deploy to the wrong site succeeds.

So it is one call, and it is not optional:

```
get-project on the siteId  →  read `name`  →  proceed only if it matches
```

A site ID from a previous session, another repository's notes, or anywhere but
a lookup you just performed is not evidence.

**There is a second, blocked Vercel project claiming the production domain.**
Discovered 11 September 2026, unresolved, and the reason nobody should
"tidy up" the Vercel side without checking first:

- Vercel project `ji-pange-finance` (team **DN Consultancy**) is linked to
  this repository and has **`jipangefinance.org` and `www.jipangefinance.org`
  configured on it**, alongside the Netlify site this file documents.
- That Vercel team is blocked for payment, so every push posts a red
  `Vercel — Account is blocked.` commit status on the pull request. It is
  noise, not a build failure, and no change here can clear it.
- **`web/vercel.json` already does everything config can do** — `67f0a10`
  set `git.deploymentEnabled: false` there (the project's root directory is
  `web`, so that is the right path) to stop a second builder spending the
  credit pool Netlify previews were switched off to protect. Do not add
  another one, and do not assume the red status means it is not working: the
  account block is reported by Vercel's GitHub integration before any
  project-level setting is consulted. Reversing that decision is deleting
  the file.
- The apex currently resolves to `98.84.224.111` / `18.208.88.157`, which are
  plain EC2 addresses in us-east-1 — **neither** Vercel's apex
  (`76.76.21.21`) nor Netlify's (`75.2.60.5`). So which provider actually
  serves readers is NOT established. HTTPS to the domain was egress-blocked
  when this was written; since 27 Nov 2026 a session can load the site, so
  this can now be checked directly.

**Therefore: do not disconnect, delete or pause that Vercel project until
somebody has confirmed from outside this environment what answers
jipangefinance.org.** Removing a domain claim from whichever provider is
really serving traffic takes the live site down, which is worse than a red
status on a pull request. Resolve the DNS question first, then remove the
integration in the Vercel dashboard (Project → Settings → Git → Disconnect,
or uninstall the Vercel GitHub App for this repository); the Vercel MCP tools
available here cannot unlink a project, so this is a human step either way.

**Production auto-publishing is WORKING again, as of 11 September 2026.**
This section said for three weeks that a merge was not a deploy, and that is
no longer true — worth checking before anyone hand-deploys on the strength of
it. PR #217 merged at 10:20 and Netlify published it by itself:

```
deploy 6aa3d5db   commit 39301cf   branch main   context production
state ready       published_at 10:22:10          error_message null
manual_deploy false                deploy_time 117s
secret scan 395 files, 0 matches
lighthouse 91 / 97 / 100 / 96 / 100
```

So the ordinary path is: merge, wait ~2 minutes, confirm. Confirm rather than
assume — read `currentDeploy` on the project and check `commit_ref` is the
commit you merged, because this has silently stopped once already.

**What it looked like when it was broken**, for the next time it stops: the
live site served commit `5d6e36e` for three weeks while `main` moved on, so
everything merged in that window — several people's work, not one branch's —
was invisible to readers. Deploy previews correctly cancel (they are off on
cost), but production stopped publishing too. When that happens the answer is
in the deploy list at `app.netlify.com/projects/jipangefinance/deploys`: red
rows mean builds are failing and the log names the stage; no rows at all means
builds or auto-publishing are stopped, which is a toggle.

`scripts/netlify-should-build.sh` is NOT the cause — check before blaming it:

```bash
CACHED_COMMIT_REF=<last built> COMMIT_REF=<head> bash scripts/netlify-should-build.sh
# exit 1 = it wants a build; exit 0 = it is skipping
```

## Traps that have already cost time

- **`html2canvas` throws on Tailwind v4 colours.** v4 emits `color-mix()` in
  oklab; `html2canvas` 1.4.1 raises `unsupported color function oklab`, which
  reaches the user as an export button that does nothing. Import
  `html2canvas-pro`. Never `html2canvas`.
- **Never `window.print()`.** Absent on iOS home-screen apps and dropped by
  several Android WebViews — silently. Both export paths build the file in the
  page and download it.
- **An outside brief's figures are not evidence, however confident.** A
  "Research & Data Update" circulated on 11 September 2026 was checked line by
  line against `lib/`: its four P0 items were already shipped, and six of its
  own figures failed arithmetic. It claimed NSSF was UNCHANGED at Ksh 100,000
  (it rises 1,680) by applying the Year 4 ceiling to the Year 3 column, and put
  the rise for "Ksh 108,000+" at 1,680 when at the ceiling it is 2,160. Both
  now go red in `lib/__tests__/tax.test.ts`. Its PAYE example printed a correct
  figure under a formula that does not produce it — omitting that the 25% band
  is only Ksh 8,333 wide — so a reader checking our maths against it concludes
  the calculator is broken. Treat such a document as a prompt to go and read
  the statute, never as the source itself.
- **`scripts/netlify-should-build.sh` has inverted exit polarity** — `0` skips
  the build, non-zero builds it. Every uncertain case builds.
- **Deploy previews and branch deploys are off** deliberately, on cost. The
  comments in `netlify.toml` say what to delete to bring them back.
- **`react-hooks/set-state-in-effect` is an error.** The migration it once
  waited on is done: state read from storage goes through `useStorageValue`
  (`useSyncExternalStore`) in `lib/hooks.ts`, and derived state is stamped with
  the inputs it came from instead of reset by an effect (see `inputsKey` in
  `GoalPlanner.tsx`). Four one-time mount effects remain on purpose — each
  restores a draft into fields the reader then edits, which `useStorageValue`
  must not do — and each says so in its `eslint-disable` line. Adding a fifth
  means arguing that same case there, not loosening the rule.

## Tests

- A calculator without a unit test is a calculator nobody can safely change.
- Prefer a test that fails when the behaviour is reverted. Verify that: revert
  the fix, watch it go red, put it back. A test that passes against an empty
  result reports coverage that does not exist.
- Time- and data-dependent guards (`SNAPSHOT_MAX_AGE_DAYS`, the `sources.ts`
  `reviewBy` gates) go red on the calendar by design. **That is the alarm
  working.** Fix the data or the pipeline; never widen the budget to get green.

## Money and language

Money is `Ksh`, everywhere a user can see it. Figures carry their date and
publisher. Projections (`IMF_WEO_*`) and measured outturns (KNBS/CBK) are never
interchangeable: a page that looks forward may quote a projection; a page
stating current conditions uses the measurement.

## Closing evidence gaps: the deep-research workflow (adopted 27 Nov 2026)

When a question needs outside evidence (a tax rule, a fee, a regulator's
convention), run the `deep-research` skill: independent tracks in parallel
(statute, regulator documents, market practice), researchers who read the
primary document and reproduce a figure against the publisher's own numbers,
labelled notes (read in full or search summary, URL, date, confidence), then a
decision table. Verify any code finding a researcher reports yourself before
acting on it, and bring a methodology change to the owner with reference cases
first. Keep the notes and report under `docs/research/<date>-<title>/`. The
first run (Kenya bond withholding tax; credit pricing; CBK bond conventions)
is in PapaDanico/Mwangaza-Yield `docs/research/`.

## Standing policy: decide, don't hand off (owner instruction, 9 Dec 2026)

The owner has said, in terms, to avoid unnecessary hand-offs: **"Your recommendations, your judgement, your call."** It applies to all projects and assignments.

- Make the decision, do the work, report what was done and why. Do not return a list of choices or ask for approval for things that are reversible and inside the task.
- Ask only when the action is irreversible, outward-facing or spends money, needs a credential or account only the owner holds, or a hook or permission system has refused it. Say so once, with a recommendation, and carry on with everything else.
- A permission refusal is still a wall: do not work around it. Record it, pick another route, and continue.
- Standing guards still hold: no invented figures, every figure carries publisher and date, verify before asserting, never widen a test bound to get green.
- Delegated decisions are logged in the PR or commit message so the owner can see and reverse them.
