import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import path from "node:path";

const execFileAsync = promisify(execFile);
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pollIntervalMs = 5_000;
const quietPeriodMs = 30_000;
const retryIntervalMs = 60_000;

async function git(args) {
  const { stdout } = await execFileAsync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    windowsHide: true,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
  });
  return stdout.trimEnd();
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  let lastStatus = await git([
    "status",
    "--porcelain=v1",
    "--untracked-files=all",
  ]);
  let queued = lastStatus.length > 0;
  let changedAt = queued ? Date.now() : 0;
  let retryAt = 0;
  let pushPending = false;

  console.log(
    "Auto-sync is active. Changes will be committed and pushed after 30 seconds without edits. Press Ctrl+C to stop.",
  );
  if (queued) {
    console.log("Existing local changes detected; waiting before syncing.");
  }

  while (true) {
    await wait(pollIntervalMs);

    const status = await git([
      "status",
      "--porcelain=v1",
      "--untracked-files=all",
    ]);

    if (status !== lastStatus) {
      lastStatus = status;
      if (status.length > 0) {
        queued = true;
        changedAt = Date.now();
        retryAt = 0;
        console.log("Changes detected; waiting for edits to settle.");
      } else if (!pushPending) {
        queued = false;
        changedAt = 0;
      }
    }

    const now = Date.now();
    if (!queued || now - changedAt < quietPeriodMs || now < retryAt) {
      continue;
    }

    try {
      await git(["add", "--all"]);
      const stagedFiles = await git(["diff", "--cached", "--name-only"]);
      if (stagedFiles.length > 0) {
        await git([
          "commit",
          "-m",
          "Auto-sync local changes",
          "-m",
          "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
        ]);
        pushPending = true;
      }

      if (pushPending) {
        console.log("Pushing changes to GitHub...");
        await git(["push"]);
        pushPending = false;
        console.log("Auto-sync pushed successfully.");
      }

      lastStatus = await git([
        "status",
        "--porcelain=v1",
        "--untracked-files=all",
      ]);
      queued = lastStatus.length > 0;
      changedAt = queued ? Date.now() : 0;
      retryAt = 0;
      if (queued) {
        console.log("More changes detected; waiting before the next sync.");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`Auto-sync failed: ${message}`);
      retryAt = Date.now() + retryIntervalMs;
    }
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Auto-sync stopped: ${message}`);
  process.exitCode = 1;
});
