require("dotenv").config();
const axios = require("axios");

// Check on file .env correct
if (process.env.CHAT_ID || process.env.BOT_TOKEN) {
  console.log("File env loaded chatid & bottoken successful");
  // console.log("1. CHAT_ID    : ", process.env.CHAT_ID);
  // console.log("2. BOT_TOKEN  : ", process.env.BOT_TOKEN);
} else {
  console.log("Error loaded env file, please check again");
}

// create function get TelegramBot() -> access username bottoken
async function getTelegramBot() {
  try {
    const response = await axios.get(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`,
    );
    const productid = 1,
      productname = "COCA",
      price = 2.5,
      qunatity = 30,
      desctription = "testing",
      created = "01-01-2026";
    const amount = qunatity * price;
    const formatid = productid.toString().padStart(3, 0);
    const USDolla = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    });
    const message = `
      <b>===============PRODUCT INFORMATION================</b>
      1.PRODUCT ID   : ${formatid}
      2.PRODUCT NAME : <b>${productname}</b>
      3.PRICE        : <u>${USDolla.format(price)}</u>
      3.AMOUNT       : ${USDolla.format(amount)}
      4.QUANTITY     : ${qunatity} <s>Units</s>
      5.DESCRIPTION  : <a href="https://www.coca-cola.com/">${desctription}</a>
      6.CREATED      : ${created}
==================END OF PRODUCT===================
    `;
    await axios
      .post(
        `
           https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage `,
        {
          chat_id: process.env.CHAT_ID,
          text: message,
          parse_mode: "HTML",
        },
      )
      .then(() => {
        console.log("telegramBot sendMessage Successfully");
      });
    if (response.data.ok) {
      console.log("nodeJs connect telegram successful");
      console.log("Username Bot:", response.data.result.username);
    }
  } catch (error) {
    console.log("Error connect to telegram", error);
  }
}
// call function getTelegramBot
getTelegramBot();
