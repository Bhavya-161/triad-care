import axios from "axios";

const ZOOM_API_KEY = "YOUR_ZOOM_API_KEY";
const ZOOM_API_SECRET = "YOUR_ZOOM_API_SECRET";
const ZOOM_USER_ID = "YOUR_ZOOM_USER_ID";

export const createZoomMeeting = async (topic) => {
  try {
    const token = Buffer.from(`${ZOOM_API_KEY}:${ZOOM_API_SECRET}`).toString("base64");
    const response = await axios.post(
      `https://api.zoom.us/v2/users/${ZOOM_USER_ID}/meetings`,
      {
        topic,
        type: 1,
        settings: { host_video: true, participant_video: true },
      },
      {
        headers: {
          Authorization: `Basic ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.join_url;
  } catch (err) {
    console.error("Zoom Error:", err.message);
    return null;
  }
};
