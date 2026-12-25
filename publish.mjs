// Puts the built site (dist/) on the "live" branch of a Git remote, for Hostinger's Git deploy.
//   node build.mjs && node publish.mjs [remote]     the remote is "origin" unless you name another
// Then press Deploy in hPanel > Advanced > Git, or let a webhook do it. The branch holds only the built site,
// and each publish adds a commit on top, so Hostinger can always pull it.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url)), DIST = path.join(ROOT, "dist"), BRANCH = "live";
const git = (args, cwd = ROOT) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
if (!fs.existsSync(path.join(DIST, "index.html"))) { console.error("dist/ is empty. Run node build.mjs first."); process.exit(1); }

const TARGET = process.argv[2] || "origin", remote = git(["remote", "get-url", TARGET]), source = git(["rev-parse", "--short", "HEAD"]);
const work = fs.mkdtempSync(path.join(os.tmpdir(), "learnfun-live-"));
try {
  const exists = git(["ls-remote", "--heads", TARGET, BRANCH]) !== "";
  // Fetches only the list of files, not the files themselves, so that a slow connection sends just what changed
  if (exists) git(["clone", "--quiet", "--depth", "1", "--filter=blob:none", "--no-checkout", "--branch", BRANCH, remote, work], os.tmpdir());
  else { git(["init", "--quiet", "-b", BRANCH], work); git(["remote", "add", "origin", remote], work); }
  fs.cpSync(DIST, work, { recursive: true });
  git(["add", "-A"], work);
  if (exists && git(["write-tree"], work) === git(["rev-parse", "HEAD^{tree}"], work)) { console.log(`The live branch already has this build (${source}).`); process.exit(0); }
  git(["-c", "user.name=" + git(["config", "user.name"]), "-c", "user.email=" + git(["config", "user.email"]), "commit", "--quiet", "-m", `Site built from ${source}`], work);
  git(["push", "--quiet", "--no-thin", "origin", BRANCH], work);
  console.log(`Published the build of ${source} to the ${BRANCH} branch. Press Deploy in hPanel if it does not update by itself.`);
} finally {
  fs.rmSync(work, { recursive: true, force: true, maxRetries: 3 });
}
