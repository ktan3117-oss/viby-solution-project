
import React from "react";

const iconDrawings = {
    diabetes: (
        <>
            <path d="M12 3C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-11Z" />
            <path d="M9 14h6M12 11v6" />
        </>
    ),

    bone: (
        <>
            <path d="M7 8a2.5 2.5 0 1 1 3-3l4 4 3-3a2.5 2.5 0 1 1 3 3l-4 4-4 4a2.5 2.5 0 1 1-3-3l-4-4a2.5 2.5 0 1 1 2-2Z" />
        </>
    ),

    digestive: (
        <>
            <path d="M12 3v4" />
            <path d="M12 7c-2-2-6-1-6 3 0 2 2 3 2 5s-1 5 4 6c5-1 4-4 4-6s2-3 2-5c0-4-4-5-6-3Z" />
            <path d="M9 11c2-2 4 2 6 0M9 15c2-2 4 2 6 0" />
        </>
    ),

    weight: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 6v6l4 2" />
            <path d="M9 3h6" />
        </>
    ),

    women: (
        <>
            <path d="M12 21v-5" />
            <path d="M12 16c-5 0-8-3-8-7a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-3 7-8 7Z" />
            <path d="M9 21h6" />
        </>
    ),

    respiratory: (
        <>
            <path d="M12 4v8" />
            <path d="M12 12c-2-4-4-6-6-4-2 2-3 8-2 11 2 2 6 1 8-2" />
            <path d="M12 12c2-4 4-6 6-4 2 2 3 8 2 11-2 2-6 1-8-2" />
        </>
    ),

    skin: (
        <>
            <path d="M12 3 14 8 19 6 17 11 22 13 17 15 19 20 14 18 12 23 10 18 5 20 7 15 2 13 7 11 5 6 10 8Z" />
            <circle cx="12" cy="13" r="2" />
        </>
    ),

    hormonal: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 6v12M6 12h12" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),

    sleep: (
        <>
            <path d="M17 4a8 8 0 1 0 3 15A9 9 0 0 1 17 4Z" />
            <path d="M17 5V3M20 8h2" />
        </>
    ),

    thyroid: (
        <>
            <path d="M12 4v5" />
            <path d="M12 9c-2-3-7-3-7 1 0 3 3 5 7 5 4 0 7-2 7-5 0-4-5-4-7-1Z" />
            <path d="M12 15v5" />
        </>
    ),

    men: (
        <>
            <circle cx="10" cy="14" r="6" />
            <path d="m14.5 9.5 6-6M15 3h5v5" />
        </>
    ),

    immunity: (
        <>
            <path d="M12 3 20 6v6c0 5-3 8-8 10-5-2-8-5-8-10V6Z" />
            <path d="M12 7v10M8 12h8" />
        </>
    ),

    hair: (
        <>
            <path d="M7 20c-2-4-2-9 0-13 2-4 8-4 10 0 2 3 1 7 0 10" />
            <path d="M9 4c-1 4 0 7 3 9 2 1 3 3 3 6" />
            <path d="M5 10c-2 3-1 7 1 9" />
            <path d="M18 4c2 2 3 5 2 8" />
        </>
    ),

    pcos: (
        <>
            <path d="M12 3v4" />
            <path d="M12 7c-3-3-7-1-7 3 0 3 3 5 7 5s7-2 7-5c0-4-4-6-7-3Z" />
            <path d="M12 15v6M9 18h6" />
            <circle cx="7" cy="11" r="1" />
            <circle cx="17" cy="11" r="1" />
        </>
    ),

    stress: (
        <>
            <path d="M12 21s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z" />
            <path d="m13 7-3 5h4l-2 5" />
        </>
    ),

    heart: (
        <>
            <path d="M12 20S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z" />
            <path d="M5 12h4l2-3 3 6 2-3h3" />
        </>
    ),

    kidney: (
        <>
            <path d="M9 4C5 3 3 7 4 12c1 5 4 7 7 5 2-2 1-5 1-7 0-3-1-5-3-6Z" />
            <path d="M15 4c4-1 6 3 5 8-1 5-4 7-7 5-2-2-1-5-1-7 0-3 1-5 3-6Z" />
            <path d="M12 10v8" />
        </>
    ),

    preventive: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 5v14M5 12h14" />
            <path d="m8 8 8 8M16 8l-8 8" />
        </>
    ),
};

const labels = {
    diabetes: "Diabetes & blood sugar management",
    bone: "Bone & joint health",
    digestive: "Digestive & gut health",
    weight: "Weight management",
    women: "Women's wellness",
    respiratory: "Respiratory health",
    skin: "Skin health & skincare",
    hormonal: "Hormonal health & balance",
    sleep: "Sleep-related concerns",
    thyroid: "Thyroid-related concerns",
    men: "Men's wellness",
    immunity: "Immunity & general wellness",
    hair: "Hair health & hair fall",
    pcos: "PCOS & menstrual wellness",
    stress: "Stress & mental wellbeing",
    heart: "Heart health",
    kidney: "Kidney & urinary wellness",
    preventive: "Preventive & holistic healthcare",
};

export function WellnessIcon({
    name,
    size = 24,
    color = "currentColor",
    strokeWidth = 1.6,
    className = "",
}) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {iconDrawings[name]}
        </svg>
    );
}

export { labels as wellnessLabels };
export default WellnessIcon;
