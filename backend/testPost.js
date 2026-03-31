// testPost.js
const fetch = require("node-fetch");

const BASE_URL = "http://localhost:5001/api/problems";

// Helper function to log responses
const logResponse = async (res) => {
  const data = await res.json();
  console.log("Response:", data);
  return data;
};

const testCRUD = async () => {
  try {
    // 1️⃣ CREATE a new problem
    console.log("Creating a new problem...");
    const postRes = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Test Problem",
        description: "This is a test problem",
        code: "console.log('hi')",
        language: "JS",
        topic: "TestTopic",
      }),
    });
    const createdProblem = await logResponse(postRes);

    const problemId = createdProblem._id;

    // 2️⃣ GET all problems
    console.log("\nGetting all problems...");
    await logResponse(await fetch(BASE_URL));

    // 3️⃣ GET one problem by ID
    console.log(`\nGetting problem by ID: ${problemId}...`);
    await logResponse(await fetch(`${BASE_URL}/${problemId}`));

    // 4️⃣ UPDATE problem by ID
    console.log(`\nUpdating problem ID: ${problemId}...`);
    await logResponse(
      await fetch(`${BASE_URL}/${problemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Updated Test Problem",
          description: "Updated description",
        }),
      })
    );

    // 5️⃣ DELETE problem by ID
    console.log(`\nDeleting problem ID: ${problemId}...`);
    await logResponse(
      await fetch(`${BASE_URL}/${problemId}`, { method: "DELETE" })
    );

    console.log("\n✅ CRUD test completed!");
  } catch (err) {
    console.error("Error in CRUD test:", err);
  }
};

testCRUD();