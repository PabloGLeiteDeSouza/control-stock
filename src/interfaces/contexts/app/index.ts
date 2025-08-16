import { Dispatch, SetStateAction } from "react";

export interface IAppContext {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}