const express = require("express");

const {
  getCommitHistory,
} = require("../controllers/history");

const {
  getCommitFiles,
} = require("../controllers/files");

const {
  revertRepo,
} = require("../controllers/revert");

const versionRouter = express.Router();

// Get all commit history
versionRouter.get("/version/history", getCommitHistory);

// Get files of a particular commit
versionRouter.get("/version/files/:commitID", getCommitFiles);

// Revert to a commit
versionRouter.post("/version/revert/:commitID", async (req, res) => {
  try {
    await revertRepo(req.params.commitID);

    return res.status(200).json({
      success: true,
      message: "Repository reverted successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Unable to revert repository",
    });
  }
});

module.exports = versionRouter;