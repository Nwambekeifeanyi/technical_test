import Milestone from "../models/Milestone.js";
import Project from "../models/Project.js";
import User from "../models/User.js";

const milestoneController = {
  getMilestonesForProject: async (req, res) => {
    try {
      const userId = req.user;
      const user = User.findById(userId);
      if (!user) throw new Error("Not authenticated");

      const { projectId } = req.params;
      const project = await Project.findById(projectId);
      if (!project) return res.status(404).json({ error: "Project not found" });

      if (user.role === "homeowner" && String(project.homeowner) !== user.id) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const milestones = await Milestone.find({ project: projectId });
      return res.json(milestones);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },
};

export default milestoneController;
