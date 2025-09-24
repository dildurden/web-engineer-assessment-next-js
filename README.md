# Web Engineer Assessment

[![Node Version](https://img.shields.io/badge/node-18.x-green)](https://nodejs.org/)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)]()

## Overview

This repository contains the solution for the **Web Engineer Assessment**, implementing a **React + Next.js (app directory) frontend** with **Login, MFA, and Dashboard pages**. It follows **best practices for component reuse, scalability, and maintainability**.

---

## Features

- **Login Page**
    - Email and password input
    - Validation for empty fields
    - API call to `/api/login`
- **MFA Page**
    - Input for 2FA code
    - Validation for empty code
    - API call to `/api/mfa`

- **Dashboard Page**
    - Displays user-specific data from API
    - Example buttons for navigation
- **Reusable Components**
    - Input, Button, FormError, and other UI components
    - Custom hooks for API calls and state management

---

## Tech Stack

- **Frontend:** React, TypeScript, Next.js (App Directory)
- **State Management:** React hooks
- **Routing:** Next.js `useRouter`

---

## Installation

```bash
# Clone the repo
git clone <repository-url>
cd web-engineer-assessment

# Install dependencies
npm install
# or
yarn install
```

# Start development server

npm run dev
