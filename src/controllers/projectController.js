import Project from "../models/Project.js";
import Bid from "../models/Bid.js";
import Milestone from "../models/Milestone.js";
import User from "../models/User.js";


const projectController = {
  createProject: async (req, res) => {
    try {
      const { title, description, location } = req.body;

      console.log(req.body);
      
      const userId = req.user
      const user = User.findById(userId)

      if (!user) throw new Error('Not authenticated')
      if (user.role !== 'homeowner') throw new Error('Access denied')
        
      // const project = await Project.create({
      //   title: title,
      //   description: description,
      //   location: location,
      //   homeowner: userId,
      // });

      console.log(project);
      
      return res.status(201).json(project);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  getProjectById: async (req, res) => {
    try {
      const project = await Project.findById(req.params.id)
        .populate("homeowner", "name email")
        .lean();
      if (!project) return res.status(404).json({ error: "Project not found" });

      if (
        req.user.role === "Homeowner" &&
        String(project.homeowner._id) !== req.user.id
      ) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const [bids, milestones] = await Promise.all([
        Bid.find({ project: project._id })
          .populate("contractor", "name email")
          .lean(),
        Milestone.find({ project: project._id }).lean(),
      ]);

      return res.json({ ...project, bids, milestones });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },
};

export default projectController;
