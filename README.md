# Simple Expense Tracker

A beautiful, functional expense tracker built entirely with Vanilla JavaScript, HTML, and CSS. This application allows users to log their income and expenses, view a beautiful breakdown chart, and track their total balance securely in their local browser.

## Features

- **Dashboard:** Instantly see your total balance, income, and expenses at a glance
- **Visual Analytics:** Beautiful donut chart automatically generated based on expense categories using Chart.js
- **Transaction Flow:** easily add income streams or expenditures with respective categories
- **Local Storage Integration:** Persists everything directly in your browser's Local Storage without requiring a backend
- **Sleek UI:** Professional dashboard aesthetic with a focus on usability and fast interactions

## How It Works

```mermaid
flowchart TD
    A[User Enters Transaction] --> B[HTML Form Capture]
    B --> C[Validate Income vs Expense]
    C --> D[Save to Browser 'localStorage']
    D --> E[Trigger UI Re-render Phase]
    E --> F[Update Top Balance Cards]
    E --> G[Update Transactions Table Listing]
    E --> H[Format Data for Chart.js]
    H --> I[Re-draw Expense Donut Chart]
```

## Getting Started

### Prerequisites

None. No installation required.

### Installation

```bash
git clone https://github.com/Darkshaz/expense-tracker.git
cd expense-tracker
```

Open `index.html` in your favorite web browser.

## Tech Stack

- **Frontend Core:** HTML5, CSS3, Vanilla JS
- **Data Persistence:** LocalStorage API
- **Charts:** Chart.js
- **Icons:** FontAwesome

## License

MIT License
