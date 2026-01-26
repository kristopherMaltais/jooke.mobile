import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Modal, Pressable, StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { COLORS } from "../../../contexts/theme/colors";
import { PremiumState, usePremium } from "../../../contexts/premium/PremiumContextProvider";
import { PremiumType } from "../../models/premiumType";

type ModalPremiumProps = {};

export const ModalPremium: React.FC<ModalPremiumProps> = () => {
  // Utilisation du namespace "common"
  const { t } = useTranslation("common");
  const {
    priceLifetime,
    pricePartyPass,
    currentOffering,
    premiumState,
    unlockPremium,
    setIsPremiumModalVisible,
    isPremiumModalVisible,
  } = usePremium();

  const [selectedPlan, setSelectedPlan] = useState<PremiumType>(PremiumType.PARTY_PASS_48);

  const isLoading = !currentOffering;

  return (
    <Modal animationType="fade" transparent={true} visible={isPremiumModalVisible}>
      <View style={styles.overlay}>
        <View style={styles.modalView}>
          <View style={styles.header}>
            <Text style={styles.title}>{t("premiumModal.title")}</Text>
            <TouchableOpacity onPress={() => setIsPremiumModalVisible(false)} hitSlop={10}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>{t("premiumModal.description")}</Text>

          <View style={styles.plansContainer}>
            {/* PARTY PASS */}
            <Pressable
              style={[styles.planCard, selectedPlan === PremiumType.PARTY_PASS_48 && styles.planCardSelected]}
              onPress={() => setSelectedPlan(PremiumType.PARTY_PASS_48)}
            >
              <View>
                <Text style={styles.planTitle}>{t("premiumModal.partyPass.title")}</Text>
                <Text style={styles.planDesc}>{t("premiumModal.partyPass.description")}</Text>
              </View>
              <Text style={styles.planPrice}>{pricePartyPass || "-- $"}</Text>
            </Pressable>

            {/* LIFETIME */}
            <Pressable
              style={[styles.planCard, selectedPlan === PremiumType.LIFETIME && styles.planCardSelected]}
              onPress={() => setSelectedPlan(PremiumType.LIFETIME)}
            >
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{t("premiumModal.bestOffer")}</Text>
              </View>
              <View>
                <Text style={styles.planTitle}>{t("premiumModal.lifeTime.title")}</Text>
                <Text style={styles.planDesc}>{t("premiumModal.lifeTime.description")}</Text>
              </View>
              <Text style={styles.planPrice}>{priceLifetime || "-- $"}</Text>
            </Pressable>
          </View>

          <TouchableOpacity
            style={[styles.confirmButton, isLoading && { opacity: 0.7 }]}
            onPress={() => unlockPremium(selectedPlan)}
            disabled={isLoading}
          >
            {premiumState !== PremiumState.PROCESSING && (
              <Text style={styles.confirmButtonText}>{t("premiumModal.buy")}</Text>
            )}
            {premiumState === PremiumState.PROCESSING && <ActivityIndicator color={COLORS.white} />}
          </TouchableOpacity>

          <View style={styles.errorContainer}>
            {premiumState === PremiumState.ERROR && <Text style={styles.error}>{t("premiumModal.error")}</Text>}
          </View>

          <TouchableOpacity onPress={() => {}} style={styles.restoreContainer} disabled={isLoading}>
            <Text style={styles.restoreText}>{t("premiumModal.restorePurchase")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalView: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.purpleLight,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.lightGrey,
    marginBottom: 24,
  },
  closeButton: {
    fontSize: 20,
    color: COLORS.lightGrey,
    fontWeight: "bold",
    padding: 5,
  },
  plansContainer: {
    gap: 16,
    marginBottom: 24,
  },
  planCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  planCardSelected: {
    borderColor: COLORS.purpleLight,
    backgroundColor: "#F9F0FF",
    borderWidth: 2,
  },
  planTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  planDesc: {
    fontSize: 12,
    color: COLORS.lightGrey,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.purpleLight,
  },
  badgeContainer: {
    position: "absolute",
    top: -10,
    right: 10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: "hidden",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "bold",
    color: COLORS.white, // Assure-toi que le texte du badge est lisible
  },
  confirmButton: {
    minHeight: 55,
    backgroundColor: COLORS.purpleLight,
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: "center",
    shadowColor: COLORS.purpleLight,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  restoreContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  restoreText: {
    color: COLORS.lightGrey,
    fontSize: 12,
    textDecorationLine: "underline",
  },
  error: {
    color: "red",
    fontSize: 14,
    textAlign: "center",
  },
  errorContainer: {
    minHeight: 30,
    marginTop: 8,
  },
});
