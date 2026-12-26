// npm run release:mac -- --peer ../second-checkout -m "..." [--check | --verify]
import { execFileSync } from 'node:child_process';
import { mkdtempSync, realpathSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { setTimeout as wait } from 'node:timers/promises';

const sites = {
  'chironliu/tauva-website': { url: 'https://www.tauva.hk', check: 'Workers Builds: tauva-website' },
  'croinlllll/bings_website': { url: 'https://www.bings.tech', check: 'Deploy to GitHub Pages' },
};
const macFiles = ['src/pages/mac/MacRental.tsx', 'src/pages/mac/mac.css', 'src/pages/mac/messages.ts',
  'src/pages/mac/plans.ts', 'tests/mac-rental.test.ts'];
const { values: opts, positionals } = parseArgs({ allowPositionals: true, options: {
  peer: { type: 'string' }, message: { type: 'string', short: 'm' },
  both: { type: 'boolean' }, mac: { type: 'boolean' }, check: { type: 'boolean' }, verify: { type: 'boolean' },
}});
const paths = [...new Set([...(opts.mac ? macFiles : []), ...positionals])];

function run(cwd, cmd, args, env = {}) {
  try {
    return execFileSync(cmd, args, { cwd, encoding: 'utf8', timeout: 240000,
      env: { ...process.env, GIT_LITERAL_PATHSPECS: '1', ...env }, stdio: ['ignore','pipe','pipe'] }).trim();
  } catch (e) {
    throw new Error(cmd + ' failed in ' + cwd + '\n' + [e.stdout, e.stderr || e.message].join('\n').slice(-1800));
  }
}

function inspect(dir) {
  const cwd = realpathSync(dir);
  const git = (...args) => run(cwd, 'git', args);
  const origin = git('remote', 'get-url', '--push', 'origin');
  if (!/^(git@github(?:lllll)?\.com:|https:\/\/github\.com\/)/.test(origin) || origin !== git('remote','get-url','origin'))
    throw Error('Unexpected fetch/push host in ' + cwd);
  const repo = origin.replace(/^git@[^:]+:|^https:\/\/github.com\//, '').replace(/\.git$/, '');
  if (!Object.hasOwn(sites, repo) || realpathSync(git('rev-parse', '--show-toplevel')) !== cwd)
    throw Error('Expected a supported website repository root: ' + cwd);
  const head = git('rev-parse', 'HEAD');
  const remote = () => git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0];
  if (git('branch', '--show-current') !== 'main' || remote() !== head)
    throw Error(repo + ': local main and origin/main must match before release');
  return { cwd, git, repo, head, remote, ...sites[repo] };
}

function prepare(site) {
  const { cwd, git, repo } = site;
  const tmp = mkdtempSync(join(tmpdir(), 'site-release-'));
  try {
    // Test the exact file selection without staging unrelated work in the real index.
    const index = (...args) => run(cwd, 'git', args, { GIT_INDEX_FILE: join(tmp, 'index') });
    index('read-tree', 'HEAD');
    for (const path of paths) {
      if (!/^[a-zA-Z0-9_][\w./-]*$/.test(path) || path.split('/').includes('..') ||
          /(^|\/)(node_modules|dist|\.git)(\/|$)|\.(pem|key|p12)$/i.test(path))
        throw Error('Unsafe release path: ' + path);
      if (git('diff', '--cached', '--name-only', '--', path) && git('diff', '--name-only', '--', path))
        throw Error('Partially staged file: ' + path);
    }
    index('add', '-A', '--', ...paths);
    index('diff', '--cached', '--check');
    const changed = index('diff', '--cached', '--name-only');
    if (!changed) { console.log(repo, 'no selected changes'); return; }
    if (changed.split('\n').some(f => !paths.includes(f))) throw Error('Pass explicit file names, not directories');
    site.tree = index('write-tree');
    site.files = changed.split('\n');
    console.log(repo, 'checking', site.files.join(', '));
    const snapshot = join(tmp, 'site');
    index('checkout-index', '--all', '--prefix=' + snapshot + '/');
    symlinkSync(join(cwd, 'node_modules'), join(snapshot, 'node_modules'), 'dir');
    run(snapshot, 'npm', ['run', 'lint']);
    const tests = run(snapshot, 'npm', ['test']);
    run(snapshot, 'npm', ['run', 'build', '--', '--outDir', join(tmp, 'build')]);
    if (opts.mac) console.log(run(snapshot, 'node', ['scripts/verify-rental.mjs', '--local', join(tmp, 'build')]));
    console.log(repo, 'lint, build and tests passed', tests.match(/# pass \d+/)?.[0] ?? '');
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

function publish(site) {
  const { git, files, repo } = site;
  if (!files) return;
  if (git('rev-parse','HEAD') !== site.head || site.remote() !== site.head || git('branch','--show-current') !== 'main')
    throw Error(repo + ': branch changed during checks');
  git('add', '-A', '--', ...files);
  git('commit', '--only', '-m', opts.message || 'feat: update Mac rental options and estimates', '--', ...files);
  site.head = git('rev-parse','HEAD');
  if (git('rev-parse', 'HEAD^{tree}') !== site.tree) throw Error(repo + ': files changed since checks, stopped before push');
  console.log(repo, 'committed', site.head);
  git('push', 'origin', site.head + ':refs/heads/main');
  if (site.remote() !== site.head) throw Error(repo + ': unexpected remote main');
  console.log(repo, 'pushed main');
}

async function verify({ cwd, repo, head, check, url, remote }) {
  const workers = check.startsWith('Workers');
  const endpoint = workers ? 'commits/' + head + '/check-runs' : 'actions/runs?event=push&head_sha=' + head;
  const query = (workers ? '.check_runs' : '.workflow_runs') + ' | map(select(.name == "' + check + '")) | .[0] | .conclusion // .status // "pending"';
  let previous;
  for (let attempt = 0; attempt < 75; attempt++) {
    const status = run(cwd, 'gh', ['api', 'repos/' + repo + '/' + endpoint, '--jq', query]);
    if (status !== previous) console.log(repo, check, status);
    previous = status;
    if (status === 'success') break;
    if (!['pending','waiting','requested','queued','in_progress'].includes(status)) throw Error(repo + ': ' + status);
    await wait(8000);
  }
  if (previous !== 'success' || remote() !== head) throw Error(repo + ': deployment not confirmed for ' + head);
  if (opts.mac) console.log(run(cwd,'node',['scripts/verify-rental.mjs',url]));
  console.log(run(cwd,'node',['--import','tsx','scripts/verify-live.ts']));
  console.log(repo, head.slice(0, 8), 'live checks passed');
}

async function main() {
  if ((!paths.length && !opts.verify) || (!opts.mac && !opts.message && !opts.check && !opts.verify) || (opts.verify && opts.check))
    throw Error('Use npm run release -- -m "message" -- file1 file2, or npm run release:mac -- [--peer DIR] [--check | --verify]');
  const peer = opts.peer || (opts.both && run(process.cwd(), 'git', ['config','--local','--get','website.peer']));
  if (opts.both && !peer) throw Error('Set website.peer to the other checkout first');
  const targets = [process.cwd(), ...(peer ? [peer] : [])].map(inspect);
  if (new Set(targets.map(t=>t.repo)).size !== targets.length) throw Error('Duplicate repository');
  for (const t of targets) run(t.cwd, 'gh', ['api', 'repos/' + t.repo, '--jq', '.full_name']);
  if (!opts.verify) {
    targets.forEach(prepare);
    if (opts.check) return;
    targets.forEach(publish);
  }
  const results = await Promise.allSettled(targets.map(verify));
  for (const result of results) if (result.status === 'rejected') {
    console.error(result.reason.message);
    process.exitCode = 1;
  }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
