const express = require("express");
const router = express.Router();

const Joi = require("joi");

const catchAsync = require("../utils/catchAsync");
const team = require("../models/teams");
const isAdmin = require("../middleware/isAdmin");

const { initializeApp } = require("firebase/app");
const {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} = require("firebase/storage");
const multer = require("multer");

// initializeApp(firebaseConfig);
const { firebaseConfig } = require("../config/firebase.config");
initializeApp(firebaseConfig);
const storage = getStorage();

const upload = multer({ storage: multer.memoryStorage() });

router.get(
  "/getAllTeamMembers",
  catchAsync(async (req, res) => {
    const allTeamMembers = await team.find({});

    if (allTeamMembers.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "Data not found !!!",
      });
    } else {
      return res.json({
        sucess: true,
        status: 200,
        message: "Data found successfully...",
        data: allTeamMembers,
      });
    }
  })
);

router.get(
  "/getById/:id",
  catchAsync(async (req, res) => {
    const getDataById = await team.findById(req.params.id);

    if (!getDataById) {
      return res.json({
        success: false,
        status: 404,
        message: "Data not found !!!",
      });
    } else {
      return res.json({
        success: true,
        status: 200,
        message: "Data found successfullly...",
        data: getDataById,
      });
    }
  })
);

router.get(
  "/getByfullname/:fullname",
  catchAsync(async (req, res) => {
    const getDataByFullname = await team.find({
      fullname: req.params.fullname,
    });

    if (getDataByFullname.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "Data not found !!!",
      });
    } else {
      return res.json({
        success: true,
        status: 200,
        message: "Data found successfullly...",
        data: getDataByFullname,
      });
    }
  })
);

// router.get(
//   "/getByYear/:year",
//   catchAsync(async (req, res) => {
//     const findByYear = await team.find({ year: req.params.year });

//     if (findByYear.length === 0) {
//       return res.json({
//         success: false,
//         status: 404,
//         message: "Data not found !!!",
//       });
//     } else {
//       return res.json({
//         success: true,
//         status: 200,
//         message: "Data found successfullly...",
//         data: findByYear,
//       });
//     }
//   })
// );

// router.get(
//   "/getByBranch/:branch",
//   catchAsync(async (req, res) => {
//     const findByBranch = await team.find({ branch: req.params.branch });

//     if (findByBranch.length === 0) {
//       return res.json({
//         success: false,
//         status: 404,
//         message: "Data not found !!! ",
//       });
//     } else {
//       return res.json({
//         success: true,
//         status: 200,
//         message: "Data found successfullly...",
//         data: findByBranch,
//       });
//     }
//   })
// );

router.get(
  "/getByJobrole/:jobRole",
  catchAsync(async (req, res) => {
    const findByJobrole = await team.find({ job_role: req.params.jobRole });

    if (findByJobrole.length === 0) {
      return res.json({
        success: false,
        status: 404,
        message: "Data not found !!!",
      });
    } else {
      return res.json({
        success: true,
        status: 200,
        message: "Data found successfullly...",
        data: findByJobrole,
      });
    }
  })
);

router.post(
  "/addNewMember",
  isAdmin,
  upload.single("profile_photo"),
  catchAsync(async (req, res) => {
    const { fullname, email, job_role, position, linkedinLink, githubLink } = req.body;

    const schema = Joi.object({
      fullname: Joi.string().required(),
      email: Joi.string().email().required(),
      job_role: Joi.string().required(),
      position: Joi.string().required(),
      linkedinLink: Joi.string().required(),
      githubLink: Joi.string().required(),
    });

    const { error } = schema.validate(req.body);
    if (error)
      return res.json({
        success: false,
        status: 400,
        message: error.details[0].message,
        data: null,
      });

    const file = req.file;

    if (!file) {
      return res.json({
        status: 400,
        success: false,
        message: "Please upload a profile photo.",
      });
    }

    const fileName = `${Date.now()}_${file.originalname}`;
    const storageRef = ref(storage, `teams/${fileName}`);
    const metadata = {
      contentType: file.mimetype,
    };
    const uploadTask = await uploadBytesResumable(
      storageRef,
      file.buffer,
      metadata
    );

    const downloadURL = await getDownloadURL(uploadTask.ref);

    const newTeamMember = new team({
      profile_photo: downloadURL,
      fullname,
      email,
      job_role,
      position,
      linkedinLink,
      githubLink,
      profile_photo_name: fileName,
    });

    const savedTeamMember = await newTeamMember.save();

    res.json({
      success: true,
      status: 201,
      message: "Team member added",
      data: savedTeamMember,
    });
  })
);

router.put(
  "/updateTeam",
  isAdmin,
  upload.single("profile_photo"),
  catchAsync(async (req, res) => {
    const { fullname, email, job_role, position, linkedinLink, githubLink, id } =
      req.body;

    // Find the existing event
    const teamMember = await team.findById(id);
    if (!teamMember) {
      return res.json({
        success: false,
        status: 404,
        message: "Team Member not found",
        data: null,
      });
    }

    if (req.file) {
      if (teamMember.profile_photo) {
        const desertRef = ref(
          storage,
          `teams/${teamMember.profile_photo_name}`
        );
        await deleteObject(desertRef);
      }

      const file = req.file;
      const fileName = `${Date.now()}_${file.originalname}`;
      const storageRef = ref(storage, `teams/${fileName}`);
      const metadata = {
        contentType: file.mimetype,
      };
      const uploadTask = await uploadBytesResumable(
        storageRef,
        file.buffer,
        metadata
      );
      const downloadURL = await getDownloadURL(uploadTask.ref);

      teamMember.profile_photo = downloadURL;
      teamMember.profile_photo_name = fileName;
    }

    teamMember.fullname = fullname;
    teamMember.email = email;
    teamMember.job_role = job_role;
    teamMember.position = position;
    teamMember.linkedinLink = linkedinLink;
    teamMember.githubLink = githubLink;

    await teamMember.save();

    res.json({
      success: true,
      status: 200,
      message: "Team Member updated successfully",
      data: teamMember,
    });
  })
);

router.delete(
  "/deleteTeam",
  isAdmin,
  catchAsync(async (req, res) => {
    // Find the event by ID
    const teamMember = await team.findById(req.body.id);
    if (!teamMember) {
      return res.json({
        success: false,
        status: 404,
        message: "Team Member not found",
        data: null,
      });
    }

    if (teamMember.profile_photo_name) {
      const desertRef = ref(storage, `teams/${teamMember.profile_photo_name}`);
      try {
        await deleteObject(desertRef);
      } catch (error) {
        return res.json({
          success: false,
          status: 500,
          message: "Error deleting photo from Firebase",
          data: null,
        });
      }
    }

    const deletedTeam = await team.findByIdAndDelete(req.body.id);

    res.json({
      success: true,
      status: 200,
      message: "Member deleted successfully",
      data: deletedTeam,
    });
  })
);

module.exports = router;
