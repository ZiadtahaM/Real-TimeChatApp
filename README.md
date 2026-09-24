# Real-TimeChatApp

Multi-room real-time chat application with live messaging, user authentication, and persistent chat history.

## Tech Stack

- Server: Node.js, Express
- Real-Time Communication: Socket.IO, WebSockets
- Database: MongoDB, Mongoose
- Authentication: JSON Web Tokens (JWT), bcrypt
- Views and Templates: Pug (Jade), CSS3, Vanilla JavaScript

## Getting Started

### Prerequisites

- Node.js 16 or higher
- MongoDB instance (local or remote)

### Installation and Execution

1. Navigate to the application directory:
   ```bash
   cd myapp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `config/db.js` and `config/jwt.js`.

4. Start the application:
   ```bash
   npm start
   ```
   Open `http://localhost:3000` in your web browser.

## Architecture

![Architecture Overview](architecture.svg)

The application adopts the Model-View-Controller pattern built on Node.js and Express. WebSocket connections are managed by a Socket.IO server mounted on top of the native Node HTTP server, routing chat events and broadcast messages across specific rooms. User authentication is verified via JWT tokens in custom middleware, while Mongoose models define message schemas and user credentials in MongoDB.
