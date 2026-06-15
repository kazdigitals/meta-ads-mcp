import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const TOKEN = process.env.META_ACCESS_TOKEN;
const AD_ACCOUNT_ID = process.env.AD_ACCOUNT_ID;

app.get("/", (req, res) => {
  res.json({
    status: "running",
    service: "Meta Ads MCP"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok"
  });
});

app.get("/insights", async (req, res) => {
  try {
    const response = await axios.get(
      `https://graph.facebook.com/v23.0/${AD_ACCOUNT_ID}/insights`,
      {
        params: {
          fields:
            "campaign_name,spend,impressions,clicks,cpc,ctr",
          date_preset: "last_7d",
          access_token: TOKEN
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: error.response?.data || error.message
    });
  }
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
