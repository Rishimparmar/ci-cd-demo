import simpleGit from "simple-git";
import fs from "fs/promises";
import path from "path";

const REPO_PATH = "C:\\Users\\Rishi parmar\\OneDrive\\Desktop\\ci-cd-demo"; // <-- Change this

const git = simpleGit(REPO_PATH);

export async function pullLatest(io) {
  io.emit("pipeline-log", "📥 Pulling latest changes...");
  await git.pull("origin", "main");
  io.emit("pipeline-log", "✅ Pull completed");
}

export async function modifyFile(io) {
  io.emit("pipeline-log", "📝 Updating project file...");

  const filePath = path.join(REPO_PATH, "README.md");

  const time = new Date().toLocaleString();

  await fs.appendFile(
    filePath,
    `\n\nLast Pipeline Run : ${time}`
  );

  io.emit("pipeline-log", "✅ README updated");
}

export async function commitChanges(io) {
  io.emit("pipeline-log", "📦 Staging files...");

  await git.add(".");

  io.emit("pipeline-log", "✅ Files staged");

  io.emit("pipeline-log", "✍ Creating commit...");

  await git.commit(`Auto Commit ${new Date().toISOString()}`);

  io.emit("pipeline-log", "✅ Commit created");
}

export async function pushChanges(io) {
  io.emit("pipeline-log", "⬆ Pushing to GitHub...");

  await git.push("origin", "main");

  io.emit("pipeline-log", "✅ Push successful");
}