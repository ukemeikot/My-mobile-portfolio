import React, { useEffect, useState } from "react";
import { View, Switch, Text, StyleSheet, Platform, TouchableOpacity } from "react-native";
import { Tabs, usePathname, useRouter } from "expo-router";
// Using react-native-paper components
import { Appbar, Menu } from "react-native-paper"; 
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// --- MODERN COLOR PALETTE ---
const COLORS = {
  light: {
    background: '#FFFFFF',
    textPrimary: '#111827',
    textSecondary: '#6B7280',
    accent: '#007AFF', // Vibrant Blue
    border: '#E5E7EB',
  },
  dark: {
    background: '#1F2937', 
    textPrimary: '#F3F4F6',
    textSecondary: '#9CA3AF',
    accent: '#4B94FF', 
    border: '#374151',
  },
};

export default function TabsLayout() {
  const pathname = usePathname();
  const router = useRouter();
  const [title, setTitle] = useState("Home");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  // Set the current theme colors based on state
  const theme = isDarkMode ? COLORS.dark : COLORS.light;

  useEffect(() => {
    const path = pathname?.toLowerCase() || "";

    if (path.includes("/skills")) setTitle("Skills");
    else if (path.includes("/contact")) setTitle("Contact");
    else if (path.includes("/profile")) setTitle("About Me");
    else setTitle("Home");
  }, [pathname]);


  const handleNavigate = (path: string) => {
    setMenuVisible(false);
    setTimeout(() => router.push(path), 120);
  };

  return (
    <SafeAreaView 
      style={[
        styles.safeArea, 
        { backgroundColor: theme.background }
      ]} 
      // Only keep 'top' edge in SafeAreaView to allow the floating bar to be positioned at the absolute bottom
      edges={["top"]} 
    >
      
      {/* Top AppBar - Height reduced to 45 */}
      <Appbar.Header 
        style={[
          styles.appbar,
          { 
            backgroundColor: theme.background,
            borderBottomColor: theme.border,
          },
        ]}
      >
        
        {/* Left Placeholder (for centering) */}
        <View style={styles.leftPlaceholder} />

        {/* Centralized Title Content */}
        <View style={styles.centeredContent}>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
                {title}
            </Text>
        </View>

        {/* Menu Icon and Dropdown */}
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <TouchableOpacity 
                style={[styles.menuButton, { 
                    backgroundColor: isDarkMode ? theme.border : COLORS.light.border, 
                }]}
                onPress={() => setMenuVisible(true)}
            >
                {/* Corrected Icon Name and Family */}
                <Ionicons 
                    name="ellipsis-horizontal-circle-outline" 
                    size={24} 
                    color={theme.textPrimary}
                />
            </TouchableOpacity>
          }
          contentStyle={{ backgroundColor: theme.background, borderRadius: 10, paddingVertical: 5 }}
        >
          {/* Menu Items */}
          <Menu.Item onPress={() => handleNavigate("/(tabs)")} title="Home" titleStyle={{ color: theme.textPrimary }}/>
          <Menu.Item onPress={() => handleNavigate("/(tabs)/Profile")} title="About Me" titleStyle={{ color: theme.textPrimary }}/>
          <Menu.Item onPress={() => handleNavigate("/(tabs)/Skills")} title="Skills & Tech" titleStyle={{ color: theme.textPrimary }}/>
          <Menu.Item onPress={() => handleNavigate("/(tabs)/Contact")} title="Contact" titleStyle={{ color: theme.textPrimary }}/>

          {/* Theme Toggle */}
          <View style={[styles.menuDivider, {backgroundColor: theme.border}]} />
          <View style={styles.menuToggleRow}>
            <Text style={[styles.menuToggleText, { color: theme.textPrimary }]}>
              {isDarkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}
            </Text>
            <Switch 
              value={isDarkMode} 
              onValueChange={() => setIsDarkMode(v => !v)}
              trackColor={{ false: COLORS.light.border, true: COLORS.dark.border }}
              thumbColor={isDarkMode ? theme.accent : theme.accent}
            />
          </View>
        </Menu>
      </Appbar.Header>

      {/* Tabs Container */}
      {/* The main tab container that holds the screen content */}
      <View style={styles.tabContainer}>
        <Tabs
          screenOptions={{
            headerShown: false,
            // 1. Removed Text Labels
            tabBarShowLabel: false,
            tabBarActiveTintColor: theme.accent, 
            tabBarInactiveTintColor: theme.textSecondary, 
            
            // This is the key change for the rounded floating look:
            tabBarStyle: [
                styles.tabBarFixed, 
                {
                    backgroundColor: theme.background,
                    borderTopColor: 'transparent', // Remove default border
                    // Apply rounded corners and shadow for a floating effect
                    shadowColor: '#000',
                    shadowOpacity: 0.1,
                    shadowRadius: 10,
                    elevation: 10,
                }
            ],
            // Add padding to content area so it doesn't get hidden under the floating bar
            contentContainerStyle: {
                // Increased padding to account for the raised bar (70+35 for iOS or 70+25 for Android)
                paddingBottom: Platform.OS === 'ios' ? 105 : 95, 
            }
          }}
        >
          {/* Tab Screens - Using filled icons for active state visual clarity */}
          <Tabs.Screen 
            name="index" 
            options={{ 
              tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />,
            }}
          />
          <Tabs.Screen 
            name="Skills" 
            options={{ 
              tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? "construct" : "construct-outline"} size={size} color={color} />,
            }}
          />
          <Tabs.Screen 
            name="Contact" 
            options={{ 
              tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? "call" : "call-outline"} size={size} color={color} />,
            }}
          />
          <Tabs.Screen 
            name="Profile" 
            options={{ 
              tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />,
            }}
          />
        </Tabs>
      </View>
    </SafeAreaView>
  );
}

const TAB_BAR_HEIGHT = 70; // Maintain the lowered height

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  appbar: {
    height: 45, // Optimized App Bar Height
    elevation: 0, 
    shadowOpacity: 0, 
    flexDirection: 'row', 
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
  },
  leftPlaceholder: {
    width: 40, 
  },
  centeredContent: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  title: {
    fontWeight: "800", 
    fontSize: 18, // Optimized Title Font Size
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuToggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
    width: 200, 
  },
  menuToggleText: {
    fontSize: 15,
    fontWeight: '500',
  },
  menuDivider: {
    height: 1,
    marginVertical: 4,
    marginHorizontal: 10,
  },
  tabContainer: {
    flex: 1,
  },
  // --- Rounded Floating Tab Bar Style ---
  tabBarFixed: {
    height: TAB_BAR_HEIGHT, 
    borderTopWidth: 0, 
    position: 'absolute', 
    // Key change: Increased bottom margin to lift the bar higher
    bottom: Platform.OS === 'ios' ? 35 : 25, 
    left: 20,
    right: 20,
    borderRadius: 25, 
    paddingBottom: Platform.OS === 'ios' ? 15 : 10, 
    paddingTop: 5,
  },
});
