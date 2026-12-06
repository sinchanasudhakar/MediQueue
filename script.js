
// MEDIQUEUE - COMPLETE JAVASCRIPT
// =====================================

// Homepage navigation
function bookToken() {
    window.location.href = "login.html";
}

function checkQueue() {
    window.location.href = "login.html";
}

function showLogin() {
    window.location.href = "login.html";
}


// Login and registration navigation
function showLoginForm() {
    document.getElementById("loginSection")?.classList.remove("hidden");
    document.getElementById("registerSection")?.classList.add("hidden");

    document.getElementById("loginTab")?.classList.add("active");
    document.getElementById("registerTab")?.classList.remove("active");
}

function showRegisterForm() {
    document.getElementById("registerSection")?.classList.remove("hidden");
    document.getElementById("loginSection")?.classList.add("hidden");

    document.getElementById("registerTab")?.classList.add("active");
    document.getElementById("loginTab")?.classList.remove("active");
}


// Switch between email and phone login
function showEmailLogin() {
    document.getElementById("emailForm")?.classList.remove("hidden");
    document.getElementById("phoneForm")?.classList.add("hidden");

    document.getElementById("emailTab")?.classList.add("active");
    document.getElementById("phoneTab")?.classList.remove("active");
}

function showPhoneLogin() {
    document.getElementById("phoneForm")?.classList.remove("hidden");
    document.getElementById("emailForm")?.classList.add("hidden");

    document.getElementById("phoneTab")?.classList.add("active");
    document.getElementById("emailTab")?.classList.remove("active");
}


// Demo OTP - no real SMS is sent
let demoOTP = "";

function sendOTP() {
    const phone = document.getElementById("phoneNumber").value.trim();
    const message = document.getElementById("otpMessage");

    if (!/^[0-9]{10}$/.test(phone)) {
        message.textContent = "Enter a valid 10-digit mobile number.";
        return;
    }

    const patient = JSON.parse(
        localStorage.getItem("mediQueueRegisteredPatient") || "{}"
    );

    if (!patient.phone || patient.phone !== phone) {
        message.textContent = "This mobile number is not registered. Please register first.";
        return;
    }

    demoOTP = "123456";

    document.getElementById("otpArea").classList.remove("hidden");
    message.textContent = "Demo OTP: 123456. No SMS has been sent.";
}

function verifyOTP() {
    const enteredOTP = document.getElementById("otpInput").value.trim();
    const phone = document.getElementById("phoneNumber").value.trim();
    const message = document.getElementById("otpMessage");

    const patient = JSON.parse(
        localStorage.getItem("mediQueueRegisteredPatient") || "{}"
    );

    if (patient.phone !== phone) {
        message.textContent = "Please enter your registered mobile number.";
        return;
    }

    if (enteredOTP === demoOTP && demoOTP !== "") {
        localStorage.setItem("mediQueuePatient", JSON.stringify(patient));
        window.location.href = "dashboard.html";
    } else {
        message.textContent = "Incorrect OTP. Please try again.";
    }
}


// =====================================
// PATIENT REGISTRATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("fullName").value.trim();
            const age = document.getElementById("age").value;
            const gender = document.getElementById("gender").value;
            const phone = document.getElementById("registerPhone").value.trim();
            const email = document.getElementById("registerEmail").value.trim();
            const password = document.getElementById("registerPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (!name || !age || !gender || !phone || !email) {
                alert("Please fill in all required details.");
                return;
            }

            if (password.length < 6) {
                alert("Password must contain at least 6 characters.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            if (!/^[0-9]{10}$/.test(phone)) {
                alert("Enter a valid 10-digit mobile number.");
                return;
            }

            const patient = {
                name: name,
                age: age,
                gender: gender,
                phone: phone,
                email: email,
                password:password
            };

            localStorage.setItem(
                "mediQueueRegisteredPatient",
                JSON.stringify(patient)
            );

            localStorage.setItem(
                "mediQueuePatient",
                JSON.stringify(patient)
            );

            alert("Demo registration successful!");

            window.location.href = "dashboard.html";
        });
    }


    // =====================================
    // PATIENT EMAIL LOGIN
    // =====================================

    const emailForm = document.getElementById("emailForm");

if (emailForm) {
    emailForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const patient = JSON.parse(
            localStorage.getItem("mediQueueRegisteredPatient") || "{}"
        );

        if (!patient.email || patient.email.toLowerCase() !== email.toLowerCase()) {
            alert("Please register first using this email address.");
            return;
        }

        if (patient.password !== password) {
            alert("Incorrect password.");
            return;
        }

        localStorage.setItem("mediQueuePatient", JSON.stringify(patient));
        window.location.href = "dashboard.html";
    });
}


    // =====================================
    // PHC DEPARTMENT DETAILS
    // =====================================

    const departmentCodes = {
        "General Medicine": "GM",
        "Pediatrics": "PD",
        "Maternal Health": "MH",
        "Dental Care": "DC",
        "Immunization": "IM"
    };


    // Get saved bookings
    function getBookings() {
        return JSON.parse(
            localStorage.getItem("mediQueueBookings") || "[]"
        );
    }

    // Save bookings
    function saveBookings(bookings) {
        localStorage.setItem(
            "mediQueueBookings",
            JSON.stringify(bookings)
        );
    }


    // Get today's date
    function getLocalDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


    // Generate token number
    function generateToken(department, date) {
        const bookings = getBookings();

        const sameQueue = bookings.filter(function (booking) {
            return booking.department === department &&
                   booking.date === date;
        });

        const nextNumber = sameQueue.length + 1;
        const prefix = departmentCodes[department];

        return prefix + "-" + String(nextNumber).padStart(3, "0");
    }


    // =====================================
    // PATIENT DASHBOARD
    // =====================================

    function loadPatientDashboard() {
        const patient = JSON.parse(
            localStorage.getItem("mediQueuePatient") || "{}"
        );

        const nameElement = document.getElementById("patientName");

        if (nameElement) {
            nameElement.textContent = patient.name || "Patient";
        }

        loadBookingHistory();
    }


    // =====================================
    // BOOK TOKEN
    // =====================================

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {
        const visitDate = document.getElementById("visitDate");

        visitDate.min = getLocalDate();
        visitDate.value = getLocalDate();

        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const department =
                document.getElementById("department").value;

            const date = visitDate.value;

            if (!department || !date) {
                alert("Please select a department and visit date.");
                return;
            }

            if (date < getLocalDate()) {
                alert("Please select today or a future date.");
                return;
            }

            const patient = JSON.parse(
                localStorage.getItem("mediQueuePatient") || "{}"
            );

            if (!patient.name) {
                alert("Please log in first.");
                window.location.href = "login.html";
                return;
            }

            const bookings = getBookings();

// Prevent duplicate booking
const alreadyBooked = bookings.some(function (booking) {
    return booking.patientPhone === patient.phone &&
           booking.department === department &&
           booking.date === date &&
           booking.status !== "Cancelled";
});

if (alreadyBooked) {
    alert("You have already booked a token for this department and date.");
    return;
}

const sameQueue = bookings.filter(function (booking) {
    return booking.department === department &&
           booking.date === date &&
           booking.status !== "Cancelled";
});

            const position = sameQueue.length + 1;
            const token = generateToken(department, date);

            const newBooking = {
                token: token,
                department: department,
                date: date,
                patientName: patient.name,
                patientPhone: patient.phone || "",
                position: position,
                status: "Waiting",
                createdAt: new Date().toISOString()
            };

            bookings.push(newBooking);
            saveBookings(bookings);

            showToken(newBooking);

            document.getElementById("bookingMessage").textContent =
                "Your token has been generated successfully!";

            loadBookingHistory();
        });
    }


    // =====================================
    // DISPLAY TOKEN DETAILS
    // =====================================

    function showToken(booking) {
        document.getElementById("tokenCard").classList.remove("hidden");

        const waitingMinutes = (booking.position - 1) * 10;

        document.getElementById("tokenNumber").textContent =
            booking.token;

        document.getElementById("tokenDepartment").textContent =
            booking.department;

        document.getElementById("tokenDate").textContent =
            booking.date;

        document.getElementById("queuePosition").textContent =
            booking.position;

        document.getElementById("waitingTime").textContent =
            waitingMinutes + " minutes (estimated)";

        document.getElementById("tokenStatus").textContent =
            booking.status;

        document.getElementById("statToken").textContent =
            booking.token;

        document.getElementById("statPosition").textContent =
            booking.position;

        document.getElementById("statWait").textContent =
            waitingMinutes + " min";

        document.getElementById("queueSummary").textContent =
            "Your position in " + booking.department +
            " is " + booking.position +
            ". Estimated waiting time: " +
            waitingMinutes + " minutes.";
    }


    // =====================================
    // BOOKING HISTORY
    // =====================================

    function loadBookingHistory() {
        const history = document.getElementById("bookingHistory");

        if (!history) return;

        const patient = JSON.parse(
            localStorage.getItem("mediQueuePatient") || "{}"
        );

        const bookings = getBookings().filter(function (booking) {
            return booking.patientPhone === (patient.phone || "") &&
                   booking.patientName === (patient.name || "");
        });

        if (bookings.length === 0) {
            history.innerHTML = "<p>No previous bookings yet.</p>";
            return;
        }

        history.innerHTML = "";

        bookings.slice().reverse().forEach(function (booking) {
            const item = document.createElement("div");
            item.className = "history-item";

            const title = document.createElement("strong");
            title.textContent = booking.token;

            const details = document.createElement("p");

            details.textContent =
                booking.department + " | " +
                booking.date + " | " +
                booking.status;

            item.appendChild(title);
            item.appendChild(details);

            history.appendChild(item);
        });
    }


    // Load dashboard only on dashboard page
    if (document.getElementById("bookingForm")) {
        loadPatientDashboard();
    }

});
function checkQueueStatus() {

    const patient = JSON.parse(
        localStorage.getItem("mediQueuePatient") || "{}"
    );

    const bookings = JSON.parse(
        localStorage.getItem("mediQueueBookings") || "[]"
    );

    const myBookings = bookings.filter(booking =>
        booking.patientPhone === (patient.phone || "") &&
        booking.patientName === (patient.name || "")
    );

    if (myBookings.length === 0) {
        document.getElementById("statusMessage").textContent =
            "No bookings found. Please book a token first.";
        return;
    }

    const booking = myBookings[myBookings.length - 1];

    const sameQueue = bookings.filter(item =>
        item.department === booking.department &&
        item.date === booking.date
    ).sort((a, b) => a.position - b.position);

    const currentIndex = sameQueue.findIndex(item =>
        item.token === booking.token
    );

    const waitingAhead = sameQueue.filter((item, index) =>
        index < currentIndex &&
        item.status !== "Completed"
    ).length;

    const serving = sameQueue.find(item =>
        item.status === "Called"
    );

    document.getElementById("myToken").textContent =
        booking.token;

    document.getElementById("myDepartment").textContent =
        booking.department;

    document.getElementById("servingToken").textContent =
        serving ? serving.token : "None";

    document.getElementById("patientsAhead").textContent =
        booking.status === "Completed" ? 0 : waitingAhead;

    document.getElementById("estimatedWait").textContent =
        (booking.status === "Completed" ? 0 : waitingAhead * 10)
        + " minutes";

    document.getElementById("myBookingStatus").textContent =
        booking.status;

    document.getElementById("statusMessage").textContent =
        "Queue status updated successfully!";
}

function displayBookingHistory() {
    const bookings = JSON.parse(
        localStorage.getItem("mediQueueBookings") || "[]"
    );

    const patient = JSON.parse(
        localStorage.getItem("mediQueuePatient") || "{}"
    );

    const myBookings = bookings.filter(booking =>
        booking.patientName === (patient.name || "") &&
        booking.patientPhone === (patient.phone || "")
    );

    const history = document.getElementById("bookingHistory");
    if (!history) return;

    if (myBookings.length === 0) {
        history.innerHTML = "<p>No booking history found.</p>";
        return;
    }

    history.innerHTML = myBookings.map(booking => `
        <div class="history-item">
            <h3>Token: ${booking.token}</h3>
            <p>Department: ${booking.department}</p>
            <p>Date: ${booking.date}</p>
            <p>Status: ${booking.status}</p>

            ${booking.status === "Waiting" ? `
                <button onclick="cancelBooking('${booking.token}')">
                    Cancel Booking
                </button>
            ` : ""}

            <hr>
        </div>
    `).join("");
}

function cancelBooking(token) {
    const bookings = JSON.parse(
        localStorage.getItem("mediQueueBookings") || "[]"
    );

    const booking = bookings.find(item => item.token === token);

    if (!booking || booking.status !== "Waiting") {
        alert("This booking cannot be cancelled.");
        return;
    }

    if (!confirm("Are you sure you want to cancel this booking?")) {
        return;
    }

    booking.status = "Cancelled";

    localStorage.setItem(
        "mediQueueBookings",
        JSON.stringify(bookings)
    );

    displayBookingHistory();
    alert("Booking cancelled successfully.");
}
document.addEventListener("DOMContentLoaded", displayBookingHistory);



// =====================================
// LOGOUT
// =====================================

function logout() {
    localStorage.removeItem("mediQueuePatient");
    window.location.href = "login.html";
}