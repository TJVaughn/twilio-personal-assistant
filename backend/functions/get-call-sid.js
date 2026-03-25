const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";

exports.handler = async function(context, event, callback) {
    const client = context.getTwilioClient();


    const calls = await client.calls.list({ status: "in-progress" });
    if (calls.length === 0) {
        return callback(null, { channel: "chat", callSid: null })
    }
    console.log("Current call: " + JSON.stringify(calls?.[0]));
    const callSid = calls[0]?.sid;
    return callback(null, { callSid, channel: "voice" });
};

