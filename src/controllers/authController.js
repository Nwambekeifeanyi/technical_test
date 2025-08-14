import jwt from "jsonwebtoken";
import User from "../models/User.js";




const authController = {

  userRegistration: async (req, res) => {
    try {
      const { name, email, password, role, } = req.body;
      console.log(req.body);

      // ===================== check already registered ==========================
      const thisUser = await User.findOne({email: email})
      if (thisUser) {
        return res.status(500).json({error: 'this user is already resgistered'})
      }

      

      // =================== Regex definition ======================
      let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
    

      if (!name) throw Error("enter a valid fullname");

      if (!emailRegex.test(email)) throw Error("enter a valid email address");

      if (!password) throw Error("enter your password");



      
      const registeredUser = await User.create({
        name,
        email,
        password,
        role,
      });


      return res.status(200).json({
        success: "registration successfull",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: error.message });
    }
  },

 
  userLogin: async (req, res) => {
    try {
      const { email, password } = req.body;

      const this_user = await User.findOne({email: email})


      
      let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!emailRegex.test(email)) throw Error("invalid email");
      
      
      console.log(req.body);
      const user = await User.login(email, password);
      const token = jwt.sign({ id: user._id }, process.env.TOKEN_SECRET);
      res.cookie("jwt", token, { maxAge: 5000 * 60 * 60 });
      return res.status(200).json({ success: "login successful" });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: error.message });
    }
  },

 
  userLogout: (req, res) => {
    res.cookie("jwt", "", { maxAge: 4 });
   return res.status(200).json({ success: "logout successful" });
  },

};

export default authController;



