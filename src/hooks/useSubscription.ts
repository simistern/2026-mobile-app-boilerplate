import { useEffect, useCallback } from 'react';
import { create } from 'zustand';
import { CustomerInfo, PurchasesOffering, PurchasesPackage } from 'react-native-purchases';
import {
  getCustomerInfo,
  getCurrentOffering,
  purchasePackage,
  restorePurchases,
  hasProAccess,
  PRO_ENTITLEMENT,
} from '@/services/revenuecat';

interface SubscriptionState {
  customerInfo: CustomerInfo | null;
  offering: PurchasesOffering | null;
  isLoading: boolean;
  isPro: boolean;
  setCustomerInfo: (info: CustomerInfo | null) => void;
  setOffering: (offering: PurchasesOffering | null) => void;
  setLoading: (loading: boolean) => void;
}

const useSubscriptionStore = create<SubscriptionState>((set) => ({
  customerInfo: null,
  offering: null,
  isLoading: true,
  isPro: false,
  setCustomerInfo: (customerInfo) =>
    set({ customerInfo, isPro: hasProAccess(customerInfo) }),
  setOffering: (offering) => set({ offering }),
  setLoading: (isLoading) => set({ isLoading }),
}));

export const useSubscription = () => {
  const {
    customerInfo,
    offering,
    isLoading,
    isPro,
    setCustomerInfo,
    setOffering,
    setLoading,
  } = useSubscriptionStore();

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const [info, currentOffering] = await Promise.all([
        getCustomerInfo(),
        getCurrentOffering(),
      ]);
      setCustomerInfo(info);
      setOffering(currentOffering);
      setLoading(false);
    };

    init();
  }, []);

  const purchase = useCallback(async (pkg: PurchasesPackage) => {
    const result = await purchasePackage(pkg);
    if (result.success && result.customerInfo) {
      setCustomerInfo(result.customerInfo);
    }
    return result.success;
  }, []);

  const restore = useCallback(async () => {
    setLoading(true);
    const info = await restorePurchases();
    setCustomerInfo(info);
    setLoading(false);
    return hasProAccess(info);
  }, []);

  const refresh = useCallback(async () => {
    const info = await getCustomerInfo();
    setCustomerInfo(info);
  }, []);

  return {
    customerInfo,
    offering,
    packages: offering?.availablePackages ?? [],
    isLoading,
    isPro,
    entitlement: PRO_ENTITLEMENT,
    purchase,
    restore,
    refresh,
  };
};

