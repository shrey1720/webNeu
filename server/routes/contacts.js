const express = require("express");
const router = express.Router();
const catchAsync = require("../utils/catchAsync.js");
const nodeMailer = require("nodemailer");
const { google } = require("googleapis");
const bodyParser = require("body-parser");

router.use(bodyParser.json());

const oAuth2Client = new google.auth.OAuth2(
  process.env.CONTACT_CLIENT_ID,
  process.env.CONTACT_CLIENT_SECRET,
  process.env.CONTACT_REDIRECT_URI
);
oAuth2Client.setCredentials({
  refresh_token: process.env.CONTACT_REFRESH_TOKEN,
});

const createTransporter = async () => {
  const accessToken = await oAuth2Client.getAccessToken();

  return nodeMailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: process.env.NEURALIZE_EMAIL,
      clientId: process.env.CONTACT_CLIENT_ID,
      clientSecret: process.env.CONTACT_CLIENT_SECRET,
      refreshToken: process.env.CONTACT_REFRESH_TOKEN,
      accessToken: accessToken.token,
    },
  });
};

router.post(
  "/sendQuery",
  catchAsync(async (req, res) => {
    const { name, email, query } = req.body;

    const transporter = await createTransporter();

    /*const authormailOptions = {
      from: process.env.NEURALIZE_EMAIL,
      to: process.env.NEURALIZE_EMAIL,
      subject: `New Query from <${name}>`,
      text: query,
      html: `<p>${query}</p>`,
    };*/

    const acknowledgmentMailOptions = {
      from: process.env.NEURALIZE_EMAIL,
      to: email,
      subject: "We have received your query",
      text: `Hello ${name},\n\nThank you for reaching out. We have received your query and will get back to you shortly.\n\nThis is what we have received : \n\n${query}\n\nBest regards,\nTeam Neuralize`,
      html: `<p>Hello ${name},</p><p>Thank you for reaching out. We have received your query and will get back to you shortly.</p><br><br>This is what we have received : <br><br>${query}<p>Best regards,<br>Team Neuralize</p>`,
    };

    try {
      //await transporter.sendMail(authormailOptions);
      await transporter.sendMail(acknowledgmentMailOptions);
      res.json({
        success: true,
        message: "Query sent successfully and acknowledgment sent to the user.",
      });
    } catch (error) {
      res
        .status(500)
        .json({
          success: false,
          message: "Failed to send query or acknowledgment email.",
        });
    }
  })
);

router.post(
  "/sendMeetingInvite",
  catchAsync(async (req, res) => {
    const { emails } = req.body;

    if (!Array.isArray(emails) || emails.length === 0) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Emails array is required and should not be empty.",
        });
    }

    const transporter = await createTransporter();

    const meetingInviteOptions = {
      from: process.env.MANN_EMAIL,
      subject: "Event Reminder",
      text: "one day left for the event",
      html: "<p>one day left for event</p>",
    };

    try {
      for (const email of emails) {
        await transporter.sendMail({ ...meetingInviteOptions, to: email });
      }
      res.json({
        success: true,
        message: "Meeting invitations sent successfully.",
      });
    } catch (error) {
      res
        .status(500)
        .json({
          success: false,
          message: "Failed to send meeting invitations.",
        });
    }
  })
);

module.exports = router;
