const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";

async function updateCall(twiml, client) {
    const callSids = await client.calls.list({ status: "in-progress" });
    console.log("Current call: " + JSON.stringify(callSids?.[0]));
    const call = await client
        .calls(callSids[0].sid)
        .update({ twiml });

    console.log(call.sid, "redirected");
}

exports.handler = async function(context, event, callback) {
    const client = context.getTwilioClient();
    console.log("event callsid: " + event.callSid)
    let twiml = new Twilio.twiml.VoiceResponse();
    twiml.dial("+17164250134");
    console.log(JSON.stringify(event))
    await updateCall(twiml, client)

    return callback(null, twiml);
};
