# A Secure Digital Voting Framework Using Blockchain and Aadhaar Authentication

A secure, transparent, and decentralized digital voting application built using a combination of **Django**, **Ethereum Blockchain**, and **Aadhaar Biometric Authentication (Fingerprint Matching)**. This system aims to eliminate voting fraud, ensure voter privacy, and guarantee data integrity by recording votes on an immutable blockchain ledger while validating the identity of voters using fingerprint recognition.

---

## 🚀 Key Features

*   **Decentralized Ledger (Blockchain)**: Uses Ethereum smart contracts to register voters, candidates, and cast votes, preventing tampering, deletion, or double-voting.
*   **Biometric Aadhaar Authentication**: Fingerprint verification before login to match the voter's biometric signature with the registered Aadhaar database.
*   **Admin Dashboard**:
    *   Set/Publish election dates and times.
    *   Register new voters with Aadhaar biometric (fingerprint image) uploads.
    *   Add election candidates and party symbols.
    *   View real-time voting results securely calculated from the smart contract.
*   **User Portal**:
    *   Biometric-secured login (verifies credentials + fingerprint).
    *   Real-time view of election schedules.
    *   Secure one-click vote casting.
    *   Blockchain transaction latency metrics and visualization.

---

## 🛠️ Technology Stack

*   **Backend Framework**: Django (Python)
*   **Blockchain Engine**: Truffle Suite, Solidity, Ganache CLI / Truffle Develop
*   **Blockchain Integration**: Web3.py
*   **Computer Vision (Biometrics)**: OpenCV (`opencv-python`, `opencv-contrib-python`), Scikit-Image (`skimage`)
*   **Data Analysis & Utilities**: NumPy, Pandas, Matplotlib, SciPy

---

## 📁 Project Structure

```text
├── blockchain/                   # Truffle project directory for Smart Contracts
│   ├── contracts/                # Solidity smart contracts
│   │   └── Voting.sol
│   ├── migrations/               # Contract deployment scripts
│   ├── test/                     # Smart contract tests
│   └── truffle-config.js         # Truffle configuration settings
├── Voting/                       # Django project configuration directory
├── VotingApp/                    # Main Django application directory
│   ├── templates/                # HTML views (Admin & User interfaces)
│   ├── static/                   # Static assets (CSS, voter fingerprints, party logos)
│   ├── views.py                  # Core backend logic & Web3 integration
│   └── urls.py                   # URL routing mappings
├── enhance/                      # Fingerprint image pre-processing & enhancement modules
├── FingerMatch.py                # Fingerprint matching implementation (Harris Corners & ORB)
├── Voting.sol                    # Backup/Reference copy of the Solidity contract
├── Voting.json                   # Compiled Solidity contract ABI & Metadata
├── manage.py                     # Django management script
├── requirements.txt              # Project Python dependencies
└── run.bat                       # Startup batch file for Django
```

---

## ⚙️ Installation & Setup

### Prerequisites

Ensure you have the following installed on your machine:
*   [Python 3.10+](https://www.python.org/downloads/)
*   [Node.js](https://nodejs.org/) (which includes `npm`)
*   [Truffle Suite](https://trufflesuite.com/) (`npm install -g truffle`)

---

### Step 1: Clone and Prepare Workspace

```bash
# Clone the repository (if not already local)
git clone https://github.com/Dprasad091/A-Secure-Digital-Voting-Framework-Using-Blockchain-and-Aadhaar-Authentication.git
cd A-Secure-Digital-Voting-Framework-Using-Blockchain-and-Aadhaar-Authentication
```

---

### Step 2: Configure Virtual Environment & Python Dependencies

Create and activate a virtual environment, then install the required Python packages:

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# On Windows (CMD):
.\venv\Scripts\activate.bat
# On macOS/Linux:
source venv/bin/activate

# Install required libraries
pip install -r requirements.txt
```

---

### Step 3: Run Blockchain and Deploy Smart Contracts

1.  Navigate to the `blockchain/` folder and boot up the Truffle local developer network:
    ```bash
    cd blockchain
    truffle develop
    ```
    This will start a local Ethereum network listening on `http://127.0.0.1:9545`.

2.  Inside the Truffle console, compile and migrate the smart contracts:
    ```truffle
    compile
    migrate --reset
    ```

3.  Copy the compiled ABI to the root of the project:
    *   Truffle generates the build artifact under `blockchain/build/contracts/Voting.json`.
    *   Ensure that the `Voting.json` file in the root directory matches the deployed contract.

4.  **Note**: In `VotingApp/views.py`, verify that the `deployed_contract_address` matches the deployed address of the contract output during the migration step:
    ```python
    deployed_contract_address = '0x4De1E2c12960f63568d4B085af4ABbADf9770254' # Change this if needed
    ```

---

### Step 4: Run the Django Application

1.  Navigate back to the project root directory:
    ```bash
    cd ..
    ```

2.  Apply migrations for Django:
    ```bash
    python manage.py migrate
    ```

3.  Start the development server:
    ```bash
    python manage.py runserver
    ```
    Alternatively, run the provided batch file:
    ```bash
    run.bat
    ```

4.  Open your browser and navigate to `http://127.0.0.1:8000/`.

---

## 🔒 Biometric & Security Details

1.  **Enhancement**: Fingerprint images are enhanced using local ridge orientation, frequency estimation, and filtering in the [enhance/](file:///c:/Users/prasa/OneDrive/Desktop/BATCH-9%20A%20Secure%20Digital%20Voting%20Framework%20Using%20Blockchain%20and%20Aadhaar%20Authentication/enhance) module.
2.  **Feature Extraction**: Uses **Harris Corners** detection to identify unique points of interest (minutiae).
3.  **Descriptors**: **ORB (Oriented FAST and Rotated BRIEF)** computes descriptors around keypoints.
4.  **Verification**: Evaluated using **Brute-Force Matching (Hamming Distance)**. When a user attempts to login, their uploaded fingerprint is matched against registered signatures in [VotingApp/static/fingers](file:///c:/Users/prasa/OneDrive/Desktop/BATCH-9%20A%20Secure%20Digital%20Voting%20Framework%20Using%20Blockchain%20and%20Aadhaar%20Authentication/VotingApp/static/fingers).

---

## 📊 Blockchain Transaction Latency

Every login and transaction records execution time. Voters and admins can view the **Latency Graph** in the dashboard, plotting transaction times against transaction volume to track private network performance.
