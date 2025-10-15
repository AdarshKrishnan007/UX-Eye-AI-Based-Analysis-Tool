# UX Eye AI Based Analysis Tool

**UX Eye AI** is an intelligent accessibility and UX feedback assistant that helps designers and developers understand website usability issues in **plain, human-readable language**. It integrates with the [reimagineweb.dev](https://reimagineweb.dev) API to analyze websites for accessibility, readability, color contrast, and layout issues, then presents actionable insights visually and via a report.

---

## 🎯 Goal
Make website usability and accessibility understandable for everyone. UX Eye AI highlights critical issues, explains them in simple language, and provides recommendations, helping teams improve UX quickly.

---

## 🧩 Core Features

1. **Website Analysis Integration**
   - Fetches website analysis data from the reimagineweb.dev API.
   - Detects issues like low contrast text, poor readability fonts, unlabeled images, missing alt tags, and layout spacing problems.

2. **AI Explanation Engine**
   - Converts technical issues into **plain English** explanations.
   - Example outputs:
     - “Your paragraph text color (#999) is too light on a white background, making it hard to read.”
     - “The heading font size is too small compared to the subheading, which may confuse users.”
     - “This page lacks alt text for 3 images — screen reader users may not understand your visuals.”

3. **Visual Overlay Feedback**
   - Highlights problematic areas directly on the webpage or within a report panel.
   - Red outlines for low-contrast elements, spacing issues, or unlabeled images.

4. **Report Summary Panel**
   - Categorizes issues: Contrast, Text, Images, Layout.
   - Provides **AI-written recommendations** for each category.
   - Exportable as **JSON** for sharing or team collaboration.

---

## 📷 Screenshot of ReimagineWeb Analysis

![ReimagineWeb Analysis Screenshot](./Screeshot_of_Analysis_by_reimagineweb/AnalysisBy_reimagineweb.dev.jpeg)  
*Screenshot showing suggested actions and analysis summary provided by reimagineweb.dev.*

---

## 💻 Tech Stack
- **Frontend:** React.js + Custom CSS
- **API:** reimagineweb.dev
- **Optional Backend:** Node.js/Express (for saving reports, if required)

---

## 🚀 Getting Started

1. Clone the repository:
      ```bash
     git clone https://github.com/yourusername/ux-eye-ai.git
     cd ux-eye-ai 

2. Install dependencies:
     ```bash
     npm install

3. Start the development server:
     ```bash
     npm run dev
4. Open http://localhost:5173 in your browser.

5. Enter a website URL to analyze and see UX & accessibility insights instantly.
