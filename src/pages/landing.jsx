import React, { useState } from "react";
import { checkConnection } from "../lib/stellar.js";

const truncateAddr = (addr) => addr ? addr.slice(0, 8) + "..." + addr.slice(-4) : "";

export default function Landing({ onConnect }) {
    const [isBusy, setIsBusy] = useState(false);
    const [connectError, setConnectError] = useState(null);

    const handleConnect = async () => {
        setIsBusy(true);
        setConnectError(null);
        try {
            const user = await checkConnection();
            if (user) {
                onConnect(user);
            } else {
                setConnectError("Failed to connect wallet. Please try again.");
            }
        } catch (error) {
            setConnectError(error?.message || "Connection failed");
        } finally {
            setIsBusy(false);
        }
    };

    return (
        <main className="landing" style={{ backgroundImage: "url(/bg.jpg)" }}>
            {/* Navbar */}
            <nav className="landing-navbar">
                <div className="navbar-brand">
                    <span className="navbar-icon">{"\u{1F4E6}"}</span>
                    <h1>Inventory Management</h1>
                </div>
                <button
                    className="btn-navbar-connect"
                    onClick={handleConnect}
                    disabled={isBusy}
                >
                    {isBusy ? "Connecting..." : "Connect Wallet"}
                </button>
            </nav>

            {/* Hero Section */}
            <section className="landing-hero">
                <div className="hero-content">
                    <h2>Welcome to Stellar Inventory</h2>
                    <p>Manage your inventory on the Stellar blockchain</p>
                    {connectError && <p className="error-message">{connectError}</p>}
                </div>
            </section>
        </main>
    );
}
