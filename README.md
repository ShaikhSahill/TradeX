# TradeX Platform

TradeX is an AI-powered, SEBI-safe, multi-role, real-time stock trading & copy-trading ecosystem.

## Features

- **Dual Roles**: Investor (Follower) and Pro Trader.
- **Real-time Dashboards**: Live charts, PnL tracking, and portfolio management.
- **Copy Trading**: Investors can follow and copy top traders.
- **AI Market Analysis**: AI-generated signals and risk assessment.
- **Marketwatch**: Real-time stock tracking and watchlists.
- **Alpaca Integration**: Real-time paper trading and market data via Alpaca API.
- **Advanced Order Entry**: Market, Limit, SL, and more.

## Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Lightweight Charts, Zustand.
- **Backend**: Node.js, Express, TypeScript, MongoDB, Socket.IO.

## Getting Started

### Prerequisites

- Node.js
- MongoDB (running locally)

### Installation

1.  **Clone the repository** (if applicable).
2.  **Install dependencies**:

    ```bash
    # Server
    cd server
    npm install

    # Client
    cd ../client
    npm install
    ```

### Running the Application

1.  **Start the Server**:

    ```bash
    cd server
    npm run dev
    ```

    The server will run on `http://localhost:5000`.

2.  **Start the Client**:

    ```bash
    cd client
    npm run dev
    ```

    The client will run on `http://localhost:5173`.

## Usage

1.  **Register**: Create an account as an Investor or Trader.
2.  **Login**: Access your respective dashboard.
3.  **Explore**:
    *   **Investors**: Check "Pro Traders" to find traders to copy, view "AI Market" for signals.
    *   **Traders**: Use "Market & Trade" to place orders, view "Tradebook" for history.

## Project Structure

- `client/`: React frontend application.
- `server/`: Node.js backend API.
