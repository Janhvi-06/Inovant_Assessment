// logic.js

// --- Query DOM once (avoid querySelectorAll unless you need multiple)
const emailInput = document.querySelector(".mail");
const passwordInput = document.querySelector(".password");
const form = document.querySelector("form");


// Utility: simple email regex (good enough for validation task)
function isValidEmail(emailInput) {
  // RFC-complete regex is huge; this is pragmatic for UI validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput);
}

// Handle form submit
form.addEventListener("submit", async (ev) => {
  ev.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Provide immediate UI feedback
  console.log("Logging in...");

  // Prepare API call
  const url = "https://dev-api.wanasti.com/api/v1/user/login?lang=en¤cyCode=KW";
  const login_data = {
    email:emailInput.value,
    phone: "",
    phoneCode: "965",
    password:passwordInput.value,
    deviceToken: "",
    deviceType: "",
    deviceModel: "",
    appVersion: "",
    osVersion: ""
  };
  console.log(login_data);

  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // IMPORTANT: provided static auth header as required by task
        "auth": "dAwMpo/TAWLhFrwwr3Wzcmc8XTdmAgp6zmGLsFmJ9HAnEbTQAg937i/hqKFjtFVQ4TnQ2y6xlVSeTKy3VWcxvalwvmPq6qF7+UcLd3wBXYoVQ2Puj49mTweKh/v2Rvj9zyVjfbexFkjMNZ5XyGucmdOI6XMmI98Zvu38Jh1fOo8157YxlgCozKkonixczjGIn3RKLuv7v3gXDRl4irzRcS6lYKGJB8vfA847GUppsVjdZV9bAjADfqUP2Iyl6Nz8MOWrSHNy8tWqhM6mI165rCwH3xMv7HEexmsMO7Mi36c=s"
      },
      body: JSON.stringify(login_data)
    });

    const data = await resp.json();

      console.log("DATA : ", data);

    // Example: if API returns success flag
    // Adapt to actual response shape — here we do a safe check:
    if (data && (data.success === true || data.data)) {
      console.log("API success Message : Login successful! Redirecting...");


      // Save token if returned
      if (data.data && data.data.token) {
        localStorage.setItem("authToken", data.data.token);
      } else if (data.token) {
        localStorage.setItem("authToken", data.token);
      }


    }
    
    else {
      // handle API that returns success: false
      const messageFromApi = data && (data.message || JSON.stringify(data)) || "Login failed.";
console.log("Api login failed Message : ", messageFromApi)    
}
  } 
  catch (networkErr) {
    // Network error or CORS blocked the request
    const message = networkErr && networkErr.message ? networkErr.message : String(networkErr);
   console.log(`Api error Message : Network / CORS error: ${message}`);
    console.error("Login fetch error:", networkErr);
  }


alert("Login successful!");
  setTimeout(()=>
{
  window.location.href="page2.html";
},1000)


});
