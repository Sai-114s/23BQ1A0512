// Helper function to assign weight based on notification type
const getWeight = (notificationType) => {
    if (notificationType === "Placement") {
        return 3;
    } else if (notificationType === "Result") {
        return 2;
    } else if (notificationType === "Event") {
        return 1;
    }
    return 0; // Default for unknown types
};

// Helper function to return the provided access token
const getAuthToken = async () => {
    return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JxMWEwNTEyQHZ2aXQubmV0IiwiZXhwIjoxNzgwNjQzMTAyLCJpYXQiOjE3ODA2NDIyMDIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJjM2NmYzJiYi02MWViLTQ4NDQtODA5ZS0xMDNiNjJlNzE0MTAiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhbmdvdGh1IHNhaSBiYWxhamkgbmF5YWsiLCJzdWIiOiI1OGEzMjZlOS00ZGI2LTQ5ZjktODU3NS0yMzc2YjNiZWYzZjMifSwiZW1haWwiOiIyM2JxMWEwNTEyQHZ2aXQubmV0IiwibmFtZSI6ImFuZ290aHUgc2FpIGJhbGFqaSBuYXlhayIsInJvbGxObyI6IjIzYnExYTA1MTIiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiI1OGEzMjZlOS00ZGI2LTQ5ZjktODU3NS0yMzc2YjNiZWYzZjMiLCJjbGllbnRTZWNyZXQiOiJoamp5Zm5NZHZkVWtlV3R1In0.1gPPs4F312I_ejW-yQLbBmgSn0AkXl2JwkXr2EqdxrM";
};

// Main async function to fetch and sort notifications
const getTopNotifications = async () => {
    const url = "http://4.224.186.213/evaluation-service/notifications";
    
    try {
        // Fetch dynamic token
        const token = await getAuthToken();

        // Fetch notifications from the API
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        // Check if the response is ok
        if (!response.ok) {
            console.error("Failed to fetch notifications. Status:", response.status);
            return;
        }

        // Parse the JSON response
        const data = await response.json();
        const notifications = data.notifications;

        // Check if notifications array exists
        if (!Array.isArray(notifications)) {
            console.error("Notifications is not an array");
            return;
        }

        // Sort notifications by weight (descending) and then by timestamp (newest first)
        const sortedNotifications = notifications.sort((a, b) => {
            // Get weights for both notifications (using API casing 'Type')
            const weightA = getWeight(a.Type);
            const weightB = getWeight(b.Type);

            // Compare weights first (higher weight comes first)
            if (weightA !== weightB) {
                return weightB - weightA;
            }

            // If weights are equal, compare timestamps (newest first, using API casing 'Timestamp')
            const dateA = new Date(a.Timestamp);
            const dateB = new Date(b.Timestamp);
            return dateB - dateA;
        });

        // Get the top 10 notifications
        const topTen = sortedNotifications.slice(0, 10);

        // Print to console
        console.log("\n=== TOP 10 NOTIFICATIONS (Sorted by Priority) ===\n");
        console.log(JSON.stringify(topTen, null, 2));
        console.log("\n=== END OF NOTIFICATIONS ===\n");

    } catch (error) {
        console.error("Error fetching notifications:", error);
    }
};

// Call the function
getTopNotifications();
