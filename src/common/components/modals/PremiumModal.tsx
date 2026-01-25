import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Modal, Pressable, StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { COLORS } from "../../../contexts/theme/colors";
import { usePremium } from "../../../contexts/premium/PremiumContextProvider";
import { PremiumType } from "../../models/premiumType";

type ModalPremiumProps = {
  isVisible: boolean;
  onCancel: () => void;
  onConfirm: (selectedPlan: PremiumType) => void;
  onRestore: () => void;
};

export const ModalPremium: React.FC<ModalPremiumProps> = ({ isVisible, onCancel, onConfirm, onRestore }) => {
  const { t } = useTranslation();
  const { priceLifetime, pricePartyPass, currentOffering } = usePremium();
  const [selectedPlan, setSelectedPlan] = useState<PremiumType>(PremiumType.PARTY_PASS_48);

  const isLoading = !currentOffering;

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible}>
      <View style={styles.overlay}>
        <View style={styles.modalView}>
          <View style={styles.header}>
            <Text style={styles.title}>{t("premium.title", "Débloque Tout !")}</Text>
            <TouchableOpacity onPress={onCancel} hitSlop={10}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>
            {t("premium.subtitle", "Choisis ton accès et lance le party sans limites.")}
          </Text>

          <View style={styles.plansContainer}>
            <Pressable
              style={[styles.planCard, selectedPlan === PremiumType.PARTY_PASS_48 && styles.planCardSelected]}
              onPress={() => setSelectedPlan(PremiumType.PARTY_PASS_48)}
            >
              <View>
                <Text style={styles.planTitle}>Party Pass</Text>
                <Text style={styles.planDesc}>{t("premium.pass_desc", "Accès complet pour 48h")}</Text>
              </View>
              {isLoading ? (
                <ActivityIndicator size="small" color={COLORS.purpleLight} />
              ) : (
                <Text style={styles.planPrice}>{pricePartyPass || "-- $"}</Text>
              )}
            </Pressable>

            <Pressable
              style={[styles.planCard, selectedPlan === "lifetime" && styles.planCardSelected]}
              onPress={() => setSelectedPlan(PremiumType.LIFETIME)}
            >
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{t("premium.best_value", "MEILLEURE OFFRE")}</Text>
              </View>
              <View>
                <Text style={styles.planTitle}>{t("premium.lifetime", "Accès à Vie")}</Text>
                <Text style={styles.planDesc}>{t("premium.lifetime_desc", "Paiement unique")}</Text>
              </View>
              {isLoading ? (
                <ActivityIndicator size="small" color={COLORS.purpleLight} />
              ) : (
                <Text style={styles.planPrice}>{priceLifetime || "-- $"}</Text>
              )}
            </Pressable>
          </View>

          <TouchableOpacity
            style={[styles.confirmButton, isLoading && { opacity: 0.7 }]}
            onPress={() => onConfirm(selectedPlan)}
            disabled={isLoading}
          >
            <Text style={styles.confirmButtonText}>
              {isLoading ? t("premium.loading", "Chargement...") : t("premium.cta", "Continuer")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onRestore} style={styles.restoreContainer} disabled={isLoading}>
            <Text style={styles.restoreText}>{t("premium.restore", "Restaurer les achats")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

// ... Garde tes styles identiques, ils sont corrects.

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
  },
  confirmButton: {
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
});
