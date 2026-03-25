# Twilio Personal Assistant

## Project Goals
Explore Twilio Assistants. Build an agent, give it knowledge, tools and prompt engineering to 
answer voice calls, redirect them to me, and send me an email noting the call details. I also added
chat capability on my portfolio site ( yet to come ).

## Scope:
- Assistant can answer questions about my resume
- Assistant can redirect the call to my phone
- Assistant can collect info and email me details
- Assistant works fairly reliably over voice and chat

## Dependencies
- Twilio
- Node.js >= 22 
- [Serverless Toolkit](https://www.twilio.com/docs/labs/serverless-toolkit)
- Twilio-cli

## Status
Project goal met, project is now deprecated and likely will not receive any other updates.

## Next Steps
I am working with Twilio Conversation Relay next. This is a more robust service that Twilio 
provides within their platform. It is a more customizeable approach for integrating AI into 
voice channels. 

This system allows one to create a web socket service which provides a low latency approach 
for integrating with custom AI agents. This service can then be reused across other channels.
