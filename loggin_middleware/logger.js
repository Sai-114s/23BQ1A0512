// logging_middleware/logger.js

const getLoggerToken = async () => {
    return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JxMWEwNTEyQHZ2aXQubmV0IiwiZXhwIjoxNzgwNjQzMTAyLCJpYXQiOjE3ODA2NDIyMDIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJjM2NmYzJiYi02MWViLTQ4NDQtODA5ZS0xMDNiNjJlNzE0MTAiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhbmdvdGh1IHNhaSBiYWxhamkgbmF5YWsiLCJzdWIiOiI1OGEzMjZlOS00ZGI2LTQ5ZjktODU3NS0yMzc2YjNiZWYzZjMifSwiZW1haWwiOiIyM2JxMWEwNTEyQHZ2aXQubmV0IiwibmFtZSI6ImFuZ290aHUgc2FpIGJhbGFqaSBuYXlhayIsInJvbGxObyI6IjIzYnExYTA1MTIiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiI1OGEzMjZlOS00ZGI2LTQ5ZjktODU3NS0yMzc2YjNiZWYzZjMiLCJjbGllbnRTZWNyZXQiOiJoamp5Zm5NZHZkVWtlV3R1In0.1gPPs4F312I_ejW-yQLbBmgSn0AkXl2JwkXr2EqdxrM";
};

export const Log = async (stack, level, pkg, message) => {
    const token = await getLoggerToken();
    if (!token) {
        console.error("Cannot send log: authentication failed.");
        return;
    }

    const url = "http://4.224.186.213/evaluation-service/logs";
    const payload = {
        stack: stack,
        level: level,
        package: pkg,
        message: message
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            const data = await response.json();
            console.log("Success! Log created with ID:", data.logID);
        } else {
            console.error("Failed to send log. Status:", response.status);
        }
    } catch (error) {
        console.error("Network error while sending log:", error);
    }
};
