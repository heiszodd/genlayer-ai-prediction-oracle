import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
// Placeholder for GenLayer SDK import
// import { GenLayerProvider } from '@genlayer/sdk';

function App() {
  const [provider, setProvider] = useState(null);
  const [account, setAccount] = useState('');
  const [markets, setMarkets] = useState([]);
  const [newMarket, setNewMarket] = useState({ description: '', outcomes: '', deadline: '' });

  // Initialize web3 provider
  useEffect(() => {
    if (window.ethereum) {
      const ethProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(ethProvider);
    }
  }, []);

  const connectWallet = async () => {
    if (!provider) return;
    await provider.send('eth_requestAccounts', []);
    const signer = await provider.getSigner();
    const addr = await signer.getAddress();
    setAccount(addr);
  };

  const handleCreateMarket = async () => {
    // In a real dApp this would call the GenLayer contract via the SDK
    console.log('Creating market', newMarket);
    // Reset form
    setNewMarket({ description: '', outcomes: '', deadline: '' });
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">GenLayer AI Prediction Oracle</h1>
      {account ? (
        <p className="mb-2">Connected: {account}</p>
      ) : (
        <button onClick={connectWallet} className="bg-blue-600 text-white px-4 py-2 rounded">Connect Wallet</button>
      )}

      <section className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Create New Market</h2>
        <input
          type="text"
          placeholder="Description"
          value={newMarket.description}
          onChange={e => setNewMarket({ ...newMarket, description: e.target.value })}
          className="border p-1 w-full mb-2"
        />
        <input
          type="text"
          placeholder="Outcomes (comma separated)"
          value={newMarket.outcomes}
          onChange={e => setNewMarket({ ...newMarket, outcomes: e.target.value })}
          className="border p-1 w-full mb-2"
        />
        <input
          type="datetime-local"
          placeholder="Deadline"
          value={newMarket.deadline}
          onChange={e => setNewMarket({ ...newMarket, deadline: e.target.value })}
          className="border p-1 w-full mb-2"
        />
        <button onClick={handleCreateMarket} className="bg-green-600 text-white px-3 py-1 rounded">
          Create Market
        </button>
      </section>
    </div>
  );
}

export default App;
