"use client";

import { useState } from "react";

export default function FileUploader() {
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setMessage("");

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
            method: "POST",
            body: formData,
        });

        const json = await res.json();

        if (json.error) setMessage("❌ " + json.error);
        else setMessage("✅ Uploaded: " + json.path);

        setUploading(false);
    }

    return (
        <div>
            <input type="file" accept="application/pdf" onChange={handleUpload} />
            {uploading && <p>Uploading...</p>}
            {message && <p>{message}</p>}
        </div>
    );
}
