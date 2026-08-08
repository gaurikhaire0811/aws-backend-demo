
const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");
const Issue = require("../models/issueModel");

async function createRepository(req, res) {
  const { owner, name, issues, content, description, visibility } = req.body;

  try {
    if (!name) {
      return res.status(400).json({ error: "Repository name is required!" });
    }

    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ error: "Invalid User ID!" });
    }

    const newRepository = new Repository({
      name,
      description,
      visibility,
      owner,
      content,
      issues,
    });

    const result = await newRepository.save();

    res.status(201).json({
      message: "Repository created successfully!",
      repositoryID: result._id,
      repository: result,
    });
  } catch (err) {
    console.error("Error during repository creation:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

async function getAllRepositories(req, res) {
  try {
    const repositories = await Repository.find({})
      .populate("owner")
      .populate("issues");

    res.status(200).json(repositories);
  } catch (err) {
    console.error("Error during fetching repositories:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

async function fetchRepositoryById(req, res) {
  const { id } = req.params;

  try {
    const repository = await Repository.findById(id)
      .populate("owner")
      .populate("issues");

    if (!repository) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    res.status(200).json(repository);
  } catch (err) {
    console.error("Error during fetching repository:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

async function fetchRepositoryByName(req, res) {
  const { name } = req.params;

  try {
    const repository = await Repository.find({ name })
      .populate("owner")
      .populate("issues");

    res.status(200).json(repository);
  } catch (err) {
    console.error("Error during fetching repository:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

async function fetchRepositoriesForCurrentUser(req, res) {
  const { userID } = req.params;

  console.log("User ID:", userID);

  try {
    const repositories = await Repository.find({
      owner: userID,
    });

    console.log("Repositories:", repositories);

    res.status(200).json({
      message: "Repositories fetched successfully",
      repositories: repositories || [],
    });
  } catch (err) {
    console.error("Error during fetching user repositories:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

async function updateRepositoryById(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  try {
    const repository = await Repository.findById(id);

    if (!repository) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    if (content) {
      repository.content.push(content);
    }

    if (description) {
      repository.description = description;
    }

    const updatedRepository = await repository.save();

    res.status(200).json({
      message: "Repository updated successfully!",
      repository: updatedRepository,
    });
  } catch (err) {
    console.error("Error during updating repository:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

async function toggleVisibilityById(req, res) {
  const { id } = req.params;

  try {
    const repository = await Repository.findById(id);

    if (!repository) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    repository.visibility = !repository.visibility;

    const updatedRepository = await repository.save();

    res.status(200).json({
      message: "Visibility updated successfully!",
      repository: updatedRepository,
    });
  } catch (err) {
    console.error("Error during toggling visibility:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

async function deleteRepositoryById(req, res) {
  const { id } = req.params;

  try {
    const repository = await Repository.findByIdAndDelete(id);

    if (!repository) {
      return res.status(404).json({ error: "Repository not found!" });
    }

    res.status(200).json({
      message: "Repository deleted successfully!",
    });
  } catch (err) {
    console.error("Error during deleting repository:", err);
    res.status(500).json({ error: "Server Error" });
  }
}

module.exports = {
  createRepository,
  getAllRepositories,
  fetchRepositoryById,
  fetchRepositoryByName,
  fetchRepositoriesForCurrentUser,
  updateRepositoryById,
  toggleVisibilityById,
  deleteRepositoryById,
};