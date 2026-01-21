import React from "react";
import { JookeServices } from "./models/jookeServices";
import { AxiosService } from "../../services/httpService/axiosService";
import { SecureStoreServiceImpl } from "../../services/secureStoreService/secureStoreServiceImpl";

const initialize = () => {
  const services: JookeServices = {};

  initializeCommonServices(services);

  return services;
};

const initializeCommonServices = (services: JookeServices): void => {
  services["Common.HttpService"] = new AxiosService();
  services["Common.SecureStoreService"] = new SecureStoreServiceImpl();
};

export const ServicesContext = React.createContext<JookeServices>(initialize());
