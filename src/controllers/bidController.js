import Bid from "../models/Bid.js";
import Project from "../models/Project.js";
import User from "../models/User.js";

const bidController = {
  createBid: async (req, res) => {
    try {
      const { projectId, price, estimatedDurationDays } = req.body;

      const userId = req.user;
      const user = User.findById(userId);

      if (!user) throw new Error("Not authenticated");
      if (user.role !== "contractor") throw new Error("Access denied");


      const project = await Project.findById(projectId);
      if (!project) return res.status(404).json({ error: "Project not found" });

      if (String(project.homeowner) === user._id) {
        return res
          .status(400)
          .json({ error: "Cannot bid on your own project" });
      }

      const bid = await Bid.create({
        project: projectId,
        price,
        estimatedDurationDays,
        contractor: user._id,
      });
      return res.status(201).json(bid);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },
};

export default bidController;
