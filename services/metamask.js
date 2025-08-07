import Web3 from "web3";

export const isMetamaskExists = () => {
  return Boolean(getMetamask());
};

export const getMetamask = async () => {
  let metamask = null;
  if (window.ethereum) {
    metamask = new Web3(window.ethereum);
    await window.ethereum.enable();
  } else if (window.web3) {
    metamask = window.web3.currentProvider;
  } else {
    const provider = new Web3.providers.HttpProvider('http://127.0.0.1:3000');
    metamask = new Web3(provider);
  }
  metamask = new Web3('http://localhost:7545');
  return metamask;
};

export const getAccounts = async () => {
  try {
    const metamask = await getMetamask();
    const accounts = await metamask.eth.getAccounts();
    return accounts;
  } catch (error) {
   console.log(error); 
  }
};

export const getBanlance = async (account) => {
  try {
    const metamask = await getMetamask();
    const balance = await metamask.eth.getBalance(account);
    return balance;
  } catch (error) {
   console.log(error); 
  }
};

export const sendTransaction = async (to = '0x5c4d0dBaB9f74A5Cc62F7B6390481CBF5292651e', from = '0x26640AAF13Fe458284C29FE88d2f3186472cb93f') => {
  try {
    const metamask = await getMetamask();
    const txn = await metamask.eth.sendTransaction({to, from, value: metamask.utils.toWei("0.5", "ether")});
    return txn;
  } catch (error) {
   console.log(error); 
  }
};

export const sign = async (nonce = 2244, publicAddress) => {
  try {
    const metamask = await getMetamask();
    const signature = metamask.eth.sign(metamask.utils.sha3(nonce), publicAddress);
    return signature;
  } catch (error) {
    console.log(error);
  }
};
