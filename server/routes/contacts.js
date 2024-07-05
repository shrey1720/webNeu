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
  oAuth2Client.setCredentials({ refresh_token: process.env.CONTACT_REFRESH_TOKEN });
  
  router.post("/sendQuery", catchAsync(async (req, res) => {
    const { name, email, query } = req.body;
    const contact = ({ name, email, query });
  
    const accessToken = await oAuth2Client.getAccessToken();
  
    const transporter = nodeMailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: process.env.NEURALIZE_EMAIL,
        clientId: process.env.CONTACT_CLIENT_ID,
        clientSecret: process.env.CONTACT_CLIENT_SECRET,
        refreshToken: process.env.CONTACT_REFRESH_TOKEN,
        accessToken: accessToken,
      },
    });

    const authormailOptions = {
        from: process.env.NEURALIZE_EMAIL,
        to: process.env.NEURALIZE_EMAIL,
        subject: `New Query from <${name}>`,
        text: query,
        html: `<p>${query}</p>`,
      };
    
      const acknowledgmentMailOptions = {
        from: process.env.NEURALIZE_EMAIL,
        to: email,
        subject: "We have received your query",
        text: `Hello ${name},\n\nThank you for reaching out. We have received your query and will get back to you shortly.\n\nBest regards,\nTeam Neuralize`,
        html: `<p>Hello ${name},</p><p>Thank you for reaching out. We have received your query and will get back to you shortly.</p><p>Best regards,<br>Team Neuralize</p>`,
      };
    
      try{
        const result = await transporter.sendMail(authormailOptions);
        //console.log("Author email sent:", result);
    
        const ackResult = await transporter.sendMail(acknowledgmentMailOptions);
        //console.log("Acknowlegdement email sent:", ackResult);
    
        res.json({ success: true, message: "Query sent successfully and acknowledgment sent to the user."});
    
      }catch(error){
        //console.error("Error sending emails:", error);
        res.status(500).json({ success: false, message: "Failed to send query or acknowledgment email." });
      }
    }
    ));

    module.exports = router;

  