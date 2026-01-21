import React, { FunctionComponent, useContext } from "react";
import { ServicesContext } from "./servicesContext";
import { JookeServices } from "./models/jookeServices";

type ServicesContextProviderProps = {
  children: React.ReactNode;
};

export const ServicesContextProvider: FunctionComponent<
  ServicesContextProviderProps
> = (props: ServicesContextProviderProps) => {
  const Services = useContext(ServicesContext) as JookeServices;

  return (
    <ServicesContext.Provider value={Services}>
      {props.children}
    </ServicesContext.Provider>
  );
};
