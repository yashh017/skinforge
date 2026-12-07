
# SkinForge

SkinForge is a full-stack skincare e-commerce web application. Customers can browse skincare products, add items to their cart, and place orders. An admin panel provides product and order management.

**Live Demo:** https://skinforge-frontend.onrender.com/  
**Backend API:** https://skinforge-lkuz.onrender.com

## Features

### Customer
- Browse available skincare products.
- View product information and images.
- Add products to the cart.
- Place orders and receive order confirmation.

### Admin
- Sign in to the admin panel.
- Add, edit, and delete products.
- Upload product images.
- View customer orders.
- Update order statuses.

> **In progress:** Customer sign-up/sign-in and a customer-specific “My Orders” section for viewing order history and tracking order status.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Builds the interactive user interface |
| Vite | Frontend development server and build tool |
| React Router | Client-side navigation |
| Node.js | Backend JavaScript runtime |
| Express.js | Backend API and routing |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| Cloudinary | Product image storage |
| JWT | Admin authentication |
| bcryptjs | Password hashing |
| Docker | Containerizes the application |
| Nginx | Serves the production frontend |
| Render | Application deployment |

## Application Architecture

The frontend communicates with the backend through API requests. The backend handles application logic and reads or writes data in MongoDB.

```text
Customer / Admin
       |
       v
React Frontend
       |
       v
Express REST API
       |
       +------> MongoDB Atlas
       |
       +------> Cloudinary
```

## Order Workflow

1. A customer browses products and adds items to the cart.
2. The customer submits an order through checkout.
3. The backend retrieves product information from the database and calculates the order total.
4. The order is stored in MongoDB.
5. The admin can view the order and update its status.

## Security

- Admin passwords are hashed using bcryptjs.
- JWT authentication protects admin-only operations.
- Order totals are calculated by the backend using database product information.
- Sensitive configuration is stored in environment variables.
- CORS is configured to allow requests from the intended frontend origin.

## Local Development

### Prerequisites
- Node.js and npm
- Docker Desktop (optional, for running the application with Docker)
- A MongoDB Atlas connection string
- Cloudinary credentials

### 1. Clone the repository

```bash
git clone https://github.com/yashh017/skinforge.git
cd skinforge
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create `backend/.env` and add the required values:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
FRONTEND_URL=http://localhost:5173
```

Create a frontend `.env` file if needed:

```env
VITE_API_URL=http://localhost:5000
```

Do not commit `.env` files or expose credentials in the repository.

### 5. Run the backend

From the `backend` directory:

```bash
npm start
```

### 6. Run the frontend

From the project root, in a separate terminal:

```bash
npm run dev
```

The frontend development server will display its local URL in the terminal.

## Docker

The project includes Docker configuration for the frontend and backend.

To run both services using Docker Compose:

```bash
docker compose up --build
```

The local frontend is configured to use `http://localhost:5000` as its backend API.

## Deployment

SkinForge is deployed on Render using separate Docker-based services for the frontend and backend.

- The frontend is built with Vite and served by Nginx.
- The backend runs on Node.js and Express.
- MongoDB Atlas provides





# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
