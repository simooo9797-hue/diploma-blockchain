const express = require("express");
const { Web3 } = require("web3");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// connect to Ganache
const web3 = new Web3("http://127.0.0.1:7545");

// paste your contract ABI here
const contractABI = require("../build/contracts/DiplomaCertification.json").abi;

// paste your contract address here
const contractAddress = "0x8716E42A7c32c2E66E4350c536899DB741E1926c";

const contract = new web3.eth.Contract(contractABI, contractAddress);

// use first Ganache account
let account;

// get account
web3.eth.getAccounts().then(acc => {
  account = acc[0];
});

//  Issue diploma
app.post("/issue", async (req, res) => {
  const { id, name, diploma, institution, date, hash } = req.body;

  try {
    await contract.methods.issueDiploma(
      id,
      name,
      diploma,
      institution,
      date,
      hash
    ).send({ from: account, gas: 500000 });

    res.json({ message: "Diploma issued" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 Verify diploma
app.get("/verify/:id", async (req, res) => {
  try {
    const result = await contract.methods.verifyDiploma(req.params.id).call();
    res.json({
      studentName: result.studentName,
      diplomaName: result.diplomaName,
      institution: result.institution,
      issueDate: result.issueDate,
      hash: result.diplomaHash,
      exists: result.exists
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});