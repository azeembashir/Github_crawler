GitHub Crawler

A Node.js-based GitHub repository crawler that automatically fetches the most-starred public repositories using the GitHub GraphQL API and stores them in a PostgreSQL database.

This project was created to demonstrate backend data crawling, API integration, and database handling skills — running entirely in Docker for consistency and easy local testing.

Features

Fetches top starred repositories from GitHub

Uses GraphQL API for optimized data retrieval

Stores repo details in a PostgreSQL database

Handles rate limiting gracefully

Built for Dockerized environments

Can be extended to APIs or dashboards easily

Tech Stack
Layer	Technology
Language	JavaScript (Node.js)
API	GitHub GraphQL API
Database	PostgreSQL
Containerization	Docker
Environment	dotenv