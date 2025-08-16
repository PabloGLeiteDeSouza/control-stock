import { IAppContext } from "@/interfaces/contexts/app";
import React from "react";

const AppContext = React.createContext<IAppContext | {}>({
})

export default AppContext;