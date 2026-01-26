import React, { createContext, useContext, useEffect, useState } from "react";
import Purchases, { LOG_LEVEL, PurchasesOffering, CustomerInfo, PurchasesPackage } from "react-native-purchases";
import { PremiumType } from "../../common/models/premiumType";

interface PremiumProps {
  isPremiumUnlocked: boolean;
  premiumType: PremiumType | null;
  purchaseDate: Date | null;
  priceLifetime: string | undefined;
  pricePartyPass: string | undefined;
  unlockPremium: (selectedPlan: PremiumType) => Promise<void>;
  restorePremium: () => Promise<void>;
  currentOffering: PurchasesOffering | null | undefined;
  premiumState: PremiumState;
  isPremiumModalVisible: boolean;
  setIsPremiumModalVisible: (flag: boolean) => void;
}

export enum PremiumState {
  PROCESSING = "processing",
  SUCCESS = "success",
  ERROR = "error",
  PENDING = "pending",
}

interface PremiumProviderProps {
  children: React.ReactNode;
}

export const PremiumContext = createContext<PremiumProps | undefined>(undefined);

export const usePremium = (): PremiumProps => {
  const context = useContext(PremiumContext);
  if (!context) {
    throw new Error("usePremium must be used within a PremiumProvider");
  }
  return context;
};

export const PremiumContextProvider = ({ children }: PremiumProviderProps) => {
  const [isPremiumUnlocked, setIsPremiumUnlocked] = useState(false);
  const [premiumType, setPremiumType] = useState<PremiumType | null>(null);
  const [purchaseDate, setPurchaseDate] = useState<Date | null>(null);
  const [currentOffering, setCurrentOffering] = useState<PurchasesOffering | null>();
  const [premimumState, setPremiumState] = useState<PremiumState>(PremiumState.PENDING);
  const [priceLifetime, setPriceLifetime] = useState<string>();
  const [pricePartyPass, setPricePartyPass] = useState<string>();
  const [isPremiumModalVisible, _setIsPremiumModalVisible] = useState<boolean>(false);

  const updateCustomerStatus = (customerInfo: CustomerInfo) => {
    const entitlement = customerInfo.entitlements.active["premium_access"];

    if (entitlement) {
      setIsPremiumUnlocked(true);

      if (entitlement.productIdentifier == "lifetime_access") {
        setPremiumType(PremiumType.LIFETIME);
        setPurchaseDate(new Date(entitlement.latestPurchaseDate));
      } else if (entitlement.productIdentifier == "party_pass_48") {
        setPremiumType(PremiumType.PARTY_PASS_48);
        setPurchaseDate(new Date(entitlement.latestPurchaseDate));
      }
    } else {
      setIsPremiumUnlocked(false);
      setPremiumType(null);
      setPurchaseDate(null);
    }
  };

  useEffect(() => {
    const setup = async () => {
      Purchases.setLogLevel(LOG_LEVEL.VERBOSE);
      const apiKey = "test_TxUvHvGHDPwEBSrluzzeeyNRxYO";

      if (apiKey) {
        Purchases.configure({ apiKey: apiKey });
      }

      const offerings = await Purchases.getOfferings();
      if (offerings.current) {
        setCurrentOffering(offerings.current);

        const lifeTimePackage = offerings.current.availablePackages.find((p) => p.packageType === "LIFETIME");
        const partyPassPackage = offerings.current.availablePackages.find((p) => p.identifier === "party_pass");

        setPriceLifetime(lifeTimePackage?.product.priceString);
        setPricePartyPass(partyPassPackage?.product.priceString);
      }

      const customerInfo = await Purchases.getCustomerInfo();
      updateCustomerStatus(customerInfo);
    };

    setup().catch(console.log);
  }, []);

  const unlockPremium = async (premiumPlan: PremiumType) => {
    if (!currentOffering) return;

    setPremiumState(PremiumState.PROCESSING);

    const packageFound: PurchasesPackage | undefined =
      premiumPlan === PremiumType.LIFETIME
        ? currentOffering.availablePackages.find((p) => p.packageType === "LIFETIME")
        : currentOffering.availablePackages.find((p) => p.identifier === "party_pass");

    if (packageFound) {
      try {
        Purchases.purchasePackage(packageFound)
          .then(() => Purchases.getCustomerInfo())
          .then((customerInfo: CustomerInfo) => {
            setPremiumState(PremiumState.SUCCESS);
            updateCustomerStatus(customerInfo);
            setIsPremiumModalVisible(false);
          })
          .catch((e) => {
            setPremiumState(PremiumState.ERROR);
            console.log("Purchase failed or canceled", e);
          });
      } catch (e: any) {
        if (!e.userCancelled) console.log(e);
      }
    }
  };

  const restorePremium = async () => {
    try {
      const customerInfo = await Purchases.restorePurchases();
      updateCustomerStatus(customerInfo);
    } catch (e) {
      console.log(e);
    }
  };

  const setIsPremiumModalVisible = (flag: boolean) => {
    _setIsPremiumModalVisible(flag);

    if (!flag) {
      setPremiumState(PremiumState.PENDING);
    }
  };

  const contextValue: PremiumProps = {
    isPremiumUnlocked: isPremiumUnlocked,
    premiumType: premiumType,
    purchaseDate: purchaseDate,
    priceLifetime: priceLifetime,
    pricePartyPass: pricePartyPass,
    unlockPremium: unlockPremium,
    restorePremium: restorePremium,
    currentOffering: currentOffering,
    premiumState: premimumState,
    isPremiumModalVisible: isPremiumModalVisible,
    setIsPremiumModalVisible: setIsPremiumModalVisible,
  };

  return <PremiumContext.Provider value={contextValue}>{children}</PremiumContext.Provider>;
};
