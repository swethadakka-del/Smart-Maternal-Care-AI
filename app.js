// =====================================================
// SMART MATERNAL CARE
// Frontend JavaScript
// =====================================================

const API_BASE_URL = "http://127.0.0.1:5000";


// =====================================================
// BACKEND CONNECTION CHECK
// =====================================================

async function checkBackendConnection() {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/health`
        );

        if (!response.ok) {
            throw new Error("Backend is not responding");
        }

        const data = await response.json();

        console.log(
            "✅ Backend connected successfully!"
        );

        console.log(data);

    } catch (error) {

        console.error(
            "❌ Backend connection failed:",
            error
        );

        alert(
            "Backend is not connected.\n\n" +
            "Please make sure Flask is running:\n" +
            "python backend\\app.py"
        );
    }
}


// =====================================================
// SHOW MATERNAL RISK FORM
// =====================================================

function showRiskForm() {

    document.getElementById(
        "riskSection"
    ).style.display = "block";

    document.getElementById(
        "donorSection"
    ).style.display = "none";

    document.getElementById(
        "dashboardSection"
    ).style.display = "none";


    window.scrollTo({

        top:
            document.getElementById(
                "riskSection"
            ).offsetTop,

        behavior: "smooth"

    });
}


// =====================================================
// SHOW BLOOD DONOR FORM
// =====================================================

function showDonorForm() {

    document.getElementById(
        "riskSection"
    ).style.display = "none";

    document.getElementById(
        "donorSection"
    ).style.display = "block";

    document.getElementById(
        "dashboardSection"
    ).style.display = "none";


    window.scrollTo({

        top:
            document.getElementById(
                "donorSection"
            ).offsetTop,

        behavior: "smooth"

    });
}


// =====================================================
// SHOW DASHBOARD
// =====================================================

function showDashboard() {

    document.getElementById(
        "riskSection"
    ).style.display = "none";

    document.getElementById(
        "donorSection"
    ).style.display = "none";

    document.getElementById(
        "dashboardSection"
    ).style.display = "block";


    window.scrollTo({

        top:
            document.getElementById(
                "dashboardSection"
            ).offsetTop,

        behavior: "smooth"

    });
}

// =====================================================
// SHOW EMERGENCY RESPONSE
// =====================================================

function showEmergencyForm() {

    document.getElementById("riskSection").style.display = "none";

    document.getElementById("donorSection").style.display = "none";

    document.getElementById("dashboardSection").style.display = "none";

    document.getElementById("emergencySection").style.display = "block";

    window.scrollTo({
        top: document.getElementById("emergencySection").offsetTop,
        behavior: "smooth"
    });
}
// =====================================================
// CLOSE ALL PANELS
// =====================================================

function closePanels() {

    document.getElementById(
        "riskSection"
    ).style.display = "none";

    document.getElementById(
        "donorSection"
    ).style.display = "none";

    document.getElementById(
        "dashboardSection"
    ).style.display = "block";

    document.getElementById(
        "emergencySection"
    ).style.display = "none";

    updateHealthDashboard();

    window.scrollTo({

        top:
            document.getElementById(
                "dashboardSection"
            ).offsetTop,

        behavior: "smooth"

    });
}


// =====================================================
// MATERNAL RISK PREDICTION
// =====================================================

async function predictMaternalRisk(event) {

    event.preventDefault();


    const resultBox =
        document.getElementById("riskResult");

    const riskLevel =
        document.getElementById("riskLevel");

    const riskMessage =
        document.getElementById("riskMessage");


    resultBox.style.display = "block";


    riskLevel.innerText =
        "Analyzing...";

    riskMessage.innerText =
        "AI model is analyzing the provided health information...";


    const age =
        Number(
            document.getElementById("age").value
        );

    const systolic =
        Number(
            document.getElementById("systolic").value
        );

    const diastolic =
        Number(
            document.getElementById("diastolic").value
        );

    const bloodSugar =
        Number(
            document.getElementById("bloodSugar").value
        );

    const temperature =
        Number(
            document.getElementById("temperature").value
        );

    const heartRate =
        Number(
            document.getElementById("heartRate").value
        );


    if (
        !age ||
        !systolic ||
        !diastolic ||
        !bloodSugar ||
        !temperature ||
        !heartRate
    ) {

        riskLevel.innerText =
            "Invalid Input";

        riskMessage.innerText =
            "Please enter all health values correctly.";

        return;
    }


    const patientData = {

        age: age,

        systolic_bp: systolic,

        diastolic_bp: diastolic,

        blood_sugar: bloodSugar,

        body_temperature: temperature,

        heart_rate: heartRate

    };


    console.log(
        "Sending data to backend:",
        patientData
    );


    try {

        const response =
            await fetch(
                `${API_BASE_URL}/api/predict`,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            patientData
                        )
                }
            );


        const data =
            await response.json();


        console.log(
            "Backend prediction:",
            data
        );


        if (
            !response.ok ||
            !data.success
        ) {

            riskLevel.innerText =
                "Prediction Error";

            riskMessage.innerText =
                data.error ||
                "Unable to calculate maternal risk.";

            return;
        }


        riskLevel.innerText =
            `Risk Level: ${data.risk_level}`;


        riskMessage.innerText =
            data.recommendation;

            // Save latest assessment for Health Dashboard
localStorage.setItem(
    "latestMaternalHealth",
    JSON.stringify({
        riskLevel: data.risk_level,
        recommendation: data.recommendation,
        age: age,
        systolic: systolic,
        diastolic: diastolic,
        bloodSugar: bloodSugar,
        temperature: temperature,
        heartRate: heartRate,
        updatedAt: new Date().toLocaleString()
    })
);

            // Update Health Dashboard
const dashboardRiskStatus =
    document.getElementById("dashboardRiskStatus");

if (dashboardRiskStatus) {
    let dashboardIcon = "🟢";

    if (data.risk_level === "MEDIUM") {
        dashboardIcon = "🟡";
    } else if (data.risk_level === "HIGH") {
        dashboardIcon = "🔴";
    }

    dashboardRiskStatus.innerText =
        `${dashboardIcon} ${data.risk_level} RISK`;
}

        resultBox.classList.remove(
            "low-risk",
            "medium-risk",
            "high-risk"
        );


        if (
            data.risk_level === "LOW"
        ) {

            resultBox.classList.add(
                "low-risk"
            );

        }

        else if (
            data.risk_level === "MEDIUM"
        ) {

            resultBox.classList.add(
                "medium-risk"
            );

        }

        else if (
            data.risk_level === "HIGH"
        ) {

            resultBox.classList.add(
                "high-risk"
            );

        }

    }

    catch (error) {

        console.error(
            "Prediction request failed:",
            error
        );

        riskLevel.innerText =
            "Connection Error";

        riskMessage.innerText =
            "Could not connect to the Smart Maternal Care backend. " +
            "Please make sure Flask is running.";
    }
}


// =====================================================
// BLOOD REQUEST
// =====================================================

async function submitBloodRequest(event) {

    event.preventDefault();


    const resultBox =
        document.getElementById(
            "donorResult"
        );

    const resultMessage =
        document.getElementById(
            "donorMessage"
        );


    resultBox.style.display =
        "block";


    resultMessage.innerText =
        "Registering your blood request...";


    const patientName =
        document.getElementById(
            "patientName"
        ).value.trim();


    const bloodGroup =
        document.getElementById(
            "bloodGroup"
        ).value;


    const city =
        document.getElementById(
            "city"
        ).value.trim();


    const units =
        Number(
            document.getElementById(
                "units"
            ).value
        );


    if (
        !patientName ||
        !bloodGroup ||
        !city ||
        !units ||
        units <= 0
    ) {

        resultMessage.innerText =
            "Please enter all blood request details correctly.";

        return;
    }


    const bloodRequest = {

        patient_name:
            patientName,

        blood_group:
            bloodGroup,

        city:
            city,

        units:
            units

    };


    console.log(
        "Sending blood request:",
        bloodRequest
    );


    try {

        const response =
            await fetch(
                `${API_BASE_URL}/api/blood-request`,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            bloodRequest
                        )
                }
            );


        const data =
            await response.json();


        console.log(
            "Blood request response:",
            data
        );


        if (
            !response.ok ||
            !data.success
        ) {

            resultMessage.innerText =
                data.error ||
                "Unable to register blood request.";

            return;
        }


        resultMessage.innerText =
            data.message +
            "\n\n" +

            `Patient: ${data.request.patient_name}\n` +

            `Blood Group: ${data.request.blood_group}\n` +

            `Location: ${data.request.city}\n` +

            `Units Required: ${data.request.units}`;

    }

    catch (error) {

        console.error(
            "Blood request failed:",
            error
        );

        resultMessage.innerText =
            "Could not connect to the Smart Maternal Care backend. " +
            "Please make sure Flask is running.";
    }
}


// =====================================================
// FIND MATCHING BLOOD DONORS
// =====================================================

async function findMatchingDonors() {

    const bloodGroup =
        document.getElementById(
            "bloodGroup"
        ).value;


    const city =
        document.getElementById(
            "city"
        ).value.trim();


    const donorResult =
        document.getElementById(
            "donorResult"
        );


    const donorMessage =
        document.getElementById(
            "donorMessage"
        );


    if (
        !bloodGroup ||
        !city
    ) {

        donorResult.style.display =
            "block";

        donorMessage.innerText =
            "Please select a blood group and enter a city.";

        return;
    }


    donorResult.style.display =
        "block";


    donorMessage.innerText =
        "🔎 Searching for matching donors...";


    try {

        const response =
            await fetch(
                `${API_BASE_URL}/api/find-donors`,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({

                            blood_group:
                                bloodGroup,

                            city:
                                city

                        })
                }
            );


        const data =
            await response.json();


        console.log(
            "Matching donors:",
            data
        );


        if (
            !response.ok ||
            !data.success
        ) {

            donorMessage.innerText =
                data.error ||
                "Unable to find donors.";

            return;
        }


        if (
            data.count === 0
        ) {

            donorMessage.innerText =
                `No matching donors found for ${bloodGroup} in ${city}.`;

            return;
        }


        let donorHTML = `

            <h3>
                🩸 Matching Donors Found: ${data.count}
            </h3>

            <div class="donor-list">

        `;


        data.donors.forEach(
            donor => {

                donorHTML += `

                    <div class="donor-card">

                        <div class="donor-icon">
                            🩸
                        </div>


                        <div class="donor-info">

                            <h4>
                                ${donor.name}
                            </h4>

                            <p>
                                <strong>
                                    Blood Group:
                                </strong>

                                ${donor.blood_group}
                            </p>

                            <p>
                                <strong>
                                    Location:
                                </strong>

                                ${donor.city}
                            </p>

                            <p>
                                <strong>
                                    Status:
                                </strong>

                                🟢 Available
                            </p>

                        </div>


                        <div class="donor-action">

                            <a
                                href="tel:${donor.phone}"
                                class="call-donor-btn"
                            >

                                📞 Contact

                            </a>

                        </div>

                    </div>

                `;
            }
        );


        donorHTML += `
            </div>
        `;


        donorMessage.innerHTML =
            donorHTML;

    }

    catch (error) {

        console.error(
            "Donor search failed:",
            error
        );

        donorMessage.innerText =
            "Could not connect to the Smart Maternal Care backend.";
    }
}


// =====================================================
// DONOR REGISTRATION
// =====================================================

async function registerDonor(event) {

    event.preventDefault();


    const resultBox =
        document.getElementById(
            "registrationResult"
        );


    const resultMessage =
        document.getElementById(
            "registrationMessage"
        );


    resultBox.style.display =
        "block";


    resultMessage.innerText =
        "Registering you as a blood donor...";


    // -------------------------------------------------
    // Read values
    // -------------------------------------------------

    const name =
        document.getElementById(
            "donorName"
        ).value.trim();


    const bloodGroup =
        document.getElementById(
            "donorBloodGroup"
        ).value;


    const city =
        document.getElementById(
            "donorCity"
        ).value.trim();


    const phone =
        document.getElementById(
            "donorPhone"
        ).value.trim();


    // -------------------------------------------------
    // Validate
    // -------------------------------------------------

    if (
        !name ||
        !bloodGroup ||
        !city ||
        !phone
    ) {

        resultMessage.innerText =
            "Please enter all donor details.";

        return;
    }


    if (
        !/^\d{10}$/.test(phone)
    ) {

        resultMessage.innerText =
            "Please enter a valid 10-digit phone number.";

        return;
    }


    // -------------------------------------------------
    // Prepare donor data
    // -------------------------------------------------

    const donorData = {

        name:
            name,

        blood_group:
            bloodGroup,

        city:
            city,

        phone:
            phone

    };


    console.log(
        "Registering donor:",
        donorData
    );


    // -------------------------------------------------
    // Send to Flask
    // -------------------------------------------------

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/api/register-donor`,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            donorData
                        )
                }
            );


        const data =
            await response.json();


        console.log(
            "Donor registration response:",
            data
        );


        // -------------------------------------------------
        // Backend error
        // -------------------------------------------------

        if (
            !response.ok ||
            !data.success
        ) {

            resultMessage.innerText =
                data.error ||
                "Unable to register donor.";

            return;
        }


        // -------------------------------------------------
        // Success
        // -------------------------------------------------

        resultMessage.innerHTML = `

            <div class="registration-success">

                <h4>
                    ✅ Donor Registered Successfully
                </h4>

                <p>
                    <strong>Name:</strong>
                    ${data.donor.name}
                </p>

                <p>
                    <strong>Blood Group:</strong>
                    ${data.donor.blood_group}
                </p>

                <p>
                    <strong>Location:</strong>
                    ${data.donor.city}
                </p>

                <p>
                    <strong>Status:</strong>
                    🟢 Available
                </p>

                <p class="demo-note">
                    Your donor profile has been added
                    to the demo donor network.
                </p>

            </div>

        `;


        // Clear registration form

        document
            .getElementById(
                "donorRegistrationForm"
            )
            .reset();


    }

    catch (error) {

        console.error(
            "Donor registration failed:",
            error
        );

        resultMessage.innerText =
            "Could not connect to the Smart Maternal Care backend. " +
            "Please make sure Flask is running.";
    }
}


// =====================================================
// PAGE INITIALIZATION
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "Smart Maternal Care frontend loaded."
        );


        // Check Flask backend

        checkBackendConnection();


        // Risk form

        const riskForm =
            document.getElementById(
                "riskForm"
            );


        if (riskForm) {

            riskForm.addEventListener(
                "submit",
                predictMaternalRisk
            );

        }

    }
);
// =====================================================
// HEALTH DASHBOARD UPDATE
// =====================================================

function updateHealthDashboard() {

    const riskStatus =
        document.getElementById("dashboardRiskStatus");

    const bloodStatus =
        document.getElementById("dashboardBloodStatus");

    const emergencyStatus =
        document.getElementById("dashboardEmergencyStatus");

    // Safety check
    if (!riskStatus || !bloodStatus || !emergencyStatus) {
        console.warn("Dashboard elements not found.");
        return;
    }

    // Get latest assessment
    const latestHealth =
        localStorage.getItem("latestMaternalHealth");

    // No assessment yet
    if (!latestHealth) {

        riskStatus.innerText =
            "No assessment available";

        bloodStatus.innerText =
            "Network available";

        emergencyStatus.innerText =
            "Ready";

        return;
    }

    try {

        const healthData =
            JSON.parse(latestHealth);

        // -----------------------------
        // Risk status
        // -----------------------------

        riskStatus.innerText =
            healthData.riskLevel || "Unknown";

        // -----------------------------
        // Emergency status
        // -----------------------------

        if (
            healthData.riskLevel &&
            healthData.riskLevel.toLowerCase() === "high risk"
        ) {

            emergencyStatus.innerText =
                "Attention Required";

        } else {

            emergencyStatus.innerText =
                "Ready";
        }

        // -----------------------------
        // Blood network
        // -----------------------------

        bloodStatus.innerText =
            "Network available";

        console.log(
            "Dashboard updated:",
            healthData
        );

    } catch (error) {

        console.error(
            "Dashboard data error:",
            error
        );

        riskStatus.innerText =
            "No assessment available";

        emergencyStatus.innerText =
            "Ready";
    }
}
// =====================================================
// EMERGENCY REQUEST FORM
// =====================================================

const emergencyForm =
    document.getElementById("emergencyForm");

if (emergencyForm) {

    emergencyForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const patientName =
                document.getElementById(
                    "emergencyPatientName"
                ).value.trim();

            const emergencyType =
                document.getElementById(
                    "emergencyType"
                ).value;

            const bloodGroup =
                document.getElementById(
                    "emergencyBloodGroup"
                ).value;

            const city =
                document.getElementById(
                    "emergencyCity"
                ).value.trim();

            const contact =
                document.getElementById(
                    "emergencyContact"
                ).value.trim();

            const priority =
                document.getElementById(
                    "emergencyPriority"
                ).value;

            const details =
                document.getElementById(
                    "emergencyDetails"
                ).value.trim();

            const emergencyMessage =
                document.getElementById(
                    "emergencyMessage"
                );

            const emergencyResult =
                document.getElementById(
                    "emergencyResult"
                );

            // Show processing message
            emergencyResult.classList.remove("hidden");

            emergencyMessage.innerHTML =
                "<p>⏳ Sending emergency request...</p>";

            try {

                const response = await fetch(
                    `${API_BASE_URL}/api/emergency-request`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            patient_name:
                                patientName,

                            emergency_type:
                                emergencyType,

                            blood_group:
                                bloodGroup,

                            city:
                                city,

                            contact:
                                contact,

                            priority:
                                priority,

                            details:
                                details
                        })
                    }
                );

                const data =
                    await response.json();

                if (!response.ok) {

                    throw new Error(
                        data.message ||
                        "Emergency request failed."
                    );
                }

                emergencyMessage.innerHTML = `
                    <div class="success-message">

                        <h4>
                            🚨 Emergency Request Sent
                        </h4>

                        <p>
                            ${data.message ||
                            "Emergency request created successfully."}
                        </p>

                        <p>
                            <strong>
                                Request ID:
                            </strong>
                            ${data.request_id || "Generated"}
                        </p>

                        <p>
                            <strong>
                                Priority:
                            </strong>
                            ${priority}
                        </p>

                        <p>
                            <strong>
                                Location:
                            </strong>
                            ${city}
                        </p>

                    </div>
                `;

                // Update dashboard status
                const dashboardEmergencyStatus =
                    document.getElementById(
                        "dashboardEmergencyStatus"
                    );

                if (dashboardEmergencyStatus) {

                    dashboardEmergencyStatus.innerText =
                        priority === "Critical"
                            ? "Critical Alert Sent"
                            : "Emergency Sent";
                }

                // Save latest emergency locally
                localStorage.setItem(
                    "latestEmergency",
                    JSON.stringify({

                        patientName:
                            patientName,

                        emergencyType:
                            emergencyType,

                        bloodGroup:
                            bloodGroup,

                        city:
                            city,

                        contact:
                            contact,

                        priority:
                            priority,

                        details:
                            details,

                        requestId:
                            data.request_id ||
                            null,

                        updatedAt:
                            new Date().toLocaleString()
                    })
                );

            } catch (error) {

                console.error(
                    "Emergency request failed:",
                    error
                );

                emergencyMessage.innerHTML = `
                    <div class="error-message">

                        <h4>
                            ❌ Request Failed
                        </h4>

                        <p>
                            ${error.message ||
                            "Unable to send emergency request."}
                        </p>

                        <p>
                            Please make sure the backend
                            server is running.
                        </p>

                    </div>
                `;
            }

        }
    );
}