import React, { useState } from "react";
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Categories } from "@/components/home/Categories";
const { width } = Dimensions.get("window");

type QuickActionCardProps = {
  icon: string;
  label: string;
  onPress: () => void;
  bgColor?: string;
};
const HomeScreen = () => {
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [userName] = useState("Ameer");
  const balance = 4250.5;
  const filterStatus = 72; // percentage

  const getFilterStatusColor = () => {
    if (filterStatus >= 50) return { color: "#10B981", label: "Good" };
    if (filterStatus >= 25)
      return { color: "#F59E0B", label: "Needs Attention" };
    return { color: "#EF4444", label: "Critical" };
  };

  const statusInfo = getFilterStatusColor();


  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi, {userName}</Text>
            <Text style={styles.subtitle}>Welcome back</Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.headerIcon}>🔔</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.headerIcon}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceTop}>
            <View style={styles.balanceLeft}>
              <Text style={styles.balanceLabel}>Water Balance</Text>
              <View style={styles.balanceAmountContainer}>
                <Text style={styles.balanceCurrency}>₦</Text>
                <Text style={styles.balanceAmount}>
                  {isBalanceHidden ? "****" : balance.toFixed(2)}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setIsBalanceHidden(!isBalanceHidden)}
              style={styles.eyeButton}
            >
              <Text style={styles.eyeIcon}>
                {isBalanceHidden ? "👁️‍🗨️" : "👁️"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.balanceActions}>
            <TouchableOpacity style={styles.addMoneyButton} activeOpacity={0.8}>
              <Text style={styles.addMoneyButtonText}>+ Add Money</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.historyButton} activeOpacity={0.8}>
              <Text style={styles.historyButtonText}>History →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
    <Categories />
          </View>
        </View>

        {/* Filter Status Card */}
        <View style={styles.filterStatusCard}>
          <View style={styles.filterStatusHeader}>
            <Text style={styles.filterStatusTitle}>Filter Status</Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: `${statusInfo.color}20` },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: statusInfo.color },
                ]}
              />
              <Text style={[styles.statusLabel, { color: statusInfo.color }]}>
                {statusInfo.label}
              </Text>
            </View>
          </View>

          <View style={styles.filterPercentageContainer}>
            <View style={styles.filterPercentageText}>
              <Text style={styles.filterPercentageValue}>{filterStatus}%</Text>
              <Text style={styles.filterPercentageLabel}>Remaining</Text>
            </View>
            <View style={styles.filterProgressOuter}>
              <View
                style={[
                  styles.filterProgressInner,
                  {
                    width: `${filterStatus}%`,
                    backgroundColor: statusInfo.color,
                  },
                ]}
              />
            </View>
          </View>

          <Text style={styles.filterMessage}>
            {filterStatus >= 50
              ? `Estimated replacement in 28 days`
              : filterStatus >= 25
                ? `Replace soon`
                : `Requires immediate replacement`}
          </Text>

          <TouchableOpacity style={styles.replaceButton} activeOpacity={0.8}>
            <Text style={styles.replaceButtonText}>Learn More</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "400",
  },
  headerIcons: {
    flexDirection: "row",
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  headerIcon: {
    fontSize: 20,
  },

  // Balance Card
  balanceCard: {
    backgroundColor: "#1C0770",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  balanceLeft: {
    flex: 1,
  },
  balanceLabel: {
    fontSize: 14,
    color: "#93C5FD",
    fontWeight: "500",
    marginBottom: 8,
  },
  balanceAmountContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  balanceCurrency: {
    fontSize: 20,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  balanceAmount: {
    fontSize: 36,
    color: "#FFFFFF",
    fontWeight: "700",
  },
  eyeButton: {
    padding: 8,
  },
  eyeIcon: {
    fontSize: 20,
  },
  balanceActions: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
  },
  addMoneyButton: {
    flex: 1,
    backgroundColor: "#10B981",
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  addMoneyButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  historyButton: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.25)",
  },
  historyButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  // Quick Actions
  quickActionsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },
  quickActionButton: {
    width: (width - 52) / 2,
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
  },

  // Filter Status Card
  filterStatusCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  filterStatusHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  filterStatusTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  filterPercentageContainer: {
    marginBottom: 12,
    gap: 8,
  },
  filterPercentageText: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  filterPercentageValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#003A70",
  },
  filterPercentageLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  filterProgressOuter: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  filterProgressInner: {
    height: "100%",
    borderRadius: 4,
  },
  filterMessage: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 12,
  },
  replaceButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  replaceButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#003A70",
  },

  // Bottom
  bottomSpacing: {
    height: 30,
  },
});

export default HomeScreen;
