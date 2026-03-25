# Twilio Reporting Dashboard

A Streamlit dashboard for monitoring Twilio usage, billing, and live call activity.

## Features

- 📊 **Usage Analytics** — Breakdown by product category (Calls, SMS, Recordings, etc.)
- 💳 **Billing Overview** — Account balance, cost breakdown, and itemized records
- 📞 **Call Monitoring** — Live in-progress calls + historical call logs with charts

## Setup

### 1. Clone & install dependencies

```bash
cd reporting-dash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Configure credentials

```bash
cp .env.example .env
```

Edit `.env` and fill in your Twilio credentials:

| Variable | Description |
|---|---|
| `TWILIO_ACCOUNT_SID` | Your Account SID from [Twilio Console](https://console.twilio.com) |
| `TWILIO_AUTH_TOKEN` | Your Auth Token from [Twilio Console](https://console.twilio.com) |
| `CALL_MONITOR_REFRESH_INTERVAL` | Seconds between live call refreshes (default: 30) |

### 3. Run the dashboard

```bash
streamlit run app.py
```

The dashboard will open at [http://localhost:8501](http://localhost:8501).

## Project Structure

```
reporting-dash/
├── app.py                  # Streamlit entrypoint & tab navigation
├── twilio_client.py        # Authenticated Twilio client singleton
├── data/
│   ├── __init__.py
│   ├── usage.py            # Usage records fetcher
│   ├── billing.py          # Billing & balance fetcher
│   └── calls.py            # Call logs & live call fetcher
├── components/             # Reusable UI components
├── .env.example            # Environment variable template
├── requirements.txt
└── README.md
```

## Environment Variables

See `.env.example` for all available configuration options.

## License

MIT
