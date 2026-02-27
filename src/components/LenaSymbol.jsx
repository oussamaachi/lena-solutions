import React from "react";

const LenaSymbol = ({ size = 32, className = "" }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ overflow: "visible" }}
        >
            <g transform="translate(50, 50) scale(0.9)">
                {/* Layer 3 (Bottom) - Bleu marine profond */}
                <path
                    d="M 0 12 L 35 -6 L 0 -24 L -35 -6 Z"
                    fill="var(--color-blue-dark)"
                    transform="translate(0, 24)"
                />
                {/* Intersection Bottom/Mid - Bleu cyan profond */}
                <path
                    d="M 0 12 L 35 -6 L 0 -24 L -35 -6 Z"
                    fill="var(--color-cyan-deep)"
                    transform="translate(0, 12)"
                    opacity="0.9"
                />
                {/* Layer 2 (Middle) - Bleu moyen */}
                <path
                    d="M 0 12 L 35 -6 L 0 -24 L -35 -6 Z"
                    fill="var(--color-blue-mid)"
                    transform="translate(0, 0)"
                />
                {/* Intersection Mid/Top - Cyan turquoise */}
                <path
                    d="M 0 12 L 35 -6 L 0 -24 L -35 -6 Z"
                    fill="var(--color-cyan)"
                    transform="translate(0, -12)"
                    opacity="0.9"
                />
                {/* Layer 1 (Top) - Bleu ciel clair */}
                <path
                    d="M 0 12 L 35 -6 L 0 -24 L -35 -6 Z"
                    fill="var(--color-blue-light)"
                    transform="translate(0, -24)"
                />
            </g>
        </svg>
    );
};

export default LenaSymbol;
