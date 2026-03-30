import React, { useState } from "react";
import Landing from "./pages/landing";
import Profile from "./pages/profile";
import "./App.css";

export default function App() {
    const [walletUser, setWalletUser] = useState(null);

    const handleConnect = (user) => {
        setWalletUser(user);
    };

    const handleDisconnect = () => {
        setWalletUser(null);
    };

    return walletUser ? (
        <Profile walletUser={walletUser} onDisconnect={handleDisconnect} />
    ) : (
        <Landing onConnect={handleConnect} />
    );
}