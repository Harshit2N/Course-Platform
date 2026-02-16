const aiService = require("./ai.service");

const askAI = async (req, res) => {
    try {
        const result = await aiService.askAI(req.body, req.user);
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = { askAI };
