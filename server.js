const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/send-sms', async (req, res) => {
    const { phoneNumber, message } = req.body;
    const apiKey = "nfJ0A1OHrulZXTjde79VkGN2LpsbPhUoSY6B3t8FKqaRMiQ5ym1wjunvytVEfM72UpaRbSWkmgcqB8Dl";

    try {
        const response = await axios({
            method: 'post',
            url: 'https://www.fast2sms.com/dev/bulkV2',
            headers: { "authorization": apiKey },
            data: {
                "route": "q",
                "message": message,
                "language": "english",
                "numbers": phoneNumber,
            }
        });
        res.json({ success: true, data: response.data });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));