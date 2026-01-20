# Contract Manager Pro 🎍

A professional frontend-based **Contract Management Platform** for creating, managing, and tracking contracts using reusable blueprints.  

**Live Demo:** [Add your hosting link here]

---

## Assignment Objective

Build a frontend-based Contract Management Platform from scratch that demonstrates:  

- Product thinking  
- UI/UX design  
- State management  
- Clean code architecture  

---

## Features

### Blueprint Management
- Create blueprints (reusable contract templates)  
- Supported field types: Text, Date, Signature, Checkbox, Select  
- Add, edit, and remove fields  
- Store blueprint metadata (type, label, position)  

### Contract Management
- Generate contracts from existing blueprints  
- Fill in field values  
- Contract lifecycle management: `Created → Approved → Sent → Signed → Locked`  
- Revoked contracts cannot be progressed further  

### Dashboard
- List all contracts with details:  
  - Contract Name  
  - Blueprint Name  
  - Status  
  - Created Date  
- Filter contracts by status  
- Action buttons to view or change status  

### UI Enhancements
- Professional UI with gradient backgrounds and animations  
- Centered content in cards/boxes  
- Responsive and mobile-friendly  
- Icons for Blueprint, Contract, and Dashboard  

---

## Screenshots

> Replace these with your actual screenshots after running the app  

**Blueprint Page**  
![Blueprint Screenshot](./src/screenshot/Screenshot%202026-01-20%20165125.png)  

**Contract Page**  
![Contract Screenshot](./src/screenshot/Screenshot%202026-01-20%20165135.png)  

**Dashboard Page**  
![Dashboard Screenshot](./src/screenshot/Screenshot%202026-01-20%20165143.png)  

---

## Tech Stack

- **Frontend:** React + TypeScript  
- **State Management:** React Hooks (`useState`)  
- **CSS:** Modular `.css` files per page + `App.css` for global styling  
- **Icons:** PNG icons stored in `src/assets`  
- **Hosting:** [Add your live hosting link here]  

---

## Folder Structure

src/
├─ assets/
│   ├─ blueprint.png
│   ├─ contract.png
│   └─ dashboard.png
├─ pages/
│   ├─ BlueprintPage.tsx
│   ├─ ContractPage.tsx
│   ├─ DashboardPage.tsx
│   └─ css/
│       ├─ BlueprintPage.css
│       ├─ ContractPage.css
│       └─ DashboardPage.css
├─ models.ts
├─ App.tsx
└─ App.css

## Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/VaishnaviBhawar/Contract-Manager-Pro-.git
cd Contract-Manager-Pro




