import React from "react";
import { ISessionContext } from "../../interfaces/contexts/session";

const SessionContext = React.createContext<ISessionContext | undefined>(undefined);

export default SessionContext;