module.exports = async (req, res, next) => {
    try {
      const id = req.body.id; 
  
      if (req.user.isAdmin &&  req.user.id !== id) {
        return res.json({
          success: false,
          status: 403,
          message: "Only accessible to owner of the profile",
          data: null
        });
      }
  
      next();
    } catch (error) {
      res.json({
        success: false,
        status: 500,
        message: "Server error",
        data: null
      });
    }
  };
  