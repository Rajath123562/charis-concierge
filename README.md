# ✨ CHARIS — Your Personal Haute Gifting Concierge

Hey there! Welcome to **CHARIS**—an AI-driven luxury gifting concierge built to take the stress and endless scrolling out of finding the perfect present. Instead of digging through hundreds of generic options, CHARIS actually listens to your relationship, the occasion, and your budget to curate truly thoughtful, bespoke luxury recommendations.

## 🌟 What Makes It Special?

* **The Luxury Vibe:** Styled with a gorgeous deep-wine and muted gold aesthetic using Tailwind CSS to feel like a high-end Parisian maison.
* **Smart AI Guardrails:** Powered by Llama 3.3 (via Groq and the Vercel AI SDK). We built strict rules into the prompt so the AI *never* guesses your budget—it politely asks you first before ever searching the catalog.
* **Interactive Product Cards & Modal:** When the AI finds the right gifts, they slide in as a gorgeous interactive card grid. Clicking "View Details" pops open a sleek modal complete with the product's story, delivery details, and a built-in AI gift-note drafter!
* **A Complete Journey:** It features a landing page, guest login, an active client dashboard tracking past gifts, and the chat atelier itself.

---

## 🛠️ Under the Hood

* **Framework:** Next.js (App Router)
* **Styling:** Tailwind CSS
* **AI Engine:** Vercel AI SDK + Meta Llama 3.3-70b-versatile (via Groq)
* **Validation:** Zod schemas for secure payload handling

---

## 🚀 Running It Locally

Want to spin it up on your own machine? It's super simple:

1. **Clone the repo:**
   ```bash
   git clone [https://github.com/Rajath123562/charis-concierge.git](https://github.com/Rajath123562/charis-concierge.git)
   cd charis-concierge
1.Install dependencies:
npm install
2.Set up your environment variables:
Create a .env.local file in the root folder and drop in your Groq API key:

Code snippet: GROQ_API_KEY=your_groq_api_key_here
3.Fire it up: npm run dev
4.Open up http://localhost:3000 in your browser and enjoy!