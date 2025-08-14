import jwt from "jsonwebtoken";



const authenticate = (req, res, next) => {
  const token = req.cookies.jwt;

  if (!token) {
    return res.redirect("/");
  }

  jwt.verify(token, process.env.TOKEN_SECRET, (error, decodedToken) => {
    if (error) {
      return res.redirect("/");
    }
    req.user = decodedToken.id;
    console.log(req.user);
    next();
  });
};


export { authenticate };
