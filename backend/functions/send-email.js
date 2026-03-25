const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: env.GOOGLE_EMAIL,
        pass: env.GOOGLE_APP_PASS
    }
});

async function sendEmail(callerName, callReason, ani, channel) {
    try {
        console.log("Sending email...");

        const text = channel === "voice" ?
            `Hey! \n${callerName} gave you a call.
            \nCall reason: ${callReason}.
            \nANI: ${ani}`
            : `Hey! \n${callerName} started a chat.
            \nCall reason: ${callReason}.
            \nContact: ${ani}`;

        const info = await transporter.sendMail({
            from: `"My Assistant | ${callerName}" hauck.trevor@gmail.com`,
            to: "hunt.buddy@proton.me",
            subject: channel === "voice" ? "Incoming Call" : "Chat Log",
            text
        });

        console.log("Message sent:", info.messageId);

        return { data: true, error: null };
    } catch (error) {
        return { data: null, error };
    }
}


exports.handler = async function (context, event, callback) {
    try {

        const { personName, inquiryReason, channel } = event;
        console.log(`${personName} started a conversation about ${inquiryReason}. Channel: ${channel}`);
        const callSid = event?.callSid;

        if (!callSid) {

            const client = context.getTwilioClient();

            const calls = await client.calls.list({ status: "in-progress" });

            if (calls.length === 0) {
                channel = "chat";
            } else {
                console.log("Current call: " + JSON.stringify(calls?.[0]?.sid));
                callSid = calls[0]?.sid;
            }
        }
        if (!channel) {
            channel = "chat";
        }
        if (channel === "voice") {
            const client = context.getTwilioClient();
            const call = await client.calls(callSid).fetch();
            console.log(JSON.stringify(call))
            const email = await sendEmail(personName, inquiryReason, call.from, channel);
            if (email.error) {
                console.log(email.error)
                return callback(null, { error: email.error })
            }
            return callback(null, { data: "success" });
        }

        const email = await sendEmail(personName, inquiryReason, event?.contact, channel);
        if (email.error) {
            console.log(email.error)
            return callback(null, { error: email.error })
        }
        callback(null, { data: "success" })

    } catch (error) {
        console.log(error)
        callback(null, { error });

    }
};
