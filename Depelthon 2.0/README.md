# Developer Portfolio Website - S. S. S. Raghavan

![Developer Portfolio Banner](https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200)

A competition-grade, ultra-modern, fully responsive **Developer Portfolio Website** designed for Computer Science students and Software Engineers. Built with **React**, **Vite**, **Tailwind CSS**, **Lucide Icons**, and **GitHub API** integration.

---

## 🌟 Key Features

* **🎨 Modern Glassmorphism & Dark/Light Theme**: Sleek dark and light mode toggle with smooth theme transition, automatically saved in `localStorage`.
* **👤 Profile Hero & Resume Download**: Profile avatar with animated glow border, status pill, social links, dual CTAs, and instant PDF resume download.
* **💡 Single Data Store (`portfolioData.js`)**: All personal information, avatar, bio, projects, skills, education, certifications, and social links are centralized in a single configuration file for effortless customization.
* **🛠️ Interactive Skill Matrix**: Categorized technical skills with level proficiency indicators and interactive filter tabs.
* **🚀 Project Showcase & Deep-Dive Modal**: Filterable project cards with problem solved statements, tech stack badges, live demo buttons, and detailed modal popups.
* **🎓 Education Timeline**: Interactive timeline showcasing degree, institution, CGPA/marks, and academic highlights.
* **📜 Verified Certifications**: Certificate cards with credential IDs and external verification buttons.
* **🏆 Honors & Achievements**: Dedicated section for Hackathon wins, coding contest awards, and open-source milestones.
* **🐙 Live GitHub API Integration**: Real-time fetching of public repositories, stargazers, forks, and programming language badges with automatic offline/rate-limit fallback.
* **✉️ Validated Contact Form**: Form validation for required fields and email regex, sending state, success/error feedback toasts, pre-configured for Formspree/EmailJS integration.
* **📱 100% Mobile Responsive**: Sticky glassmorphism header, active section scroll observer, mobile hamburger menu drawer, and floating back-to-top button.

---

## 💻 Tech Stack

* **Core**: React 18, JavaScript (ES6+), Vite 5
* **Styling**: Tailwind CSS, Glassmorphism, CSS Animations
* **Icons**: Lucide React
* **Data & API**: GitHub REST API (`https://api.github.com/users/{username}/repos`)
* **State & Theme**: React Context API, LocalStorage persistence

---

## 📁 Project Structure

```
Depelthon 2.0/
├── public/
│   ├── favicon.svg              # App favicon icon
│   └── resume.pdf               # Downloadable resume file
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky nav with theme switch & mobile drawer
│   │   ├── Hero.jsx             # Hero section with profile avatar & social CTAs
│   │   ├── About.jsx            # Developer bio, strengths & stat counters
│   │   ├── Skills.jsx           # Categorized skills matrix with filter tabs
│   │   ├── Projects.jsx         # Filterable project showcase grid
│   │   ├── ProjectModal.jsx     # Deep-dive detail modal for projects
│   │   ├── Education.jsx        # Academic timeline component
│   │   ├── Certifications.jsx   # Credential cards & verification links
│   │   ├── Achievements.jsx     # Hackathon & award showcases
│   │   ├── GithubSection.jsx    # Live GitHub API repository fetcher
│   │   ├── Contact.jsx          # Contact form with validation & toasts
│   │   ├── Footer.jsx           # Back-to-top button & footer links
│   │   └── Toast.jsx            # Micro notification toast alert
│   ├── context/
│   │   └── ThemeContext.jsx     # Dark/Light mode theme state manager
│   ├── data/
│   │   └── portfolioData.js     # ⚙️ CENTRAL DATA CONFIGURATION FILE
│   ├── App.jsx                  # Main application layout & active section tracker
│   ├── index.css                # Tailwind directives & custom scrollbar
│   └── main.jsx                 # React root entry
├── index.html                   # HTML entry point & Google Fonts
├── tailwind.config.js           # Tailwind design tokens & dark mode class config
├── vite.config.js               # Vite config
├── package.json                 # Project dependencies & scripts
└── README.md                    # Project documentation
```

---

## ⚙️ Customization Guide

To personalize this portfolio for yourself, edit **`src/data/portfolioData.js`**:

```javascript
export const portfolioData = {
  personal: {
    name: "Your Name",
    title: "Your Title",
    githubUsername: "your-github-username",
    email: "your-email@example.com",
    linkedinUrl: "https://linkedin.com/in/your-profile",
    resumeUrl: "/resume.pdf"
  },
  // Update your skills, projects, education, certifications, and achievements here!
};
```

---

## ⚙️ How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/srirangamraghavan-bit/weather-and-sorting-apps.git
cd weather-and-sorting-apps
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Create production build
```bash
npm run build
```

---

## 🚀 Deployment Instructions

### Deploying to Vercel (Recommended)
1. Push your repository to GitHub.
2. Go to [Vercel Dashboard](https://vercel.com) and click **"New Project"**.
3. Import your GitHub repository.
4. Select **Vite** as Framework Preset.
5. Click **Deploy**. Vercel will build and host your portfolio automatically.

### Deploying to Netlify
1. Log in to [Netlify](https://netlify.com).
2. Click **"Add new site"** -> **"Import an existing project"**.
3. Set Build Command to `npm run build` and Publish directory to `dist`.
4. Click **Deploy**.

---

## 🔗 Live Demo & Links

* **Live Portfolio Website**: [https://sss-raghavan-portfolio.vercel.app](https://sss-raghavan-portfolio.vercel.app) *(Placeholder)*
* **GitHub Repository**: [https://github.com/srirangamraghavan-bit/weather-and-sorting-apps](https://github.com/srirangamraghavan-bit/weather-and-sorting-apps)

---

## 📄 License

This project is licensed under the MIT License - feel free to customize and use it for your own developer portfolio!
