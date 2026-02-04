# DevNote Platform

A full-stack developer productivity workspace built with Next.js, Sanity CMS, and Groq AI.

Dev Notes is designed as an internal knowledge platform that combines note-taking, blogging, AI assistance, global search, and workspace analytics into one unified application.

This project demonstrates modern full-stack architecture using a **serverless + headless** approach without a traditional backend server.

---

## Overview

The goal of this project was to explore how a production-style application can be built using:

- Next.js as frontend + backend logic  
- Sanity as a managed database and CMS  
- Server Actions instead of REST APIs  
- AI integration using Groq LLM  

The final result behaves like a real internal developer tool for capturing knowledge and generating technical content.

---

## Core Features

### Developer Notes
A personal knowledge base powered by Sanity.

- Notes managed via Sanity Studio  
- Rendered using Next.js Server Components  
- Dynamic routing for individual note pages  
- Markdown rendering with typography support  

---

### AI Developer Assistant
Integrated AI coding helper powered by Groq.

- Ask programming questions directly in the app  
- Server-side AI calls for secure key handling  
- **One-click "Save as Note"** converts AI responses into knowledge base entries  
- Builds a searchable history of AI conversations  

---

### Developer Blog (CMS + AI Generated)
A complete blogging system.

- Manual blog creation via Sanity CMS  
- AI-generated blogs using Groq  
- Automatic cover images via Unsplash  
- Markdown rendering with Tailwind Typography  
- Blog tags for future categorization  

---

### Global Search
A unified search across the entire workspace.

Searches across:
- Notes  
- Blogs  
- AI chat history  

Powered by GROQ queries using the `match` operator.

---

### Workspace Dashboard
An analytics overview of the knowledge workspace.

Displays:
- Total Notes count  
- Total Blogs count  
- Total AI Chats count  
- Recent activity feed  

This transforms the project into a real internal productivity tool.

---

## Architecture

This project follows a **Serverless Headless Architecture**.

### Data Layer — Sanity Content Lake
Sanity acts as:
- Database  
- CMS  
- Admin dashboard  

Schemas define:
- Notes  
- Blogs  
- AI chats  

Data is queried using **GROQ** instead of REST APIs.

---

### Application Layer — Next.js App Router

Next.js handles:
- Routing
- Backend logic
- Rendering

Key concepts used:

- Server Components for fast data fetching  
- Server Actions for secure mutations  
- No Express server required  

---

### AI Layer — Groq API

AI features run entirely on the server to keep API keys secure.

Used for:
- AI chat responses  
- AI blog generation  

---

## Skills Demonstrated

This project reflects practical experience with modern full-stack development:

- Next.js App Router architecture  
- Server Components and Server Actions  
- Headless CMS integration with Sanity  
- Data modeling and GROQ querying  
- Secure environment variable handling  
- AI integration into real product workflows  
- Designing scalable project structure  

---

## Key Learnings

Through this project I learned how to:

- Replace traditional REST APIs with Server Actions  
- Use a headless CMS as a production database  
- Build full-stack features without Express or MongoDB  
- Integrate AI into real product workflows  
- Design a scalable Next.js project from scratch  

---

This project represents a practical exploration of modern full-stack architecture and demonstrates the ability to build production-ready internal tools using current web technologies.
