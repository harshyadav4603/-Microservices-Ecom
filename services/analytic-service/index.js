const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "analytic-service",
  brokers: ["0.tcp.in.ngrok.io:19532"], // ngrok public broker address
});

module.exports = kafka;