const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/sendMessage", async (req, res) => {
  const { fullname, email, position, description } = req.body;
  console.log("Recevied data....!");
  const message = `
============= USER INFORMATION FORM =============
    1. Fullname    : ${fullname}
    2. Email       : ${email}
    3. Position    : ${position}
    4. Description : ${description}
============= END OF INFORMATION ==============
`;
  try {
    const response = await axios.post(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        chat_id: process.env.CHAT_ID,
        text: message,
        parse_mode: "HTML",
      },
    );
    console.log(response.data);
  } catch (error) {
    console.error("Error send message", error);
  }
});

module.exports = router;
