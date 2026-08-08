const fs = require("fs").promises;
const path = require("path");

async function getCommitHistory(req, res) {
  try {
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const commitsPath = path.join(repoPath, "commits");

    const commitFolders = await fs.readdir(commitsPath);

    const history = [];

    for (const commitID of commitFolders) {
      const commitDir = path.join(commitsPath, commitID);
      const commitJsonPath = path.join(commitDir, "commit.json");

      try {
        const commitData = await fs.readFile(commitJsonPath, "utf-8");
        const { message, date } = JSON.parse(commitData);

        history.push({
          commitID,
          message,
          date,
        });
      } catch (err) {
        console.log(`Unable to read commit ${commitID}`);
      }
    }

    // Latest commit first
    history.sort((a, b) => new Date(b.date) - new Date(a.date));

    return res.status(200).json({
      success: true,
      commits: history,
    });

  } catch (err) {
    console.error("Unable to fetch commit history:", err);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch commit history",
    });
  }
}

module.exports = {
  getCommitHistory,
};