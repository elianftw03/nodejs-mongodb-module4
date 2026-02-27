const Card = require("../models/Card");

const generateBizNumber = async () => {
  while (true) {
    const num = Math.floor(100000 + Math.random() * 900000);
    const exists = await Card.findOne({ bizNumber: num });
    if (!exists) return num;
  }
};

module.exports = generateBizNumber;
