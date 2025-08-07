// import { ThirdwebProvider } from "@3rdweb/react";

// If you want to just use @3rdweb/hooks without any styling, you can use the following
// as your provider instead of the above:
import { ThirdwebWeb3Provider } from "@3rdweb/hooks";

export const WebProvider = ({ children }) => {
  // Put the ethereum chain ids of the chains you want to support
  const supportedChainIds = [1, 4, 137];

  /**
   * Include the connectors you want to support
   * injected - MetaMask
   * magic - Magic Link
   * walletconnect - Wallet Connect
   * walletlink - Coinbase Wallet
   */
  const connectors = {
    injected: {},
    magic: {
      apiKey: "pk_...", // Your magic api key
      chainId: 1, // The chain ID you want to allow on magic
    },
    walletconnect: {},
    walletlink: {
      appName: "thirdweb - demo",
      url: "https://thirdweb.com",
      darkMode: false,
    },
  };

  /**
   * Make sure that your app is wrapped with these contexts.
   * If you're using Next JS, you'll have to replace children with the Component setup
   */
  return (
    <ThirdwebWeb3Provider 
      connectors={connectors} 
      supportedChainIds={supportedChainIds}
    >
      {children}
    </ThirdwebWeb3Provider>
  );
};

export default WebProvider;
