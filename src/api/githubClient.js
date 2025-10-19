import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const githubClient = axios.create({
  baseURL: "https://api.github.com/graphql",
  headers: {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  },
});

export default githubClient;
