<a id="readme-top"></a> 

<!-- PROJECT SHIELDS -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/yasfik/crud-dapp-solana">
    <img src="public/logo.svg" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">Solana Journal DApp</h3>

  <p align="center" width="80">
   A decentralized journaling application built with Solana, Anchor, and Next.js. Create, update, and manage your personal journal entries permanently stored on the blockchain.
    <br />
    <a href="https://github.com/yasfik/crud-dapp-solana"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://crud-dapp-solana.vercel.app">View Live Demo</a>
    ·
    <a href="https://github.com/yasfik/crud-dapp-solana/issues/new?labels=bug&template=bug-report---.md">Report Bug</a>
    ·
    <a href="https://github.com/yasfik/crud-dapp-solana/issues/new?labels=enhancement&template=feature-request---.md">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
      <ul>
        <li><a href="#features">Features</a></li>
      </ul>
      <ul>
        <li><a href="#file-structure">File Structure</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li>
      <a href="#usage">Usage</a>
       <ul>
          <li><a href="#local-development">Local Development</a></li>
          <li><a href="#deploying-to-devnet">Deploying to Devnet</a></li>
       </ul>
    </li>
    <li><a href="#smart-contract">Smart Contract</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->
## About The Project

[![Solana Journal DApp Screen Shot][product-screenshot]](https://crud-dapp-solana.vercel.app)

Solana Journal DApp is a decentralized journaling application that leverages the Solana blockchain for permanent, tamper-proof storage of your personal thoughts and entries. Built with modern web technologies and Solana's high-performance blockchain, this application provides a secure, elegant, and user-friendly way to maintain your digital journal.

**Key Benefits:**
- ✨ **Permanent Storage** - Your entries are stored forever on the Solana blockchain
- 🔒 **Complete Ownership** - Only you control your journal entries with your wallet
- 🌐 **Decentralized** - No central authority can censor or remove your thoughts
- ⚡ **Fast & Cheap** - Solana's low transaction fees make journaling affordable
- 🎨 **Beautiful UI** - Elegant, responsive design with dark/light theme support

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![Next][Next.js]][Next-url]
* [![React][React.js]][React-url]
* [![TypeScript][TypeScript]][TypeScript-url]
* [![Solana][Solana]][Solana-url]
* [![Anchor][Anchor]][Anchor-url]
* [![Tailwind][Tailwind]][Tailwind-url]
* [![Radix UI][RadixUI]][RadixUI-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- FEATURES -->
### Features

- 📝 **Create Journal Entries** - Write and publish your thoughts to the blockchain
- ✏️ **Edit Entries** - Update your existing journal entries anytime  
- 🗑️ **Delete Entries** - Remove entries you no longer want to keep
- 🔍 **View All Entries** - Browse through your complete journal history
- 💳 **Wallet Integration** - Connect with Phantom, Solflare, and other Solana wallets
- 🌍 **Multi-Network Support** - Works on Localnet, Devnet, Testnet, and Mainnet
- 🎨 **Modern UI/UX** - Clean, elegant interface with smooth animations
- 📱 **Responsive Design** - Perfect experience on desktop, tablet, and mobile
- 🌙 **Dark/Light Theme** - Choose your preferred visual style
- ⚡ **Real-time Updates** - Instantly see your entries after transactions

### File Structure

```
├── anchor/                    # Anchor smart contract workspace
│   ├── programs/crud/         # Rust smart contract code
│   ├── tests/                 # Smart contract tests
│   ├── target/                # Build artifacts
│   └── Anchor.toml           # Anchor configuration
├── src/
│   ├── app/                   # Next.js app directory
│   │   ├── journal/          # Journal page
│   │   ├── account/          # Account management
│   │   └── layout.tsx        # App layout
│   ├── components/
│   │   ├── journal/          # Journal-specific components
│   │   ├── solana/           # Solana wallet integration
│   │   ├── cluster/          # Network cluster management
│   │   └── ui/               # Reusable UI components
│   └── lib/                  # Utility functions and helpers
├── public/                   # Static assets
│   ├── logo.svg             # App logo
│   └── screenshot.png       # Demo screenshot
└── package.json             # Dependencies and scripts
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## Getting Started

Follow these steps to get your Solana Journal DApp up and running locally.

### Prerequisites

Ensure you have the following installed on your system:

* **Node.js** (v18 or higher)
  ```sh
  # Check if installed
  node --version
  ```

* **Rust & Cargo**
  ```sh
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs/ | sh
  source ~/.cargo/env
  ```

* **Solana CLI** (v1.17.0 or higher)
  ```sh
  sh -c "$(curl -sSfL https://release.solana.com/v1.18.4/install)"
  ```

* **Anchor CLI** (v0.29.0 or higher)
  ```sh
  npm install -g @coral-xyz/anchor-cli
  ```

### Installation

1. **Clone the repository**
   ```sh
   git clone https://github.com/yasfik/crud-dapp-solana.git
   cd crud-dapp-solana
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Configure Solana for local development**
   ```sh
   # Set to localhost
   solana config set --url localhost
   
   # Create a new keypair (if you don't have one)
   solana-keygen new --force
   ```

4. **Build and deploy the Anchor program**
   ```sh
   # Build the program
   anchor build
   
   # Deploy to localnet
   anchor deploy
   ```

5. **Start local Solana validator** (in a separate terminal)
   ```sh
   solana-test-validator
   ```

6. **Fund your wallet with test SOL**
   ```sh
   solana airdrop 2
   ```

7. **Start the development server**
   ```sh
   npm run dev
   ```

8. **Open your browser**
   ```
   http://localhost:3000
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE -->
## Usage

### Local Development

After completing the installation steps:

1. **Connect Your Wallet**
   - Click "Connect Wallet" in the top-right corner
   - Choose your preferred Solana wallet (Phantom, Solflare, etc.)
   - Approve the connection

2. **Create Your First Journal Entry**
   - Navigate to the Journal page
   - Fill in the title and message fields
   - Click "Create Entry" to publish to the blockchain
   - Confirm the transaction in your wallet

3. **Manage Your Entries**
   - View all your entries in the journal list
   - Click the edit icon to update any entry
   - Use the delete button to remove entries
   - All changes require wallet confirmation

### Deploying to Devnet

To deploy and test on Solana's Devnet:

1. **Switch to Devnet**
   ```sh
   solana config set --url https://api.devnet.solana.com
   ```

2. **Request Devnet SOL**
   ```sh
   solana airdrop 2
   ```

3. **Deploy the program**
   ```sh
   anchor deploy --provider.cluster devnet
   ```

4. **Update the cluster in your app**
   - In the app, switch the cluster selection to "Devnet"
   - Connect your wallet and start journaling!

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- SMART CONTRACT -->
## Smart Contract

The Anchor program (`programs/crud/src/lib.rs`) provides the following instructions:

### Data Structures

```rust
#[account]
pub struct JournalEntry {
    pub owner: Pubkey,    // Wallet that owns this entry
    pub title: String,    // Entry title (max 100 chars)
    pub message: String,  // Entry content (max 500 chars)
}
```

### Instructions

- **`create_entry`** - Creates a new journal entry
- **`update_entry`** - Updates an existing entry (owner only)
- **`delete_entry`** - Deletes an entry (owner only)

### Security Features

- ✅ Owner-only modifications (entries can only be edited by their creator)
- ✅ Input validation (title and message length limits)
- ✅ PDA (Program Derived Address) for deterministic entry addresses
- ✅ Proper error handling and custom error messages

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## License

Distributed under the MIT License. See `LICENSE` for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
## Contact

finz1112@gmail.com

[![gmail][gmail]][gmail-url]
[![tele][tele]][tele-url]
[![linkedin][linkedin-shield]][linkedin-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[forks-shield]: https://img.shields.io/github/forks/yasfik/crud-dapp-solana.svg?style=for-the-badge
[forks-url]: https://github.com/yasfik/crud-dapp-solana/network/members
[stars-shield]: https://img.shields.io/github/stars/yasfik/crud-dapp-solana.svg?style=for-the-badge
[stars-url]: https://github.com/yasfik/crud-dapp-solana/stargazers
[issues-shield]: https://img.shields.io/github/issues/yasfik/crud-dapp-solana.svg?style=for-the-badge
[issues-url]: https://github.com/yasfik/crud-dapp-solana/issues
[license-shield]: https://img.shields.io/github/license/yasfik/crud-dapp-solana.svg?style=for-the-badge
[license-url]: https://github.com/yasfik/crud-dapp-solana/blob/master/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/yourprofile
[tele]: https://img.shields.io/badge/Telegram-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white
[tele-url]: https://t.me/yourusername
[gmail]: https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white
[gmail-url]: mailto:your.email@gmail.com
[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TypeScript]: https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Tailwind]: https://img.shields.io/badge/tailwindcss-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[RadixUI]: https://img.shields.io/badge/Radix%20UI-161618?style=for-the-badge&logo=radix-ui&logoColor=white
[RadixUI-url]: https://www.radix-ui.com/
[Solana]: https://img.shields.io/badge/solana-3a3a3a?style=for-the-badge&logo=solana&logoColor=00ffb9
[Solana-url]: https://solana.com/
[Anchor]: https://img.shields.io/badge/anchor-3a3a3a?style=for-the-badge&logo=anchor&logoColor=00ffb9
[Anchor-url]: https://book.anchor-lang.com/
[product-screenshot]: public/screenshot.png
