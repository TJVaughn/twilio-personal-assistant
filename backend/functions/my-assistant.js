
exports.handler = function(context, event, callback) {
    try {

        const currTime = new Date().toTimeString();
        console.log("Currtime: " + currTime);
        const hour = currTime.split(":")[0];

        let officeHours = true;
        if (hour < 12 && hour > 0) {
            officeHours = false;
        }

        const introMessage = `Hi! You've reached Trevor Howcks assistant. 
            You can ask me about his work experience and skills, ${officeHours ? "I can forward your call to him," : ""} or you can leave a message. 
            Can I please have your name?`;

        const output = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Connect>
    <Assistant id="aia_asst_019cede8-eba9-7ef2-a731-9ce07984f7a5" welcomeGreeting="${introMessage}" voice="en-US-Journey-O"></Assistant>
  </Connect>
</Response>`;

        return callback(null, output);
    } catch (error) {
        console.log("error ocurred: " + error)
        return callback(null, "error")
    }
};
