const express = require("express");
const router = express.Router();
const { initializeApp } = require("firebase/app");
const { firebaseConfig } = require("../config/firebase.config");
const {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} = require("firebase/storage");
const multer = require("multer");
const catchAsync = require("../utils/catchAsync.js");
const Resources = require("../models/resources.js");
const Users = require("../models/user.js");
const Joi = require("joi");

initializeApp(firebaseConfig);
const storage = getStorage();
const upload = multer({ storage: multer.memoryStorage() });

router.get(
  "/getResources",
  catchAsync(async (req, res) => {
    if (!req.body.id) {
      const resources = await Resources.find();
      res.json({
        success: true,
        status: 200,
        message: "Resources retrieved successfully",
        data: resources,
      });
    } else {
      const resource = await Resources.findById(req.body.id);
      if (!resource)
        return res.json({
          success: false,
          status: 400,
          message: "Invalid Resource ID",
          data: null,
        });

      res.json({
        success: true,
        status: 200,
        message: "Resource retrieved successfully",
        data: resource,
      });
    }
  })
);

router.get(
  "/searchResources",
  catchAsync(async (req, res) => {
    const query = req.query.q;
    const resources = await Resources.find({
      title: { $regex: query, $options: "i" },
    });
    if (resources.length === 0)
      return res.json({
        success: false,
        status: 404,
        message: "No resource found with the given input",
        data: null,
      });

    res.json({
      success: true,
      status: 200,
      message: "Resources retrieved successfully",
      data: resources,
    });
  })
);

router.get(
  "/filterResources",
  catchAsync(async (req, res) => {
    const resource = await Resources.find({ category: req.body.category });
    if (resource.length === 0)
      return res.json({
        success: false,
        status: 400,
        message: "Invalid resource type",
        data: null,
      });

    res.json({
      success: true,
      status: 200,
      message: "Resources retrieved successfully",
      data: resource,
    });
  })
);

router.post(
  "/favouriteResource",
  catchAsync(async (req, res) => {
    const user = await Users.findById(req.body.userId);
    if (!user)
      return res.json({
        success: false,
        status: 400,
        message: "Invalid user ID",
        data: null,
      });

    if (user.favouriteResources.includes(req.body.resourceId))
      return res.json({
        success: false,
        status: 400,
        message: "User has already the resource favourited",
        data: null,
      });

    user.favouriteResources.push(req.body.resourceId);
    await user.save();

    res.json({
      success: true,
      status: 200,
      message: "Resource added to user favourites successfully",
      data: null,
    });
  })
);

router.post(
  "/unfavouriteResource",
  catchAsync(async (req, res) => {
    const user = await Users.findById(req.body.userId);
    if (!user)
      return res.json({
        success: false,
        status: 400,
        message: "Invalid user ID",
        data: null,
      });

    user.favouriteResources.pull(req.body.resourceId);
    await user.save();

    res.json({
      success: true,
      status: 200,
      message: "Resource removed from favourites successfully",
      data: null,
    });
  })
);

router.post(
  "/getFavourites",
  catchAsync(async (req, res) => {
    const user = await Users.findById(req.body.id).populate(
      "favouriteResources",
      "fileName title description category link"
    );
    if (!user)
      return res.json({
        success: false,
        status: 404,
        message: "No user found",
        data: null,
      });

    const userFavourites = user.favouriteResources;
    res.json({
      success: true,
      status: 200,
      message: "User favourites retrieved successfully",
      data: userFavourites,
    });
  })
);

//ADMIN PROTECTED
router.post(
  "/postResource",
  upload.single("file"),
  catchAsync(async (req, res) => {
    const categories = ["text", "pdf", "word", "image", "video", "other"];
    const schema = Joi.object({
      title: Joi.string().required(),
      category: Joi.string()
        .valid(...categories)
        .required(),
      description: Joi.string(),
    });

    const { error } = schema.validate(req.body);
    if (error)
      return res.json({
        success: false,
        status: 400,
        message: error.details[0].message,
        data: null,
      });

    const { title, category, description } = req.body;
    const file = req.file;
    if (!file) {
      return res.json({
        success: false,
        status: 400,
        message: "No file uploaded",
        data: null,
      });
    }
    const fileName = `${Date.now()}_${file.originalname}`;
    const storageRef = ref(storage, `resources/${fileName}`);
    const uploadTask = await uploadBytesResumable(storageRef, file.buffer);

    const downloadURL = await getDownloadURL(uploadTask.ref);
    const resource = new Resources({
      fileName,
      title,
      link: downloadURL,
      category,
      description,
    });
    await resource.save();
    return res.json({
      success: true,
      status: 200,
      message: "Resource posted successfully",
      data: resource,
    });
  })
);

router.put(
  "/updateResource",
  catchAsync(async (req, res) => {
    const { title, category, description } = req.body;

    const updatedResource = await Resources.findByIdAndUpdate(
      req.body.id,
      { title, category, description },
      { new: true, runValidators: true }
    );

    if (!updatedResource) {
      return res.json({
        success: false,
        status: 404,
        message: "Resource not found",
        data: null,
      });
    }

    res.json({
      success: true,
      status: 200,
      message: "Resource updated successfully",
      data: updatedResource,
    });
  })
);

router.delete(
  "/deleteResources",
  catchAsync(async (req, res) => {
    console.log(req.body);
    const { ids } = req.body;
    if (!Array.isArray(ids)) {
      return res.json({
        success: false,
        status: 400,
        message: "ids should be an array of resource Ids",
        data: null,
      });
    }

    const resources = await Resources.find({ _id: { $in: ids } });
    if (resources.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "Resources not found",
        data: null,
      });
    }

    try {
      const deletedResource = resources.map((resource) => {
        const desertRef = ref(storage, `resources/${resource.fileName}`);
        return deleteObject(desertRef);
      });

      await Promise.all(deletedResource);

      const deletedResources = await Resources.deleteMany({
        _id: { $in: ids },
      });
      res.json({
        success: true,
        status: 200,
        message: "Resources deleted successfully",
        data: deletedResources,
      });
    } catch (error) {
      return res.json({
        success: false,
        status: 400,
        message: error._baseMessage,
        data: null,
      });
    }
  })
);

module.exports = router;
