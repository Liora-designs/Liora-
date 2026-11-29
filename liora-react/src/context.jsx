import { createContext, useContext } from "react";
export const AppContext = createContext({ openForm: () => {} });
export const useApp = () => useContext(AppContext);
