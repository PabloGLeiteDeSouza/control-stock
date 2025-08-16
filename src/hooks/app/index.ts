import AppContext from "@/contexts/app";
import { IAppContext } from "@/interfaces/contexts/app";
import React from "react";

export const useAppValues = () => (React.useContext(AppContext) as IAppContext)