// Internal Data Storage Object
const instructionData = {
  1: {
    title: "Watch Instructional Video",
    text: ` Watch first 38 minutes of the given video, and follow along with
            Excel.

            <a
              href="https://youtu.be/Vl0H-qTclOg/"
              target="_blank"
              rel="noopener noreferrer"
              >EXCEL Basics</a
            >`,
  },
  2: {
    title: "Task 2: Customer Services Data Cleanup",
    text: `<div style="text-align: left; line-height: 1.6;">
                   <strong>Overview:</strong><br>
                   The company requires your services to convert their cumbersome data into a sleek, modern format for ease of use.<br><br>
                   
                   <strong>1. Required Table Format:</strong><br>
                   <table style="width:100%; border-collapse: collapse; margin: 10px 0; font-size: 0.85rem; text-align: left;">
                       <thead>
                           <tr style="background-color: #f3f2f1; border-bottom: 2px solid #107c41;">
                               <th style="padding: 6px; border: 1px solid #e1dfdd;">Call ID</th>
                               <th style="padding: 6px; border: 1px solid #e1dfdd;">Date</th>
                               <th style="padding: 6px; border: 1px solid #e1dfdd;">Type of Call</th>
                               <th style="padding: 6px; border: 1px solid #e1dfdd;">Description</th>
                               <th style="padding: 6px; border: 1px solid #e1dfdd;">Actions Taken</th>
                           </tr>
                       </thead>
                       <tbody>
                           <tr><td colspan="5" style="padding: 4px; text-align: center; color: #a19f9d; font-style: italic;">Populate rows using the logs below</td></tr>
                       </tbody>
                   </table><br>

                   <strong>2. Data Provided:</strong>
                   <ul style="margin-left: 20px; font-size: 0.9rem; margin-top: 5px; list-style-type: square;">
                       <li><strong>Log 1:</strong> On 6th December, Call ID z12 received a customer complaint call, where a wrong size of product had been sent. A new order was dispatched and a return was taken.</li>
                       <li><strong>Log 2:</strong> On 9th December, Call ID z25 received a delivery enquiry call, where the client requested to know the expected delivery date. The client was informed.</li>
                       <li><strong>Log 3:</strong> On 13th December, Call ID z134 received a payment enquiry call, where the client's payment had been blocked. Details were sent to the accounts team.</li>
                       <li><strong>Log 4:</strong> On 14th December, Call ID z185 received a technical support call, where the customer was unable to log into their online portal. The password was reset and a temporary link was emailed.</li>
                       <li><strong>Log 5:</strong> On 16th December, Call ID z201 received a general feedback call, where a customer expressed high satisfaction with the speedy shipping. The feedback was logged into the CRM.</li>
                   </ul><br>

                   <strong>3. Action Items:</strong>
                   <ol style="margin-left: 20px; font-size: 0.9rem; margin-top: 5px;">
                       <li>Create an Excel table matching the exact structure shown above.</li>
                       <li>Extract the required information from the provided logs and accurately populate the rows.</li>
                       <li>Apply <strong>Text Wrapping</strong> on the Description and Actions Taken columns so that longer text stays fully visible without overflowing.</li>
                   </ol>
               </div>`,
  },
};

let completedCount = 0;

var currentTask = document.getElementById("first-task");

// Function handling Tab adjustments
function switchInstruction(id, currentButton) {
  currentTask = currentButton;

  if (!currentButton.classList.contains("finished")) {
    // Update Text Node content
    document.getElementById("instruction-title").innerText =
      instructionData[id].title;
    document.getElementById("instruction-desc").innerHTML =
      instructionData[id].text;

    // Update visible Tab class attributes
    const allButtons = document.querySelectorAll(".tab-btn");
    allButtons.forEach((btn) => btn.classList.remove("active"));
    currentButton.classList.add("active");
  }
}

// Function driving Tracker adjustments
function incrementCounter() {
  if (!currentTask.classList.contains("finished")) {
    completedCount++;
    document.getElementById("activities-count").innerText = completedCount;

    const allButtons = document.querySelectorAll(".tab-btn");
    allButtons.forEach((btn) => btn.classList.remove("active"));
    currentTask.classList.add("finished");
  }
}
