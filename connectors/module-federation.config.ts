import { createModuleFederationConfig } from "@module-federation/modern-js-v3";
export default createModuleFederationConfig({
  name: "remote",
  exposes: {
    "./ConnectorsList": "./src/components/ConnectorsList.tsx",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
});
