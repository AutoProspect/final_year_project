import streamlit as st
import requests

# ---------------- PAGE CONFIG ----------------
st.set_page_config(
    page_title="AI SDR Platform",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# ---------------- STYLES ----------------
st.markdown("""
<style>
.big-title { font-size: 32px; font-weight: 700; }
.subtitle { font-size: 16px; color: #666; }
.card {
    background: white;
    border-radius: 16px;
    padding: 20px;
    box-shadow: 0px 8px 30px rgba(0,0,0,0.05);
}
.badge-green { background:#e6f7f1;color:#0f766e;padding:4px 10px;border-radius:12px;font-size:12px; }
.intent { color:#059669;font-weight:600; }
</style>
""", unsafe_allow_html=True)

# ---------------- HEADER ----------------
st.markdown('<div class="big-title">AI-Powered SDR Platform</div>', unsafe_allow_html=True)
st.markdown('<div class="subtitle">CrewAI • FastAPI • Streamlit</div>', unsafe_allow_html=True)

st.write("")

# ---------------- PROSPECTING AGENT ----------------
st.markdown("### 🔍 Prospecting Agent – Lead Discovery")

left, right = st.columns([1, 2])

with left:
    st.markdown('<div class="card">', unsafe_allow_html=True)
    city = st.text_input("City", value="Mumbai")
    find = st.button("Find Leads")
    st.markdown('</div>', unsafe_allow_html=True)

with right:
    st.markdown('<div class="card">', unsafe_allow_html=True)

    leads = []

    if find:
        with st.spinner("Finding leads..."):
            try:
                res = requests.post(
                    "http://127.0.0.1:8000/prospect",
                    json={"city": city},
                    timeout=15
                )

                # ✅ DIRECT JSON (no json.loads)
                leads = res.json()

            except Exception as e:
                st.error(f"Backend error: {e}")

    if leads:
        st.success(f"Found {len(leads)} leads")

        st.table([
            {
                "Clinic Name": l["company_name"],
                "Email": l["contact_email"] or "—",
                "Source": l["source"]
            }
            for l in leads
        ])

        with st.expander("View Raw JSON"):
            st.json(leads)

    else:
        st.info("Enter a city and click **Find Leads**")

    st.markdown('</div>', unsafe_allow_html=True)

# ---------------- OUTREACH PREVIEW ----------------
st.write("")
st.markdown("### ✉️ Outreach Agent – Email Preview")

c1, c2 = st.columns(2)

with c1:
    st.markdown('<div class="card">', unsafe_allow_html=True)
    st.write("Dear Doctor,")
    st.write(
        "We help dental clinics **increase patient bookings using AI-driven outreach**.\n\n"
        "Would you be open to a quick 15-minute call this week?"
    )
    st.markdown('</div>', unsafe_allow_html=True)

with c2:
    st.markdown('<div class="card">', unsafe_allow_html=True)
    st.write("💬 *Sounds interesting, let’s talk.*")
    st.markdown("**Detected Intent:** <span class='intent'>Interested ✅</span>", unsafe_allow_html=True)
    st.markdown('</div>', unsafe_allow_html=True)
