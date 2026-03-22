require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");

// สร้างบอท
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// บอทออนไลน์
client.once("clientReady", () => {
  console.log("✅ บอทออนไลน์แล้ว:", client.user.tag);
});

// เมื่อมีคนพิมพ์
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  try {
    const res = await fetch(
      "https://api-inference.huggingface.co/models/google/flan-t5-large",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: "ตอบเป็นภาษาไทยแบบเพื่อนคุยกัน: " + message.content,
        }),
      }
    );

    const data = await res.json();

    const reply =
      data[0]?.generated_text || "🤖 ขอคิดก่อน ลองพิมพ์อีกครั้ง";

    message.reply(reply);
  } catch (err) {
    console.log(err);
    message.reply("AI พัง 😭");
  }
});

// ล็อกอิน
client.login(process.env.DISCORD_TOKEN);