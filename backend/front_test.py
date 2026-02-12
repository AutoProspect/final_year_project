import streamlit as st
import requests

# ---------------- CONFIG ----------------
FASTAPI_URL = "http://localhost:8000/prospect"

st.set_page_config(
    page_title="OutboundAI Dashboard",
    layout="wide",
)

# ---------------- SIDEBAR ----------------
st.sidebar.title("OutboundAI")

menu = st.sidebar.radio(
    "Navigation",
    [
        "Dashboard",
        "Campaigns",
        "Leads",
        "Analytics",
        "Contacts",
        "Settings",
    ]
)

# ---------------- DASHBOARD ----------------
if menu == "Dashboard":

    st.title("Dashboard Overview")

    # ---- METRICS ROW ----
    col1, col2, col3, col4, col5 = st.columns(5)

    col1.metric(
        label="Total prospects in database",
        value="845,200",
        delta="15% since last month",
    )

    col2.metric(
        label="Active campaigns",
        value="12",
        delta="2 this week",
    )

    col3.metric(
        label="Leads found this week",
        value="2,540",
        delta="8% vs last week",
    )

    col4.metric(
        label="Qualified replies waiting",
        value="18",
        delta="-5 today",
    )

    col5.metric(
        label="Response rate",
        value="12.8%",
        delta="1.5% trend",
    )

    st.divider()

    # ---- ACTION BUTTONS ----
    btn1, btn2, btn3 = st.columns([2, 2, 2])

    with btn1:
        start_campaign = st.button("➕ Start New Campaign")

    with btn2:
        st.button("📄 View Qualified Leads")

    with btn3:
        st.button("✉️ View Sent Emails")

    st.divider()

    # ---- PROSPECT SEARCH ----
    st.subheader("Find New Prospects")

    with st.form("prospect_form"):
        city = st.text_input("Enter City", placeholder="Bangalore, Delhi, Mumbai...")
        submit = st.form_submit_button("Run Prospect Agent")

    if submit:
        if not city.strip():
            st.warning("Please enter a city")
        else:
            with st.spinner("Running SDR Crew..."):
                try:
                    response = requests.post(
                        FASTAPI_URL,
                        json={"city": city},
                        timeout=60,
                    )

                    if response.status_code == 200:
                        result = response.json()["result"]
                        st.success("Prospecting Completed")
                        st.text_area(
                            "Agent Output",
                            result,
                            height=250,
                        )
                    else:
                        st.error("API Error")

                except Exception as e:
                    st.error(f"Connection failed: {e}")

# ---------------- PLACEHOLDER PAGES ----------------
else:
    st.title(menu)
    st.info("This section is under construction 🚧")
