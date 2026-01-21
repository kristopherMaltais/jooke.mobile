import { useContext } from "react";
import { ServicesContext } from "../contexts/services/servicesContext";
import { JookeServices } from "../contexts/services/models/jookeServices";

export const useService = (serviceName: string): any => {
  const services = useContext(ServicesContext) as JookeServices;

  if (services[serviceName] === undefined) {
    throw `${serviceName} is not provided`;
  }

  return services[serviceName];
};
