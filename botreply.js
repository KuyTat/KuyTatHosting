require("dotenv").config();
const axios = require("axios");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
let offset = 0;
async function runbotreply() {
  try {
    const response = await axios.get(`${API}/getUpdates`, {
      params: {
        offset,
        timeout: 30,
      },
    });
    for (const update of response.data.result) {
      offset = update.update_id + 1;
      if (update.message?.text) {
        const chat_id = update.message.chat.id;
        const text = update.message.text.toLowerCase();
        let reply = "I don't understand your word";
        if (text == "hi") {
          reply = "Hello,Mr/Mss";
        } else if (text == "how are you?") {
          reply = "I'm fine,thanks!!!";
        } else if (text == "what is your name?") {
          reply = "I am TELEGRAM BOT";
        }
        await axios.post(`${API}/sendMessage`, {
          chat_id: chat_id,
          text: reply,
        });
      }
    }
  } catch (error) {
    console.error("Error fetching updates:", error);
  }
  setTimeout(runbotreply, 1000);
}
runbotreply();
