# 🔗 URL Shortener API

A full-featured URL shortening service built with Node.js, Express, PostgreSQL, and Drizzle ORM. This application allows users to create shortened URLs, manage their links, and track their usage.

## ✨ Features

- 🔐 **User Authentication**: Secure signup and login with JWT tokens
- ✂️ **URL Shortening**: Convert long URLs into short, memorable codes
- 📊 **Link Management**: View, update, and delete your shortened URLs
- 📈 **Click Tracking**: Monitor usage of your shortened links
- 🗄️ **Database Integration**: PostgreSQL with Drizzle ORM for robust data management

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JSON Web Tokens (JWT)
- **Validation**: Zod for schema validation
- **Package Manager**: pnpm
- **Development**: Hot reload with Node.js --watch flag

<div align="left">
    <img src="./public/img/nodejs.svg" width="80" height="80"/>
    <img src="./public/img/expressjs_dark.svg" width="80" height="80"/>
    <img src="./public/img/postgresql.svg" width="80" height="80"/>
    <img src="./public/img/drizzle-orm_dark.svg" width="80" height="80"/>
    <img src="./public/img/jwt.svg" width="80" height="80"/>
    <img src="./public/img/zod.svg" width="80" height="80"/>
    <img src="./public/img/pnpm_dark.svg" width="80" height="80"/>

</div>

## 📁 Project Structure

```
src/
├── controllers/
│   ├── url.controllers.js    # URL management logic
│   └── user.controllers.js   # User authentication logic
├── db/
│   └── index.js             # Database connection
├── middlewares/
│   └── auth.middleware.js   # Authentication middleware
├── models/
│   ├── index.js            # Database models export
│   ├── url.model.js        # URL schema
│   └── user.model.js       # User schema
├── routes/
│   ├── url.routes.js       # URL-related routes
│   └── user.routes.js      # User authentication routes
├── services/
│   ├── url.service.js      # URL business logic
│   └── user.service.js     # User business logic
├── utils/
│   ├── hash.js             # Password hashing utilities
│   └── token.js            # JWT token utilities
├── validation/
│   ├── request.validation.js    # Request validation schemas
│   └── token.validation.js     # Token validation
└── index.js                # Application entry point
```

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- pnpm package manager

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd URL-shortner-pg-drizzle
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/url_shortener
   JWT_SECRET=your-super-secret-jwt-key
   PORT=3000
   BASE_URL=http://localhost:3000
   ```

4. **Set up the database**
   ```bash
   pnpm run db:push
   ```

## 💻 Usage

### 🔧 Development

Start the development server with hot reload:

```bash
pnpm run dev
```

### 🗃️ Database Management

- **Push schema changes**: `pnpm run db:push`
- **Open Drizzle Studio**: `pnpm run db:studio`

## 🛣️ API Endpoints

### 🔑 Authentication Routes

- **POST /api/users/signup** - Register a new user account
- **POST /api/users/login** - Authenticate user and receive JWT token

### 🔗 URL Management Routes

_All URL routes require JWT authentication_

- **POST /api/urls/shorten** - Create a new shortened URL
- **GET /api/urls/codes** - Get all shortened URLs for authenticated user
- **POST /api/urls/update/:id** - Update an existing shortened URL
- **DELETE /api/urls/:id** - Delete a shortened URL
- **GET /api/urls/:shortCode** - Redirect to original URL (public endpoint)

## 🔐 Permission Matrix

| Feature                  | Authenticated User | Anonymous User |
| ------------------------ | :----------------: | :------------: |
| Create Account           |         ✅         |       ✅       |
| Login                    |         ✅         |       ✅       |
| Create Short URLs        |         ✅         |       ❌       |
| View Own URLs            |         ✅         |       ❌       |
| Update Own URLs          |         ✅         |       ❌       |
| Delete Own URLs          |         ✅         |       ❌       |
| Access Redirect URLs     |         ✅         |       ✅       |
| View Other Users' URLs   |         ❌         |       ❌       |
| Modify Other Users' URLs |         ❌         |       ❌       |

## 🔒 Security Features

- 🔐 Password hashing with secure algorithms
- 🎫 JWT-based authentication
- ✅ Input validation with Zod schemas
- 🛡️ Protected routes with authentication middleware
- 🔑 Environment variable configuration for sensitive data

## 🚀 Development Features

- ⚡ Hot reload during development
- 🎯 Type-safe database queries with Drizzle ORM
- 🏗️ Modular architecture with separation of concerns
- 🚨 Comprehensive error handling
- ✨ Request validation middleware

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/amazing-feature`)
3. 💾 Commit your changes (`git commit -m 'Add some amazing feature'`)
4. 📤 Push to the branch (`git push origin feature/amazing-feature`)
5. 🔃 Open a Pull Request

## 👨‍💻 Author

**Aniket Dey** - [@AniketDey06](https://github.com/AniketDey06)

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, create an issue in the GitHub repository or reach out to:

- 📧 Email: meaniketdey@gmail.com
- 🐙 GitHub: [@AniketDey06](https://github.com/AniketDey06)
