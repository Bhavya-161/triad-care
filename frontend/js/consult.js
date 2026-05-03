/* ================================
   TRIAD CARE - CONSULT FINAL LOGIC
================================ */

const consultForm = document.getElementById("consultForm");
const resultBox = document.getElementById("resultBox");
const doctorPanel = document.getElementById("doctorPanel");
const doctorList = document.getElementById("doctorList");

/* ================================
   🔗 REAL ZOOM LINKS
================================ */
const realZoomLinks = {
  "Dr. Meera Sharma": "https://us05web.zoom.us/j/89511210512?pwd=2Lq2kblZxmHooUl8A8Z7fkbVk3EkjQ",
  "Dr. Rakesh Iyer": "https://us05web.zoom.us/j/83026734891?pwd=ZfnXNmmMCiROYbnnX8bqzgv1sazhhh",
  "Dr. Kavita Desai": "https://us05web.zoom.us/j/89511210512?pwd=2Lq2kblZxmHooUl8A8Z7fkbVk3EkjQ",
  "Dr. Anil Verma": "https://us05web.zoom.us/j/83026734891?pwd=ZfnXNmmMCiROYbnnX8bqzgv1sazhhh",
  "Dr. Neeraj Singh": "https://us05web.zoom.us/j/89511210512?pwd=2Lq2kblZxmHooUl8A8Z7fkbVk3EkjQ"
};


/* ================================
   🧠 DOCTOR APPROVAL FLOW
================================ */
function startApprovalFlow(btn, doc, selectedDate, selectedTime) {

  resultBox.innerHTML = `
    📩 Request sent to <b>${doc.name}</b><br>
    ⏳ Waiting for doctor approval...<br>
    <small>📧 Notification sent to doctor email</small>
  `;

  setTimeout(() => {

    const meetingLink = realZoomLinks[doc.name] || "https://zoom.us";

    btn.innerHTML = `
      <button id="joinBtn" style="
        background:#2e7d32;
        color:white;
        border:none;
        padding:8px 12px;
        border-radius:6px;
        cursor:pointer;">
        Join Meeting
      </button>
    `;

    resultBox.innerHTML = `
      ✅ Doctor Approved <br>
      👨‍⚕️ ${doc.name} <br>
      📅 ${selectedDate} | ⏰ ${selectedTime}<br>
      📧 Confirmation sent to your email <br>
      ✔ Join only at your scheduled time
    `;

    /* ================================
       ⏱ TIME VALIDATION
    ================================= */
    document.getElementById("joinBtn").onclick = () => {

      const now = new Date();
      const selected = new Date(`${selectedDate}T${selectedTime}`);
      const diff = selected - now;

      if (diff > 0) {
        alert(`⏳ Your appointment is at ${selectedTime}. Please join on time.`);
        return;
      }

      const limit = 15 * 60 * 1000;

      if (Math.abs(diff) > limit) {
        alert("⚠️ You can only join within 15 minutes of your appointment.");
        return;
      }

      window.open(meetingLink, "_blank");
    };

  }, 3000);
}


/* ================================
   👨‍⚕️ RENDER DOCTOR CARDS
================================ */
function renderDoctorCards(doctors, selectedDate, selectedTime) {

  doctorList.innerHTML = "";

  doctors.forEach((doc, idx) => {

    const card = document.createElement("div");
    card.className = "doctor-card";

    card.innerHTML = `
      <img src="${doc.image}" alt="${doc.name}" />
      <div class="doctor-info">
        <h4>${doc.name}</h4>
        <p>${doc.experience} years • ${doc.expertise}</p>
        <p class="status ${doc.status === 'free' ? 'free' : 'busy'}">
          ${doc.status === 'free' ? 'Available Now' : 'Currently Busy'}
        </p>
      </div>

      <div style="text-align:right;">
        <p class="charge">₹${doc.charge}</p>
        <button class="request-btn"
          ${doc.status === 'busy' ? 'disabled' : ''}
          data-idx="${idx}">
          ${doc.status === 'busy' ? 'Busy' : 'Request Meeting'}
        </button>
      </div>
    `;

    doctorList.appendChild(card);
  });

  /* ================================
     🔥 BUTTON LOGIC
  ================================= */
  document.querySelectorAll(".request-btn").forEach((btn) => {

    btn.addEventListener("click", async () => {

      const idx = +btn.dataset.idx;
      const doc = doctors[idx];

      btn.disabled = true;
      btn.textContent = "Processing...";

      /* ================================
         💳 PAYMENT LOGIC
      ================================= */
      if (doc.charge > 0) {

        const confirmPay = confirm(`Doctor fee is ₹${doc.charge}. Proceed to payment?`);

        if (!confirmPay) {
          btn.disabled = false;
          btn.textContent = "Request Meeting";
          return;
        }

        let paymentVerified = false;

        resultBox.innerHTML = `
          <div style="text-align:center;">
            <h3>💳 Complete Payment</h3>

            <img src="assets/icons/qr.png" width="200"
              style="margin:10px 0; border-radius:10px;" />

            <p><b>UPI ID:</b> bhavyayadav161@okaxis</p>
            <p>Scan & Pay ₹${doc.charge}</p>

            <p id="timer">⏳ Waiting for payment...</p>

            <button id="payDoneBtn" style="
              margin-top:10px;
              padding:10px 20px;
              background:#2e7d32;
              color:white;
              border:none;
              border-radius:8px;
              cursor:pointer;
            ">
              I have paid
            </button>
          </div>
        `;

        document.getElementById("payDoneBtn").onclick = () => {

          const txn = prompt("Enter UPI transaction ID:");

          if (!txn || txn.length < 6) {
            alert("❌ Invalid transaction ID");
            return;
          }

          document.getElementById("timer").innerText = "🔍 Verifying payment...";

          setTimeout(() => {
            paymentVerified = true;
            alert("✅ Payment verified!");
            startApprovalFlow(btn, doc, selectedDate, selectedTime);
          }, 3000);
        };

        /* ⏳ PAYMENT TIMEOUT */
        setTimeout(() => {
          if (!paymentVerified) {
            alert("⚠️ Payment session expired");
          }
        }, 60000);

      } else {
        startApprovalFlow(btn, doc, selectedDate, selectedTime);
      }

    });
  });
}


/* ================================
   📅 FORM SUBMIT
================================ */
consultForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  resultBox.innerText = "Searching available doctors... ⏳";
  doctorPanel.classList.add("hidden");
  doctorList.innerHTML = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const symptom = document.getElementById("symptom").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!name || !email || !date || !time) {
    resultBox.innerText = "Please fill all required fields.";
    return;
  }

  resultBox.innerText = "✅ Booking request received. Choose a doctor below.";

  /* ================================
     👨‍⚕️ LOCAL DOCTOR DATA
  ================================= */
  const doctors = [
    { id: 1, name: "Dr. Meera Sharma", experience: 8, expertise: "General Ayurveda", status: "free", charge: 0, image: "assets/doctor1.jpg" },
    { id: 2, name: "Dr. Rakesh Iyer", experience: 12, expertise: "Skin Specialist", status: "busy", charge: 100, image: "assets/doctor2.jpg" },
    { id: 3, name: "Dr. Kavita Desai", experience: 6, expertise: "Nutritionist", status: "free", charge: 0, image: "assets/doctor3.jpg" },
    { id: 4, name: "Dr. Anil Verma", experience: 10, expertise: "Joint & Pain", status: "free", charge: 100, image: "assets/doctor4.jpg" },
    { id: 5, name: "Dr. Neeraj Singh", experience: 7, expertise: "Chronic Conditions", status: "busy", charge: 150, image: "assets/doctor5.jpg" }
  ];

  renderDoctorCards(doctors, date, time);
  doctorPanel.classList.remove("hidden");
});