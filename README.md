# FoodApp - A Manifest-Powered Application

This is a complete food ordering application built with React and powered entirely by a Manifest backend. It allows users to browse restaurants, view menus, and for restaurant owners to manage their establishments.

## ✨ Features

- **User Authentication**: Secure signup and login for customers and restaurant owners.
- **Restaurant Listings**: Publicly browsable list of all restaurants.
- **Menu Management**: Restaurant owners can add, update, and remove menu items.
- **Ownership Control**: Policies ensure only owners can manage their specific restaurant.
- **Admin Panel**: A complete backend interface at `/admin` for managing all data, users, and settings.

## 🚀 Getting Started

This project is set up to work with a Manifest backend. Follow the setup guide to get your local environment running.

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository.
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

## 🤖 Backend by Manifest

This application's backend is defined in the `manifest.yml` file. Manifest automatically generates:

- A secure REST API.
- A complete database schema.
- An administrative user interface.
- User authentication and access control policies.

There is no need to write any backend code. To learn more, visit the [Manifest Documentation](https://docs.mnfst.io).
