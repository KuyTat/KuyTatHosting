require("dotenv").config();
const axios = require("axios");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const fs = require("fs"); // file system module to read the image file
const path = require("path"); // path module to handle file paths
const FormData = require("form-data"); // form-data module to send multipart/form-data requests
const chatId = process.env.CHAT_ID; // chat ID to send the image to

async function sendOneImage(imagePath) {
  try {
    const form = new FormData();
    form.append("chat_id", chatId);
    form.append("photo", fs.createReadStream(imagePath));
    const response = await axios.post(`${API}/sendPhoto`, form, {
      headers: form.getHeaders(),
    });
    console.log("Response:", response.data);

    console.log("Image sent successfully");
  } catch (error) {
    console.error("Error occurred while sending the image:", error);
  }
}

const listImage = path.join(__dirname, "photo", "1.jpg");

if (!fs.existsSync(listImage)) {
  console.error("Image file does not exist");
} else {
  sendOneImage(listImage);
}
