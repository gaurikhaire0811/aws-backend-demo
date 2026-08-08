const fs = require("fs").promises;
const path = require("path");

async function getCommitFiles(req, res) {
  try {
    const { commitID } = req.params;

    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const commitDir = path.join(repoPath, "commits", commitID);

    const files = await fs.readdir(commitDir);

    // commit.json remove करा
    const filteredFiles = files.filter(
      (file) => file !== "commit.json"
    );

    return res.status(200).json({
      success: true,
      commitID,
      files: filteredFiles,
    });

  } catch (err) {
    console.error("Unable to fetch commit files:", err);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch commit files",
    });
  }
}

module.exports = {
  getCommitFiles,
};