import React from "react";

const Footer = () => (
    <footer
        style={{
            background: "linear-gradient(90deg, #4e54c8 0%, #8f94fb 100%)",
            color: "#fff",
            padding: "10px 0",
            textAlign: "center",
            boxShadow: "0 -2px 8px rgba(0,0,0,0.05)",
            position: "fixed",
            left: 0,
            bottom: 0,
            width: "100%",
            fontFamily: "Segoe UI, Arial, sans-serif",
            letterSpacing: "0.5px",
            zIndex: 100,
        }}
    >
        <div style={{ fontSize: "1.1rem", marginBottom: "6px" }}>
            User Management Application
        </div>
        <div style={{ fontSize: "0.85rem", opacity: 0.75 }}>
            &copy; {new Date().getFullYear()} All rights reserved.
        </div>
        <div style={{ marginTop: "5px", fontSize: "0.6rem" }}>
            <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    color: "#fff",
                    textDecoration: "underline",
                    opacity: 0.8,
                    margin: "0 8px",
                }}
            >
                GitHub
            </a>
            |
            <a
                href="mailto:support@example.com"
                style={{
                    color: "#fff",
                    textDecoration: "underline",
                    opacity: 0.8,
                    margin: "0 8px",
                }}
            >
                Contact Support
            </a>
        </div>
    </footer>
);

export default Footer;