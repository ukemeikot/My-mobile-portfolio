import React, { useState, useRef } from "react";
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from '@expo/vector-icons'; 

// --- CONFIGURATION ---
// These are fixed light mode colors.
const FIXED_COLORS = {
  background: '#F9FAFB', 
  card: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#6b7280',
  accent: '#007AFF', 
  shadow: 'rgba(0, 0, 0, 0.08)',
};

// --- MAIN SCREEN COMPONENT ---
export default function Home() {
    // Note: State related to theming and toggle function has been removed.

  return (
    <View style={styles.mainView}>
      
      {/* 2. SCROLLABLE CONTENT */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Profile Card / Image Section */}
        <View style={styles.profileSection}>
          <View style={styles.imageContainer}>
            {/* NOTE: Ensure your image path is correct: @/logos/Mypicture.jpg */}
            <Image
              source={require("@/logos/Mypicture.jpg")} 
              style={styles.profileImage}
            />
          </View>
          <Text style={styles.name}>Ukeme Ikot</Text>
          <Text style={styles.tagline}>Mobile developer — building cross-platform apps</Text>
        </View>

        {/* 3. QUICK FACTS / HIGHLIGHTS */}
        <View style={styles.highlightsContainer}>
            <Text style={styles.highlightsTitle}>Quick Snapshot</Text>
            
            <View style={styles.statsRow}>
                <StatBox 
                    icon="trophy-outline" 
                    value="Best Graduating Student" 
                    label="E&E Engineering, AKSU" 
                />
                 <StatBox 
                    icon="bulb-outline" 
                    value="CTO & Founder" 
                    label="CredianTech Solutions" 
                />
            </View>
            <View style={styles.statsRow}>
                <StatBox 
                    icon="leaf-outline" 
                    value="IoT & Energy Systems" 
                    label="Bridging hardware and mobile" 
                />
                <StatBox 
                    icon="logo-react" 
                    value="React Native" 
                    label="Current mobile focus" 
                />
            </View>
        </View>

        {/* 4. SHORT INTRO TEXT */}
        <View style={styles.introCard}>
            <Text style={styles.introTitle}>
                Full-Spectrum Technical Background
            </Text>
            <Text style={styles.introBody}>
                My journey spans rigorous Electrical and Electronics Engineering (4.90/5.0 CGPA) and hands-on leadership in tech, including optimizing embedded IoT firmware for **40% power reduction** and implementing **100% energy independence** projects. I bring this deep understanding of performance and systems into crafting scalable, efficient, and user-friendly cross-platform applications.
            </Text>
        </View>
        
        {/* CTA Link (Navigation to About/Skills) */}
        <TouchableOpacity style={styles.ctaLink}>
            <Text style={styles.ctaLinkText}>Explore Detailed Resume & Projects</Text>
            <Ionicons name="arrow-forward-outline" size={16} color={FIXED_COLORS.accent} />
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

// --- Helper Component for Stats ---
const StatBox = ({ icon, value, label }) => (
    <View style={styles.statBox}>
        <Ionicons 
            name={icon} 
            size={28} 
            color={FIXED_COLORS.accent} 
        />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

// --- STYLES ---
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: FIXED_COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 10,
  },
  // Profile Section Styles
  profileSection: {
    alignItems: "center", 
    justifyContent: "center", 
    paddingVertical: 20,
    marginTop: 10, 
  },
  imageContainer: {
    width: 160,                
    height: 160,               
    borderRadius: 80,          
    backgroundColor: "#374151", 
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 5,
    borderColor: FIXED_COLORS.accent, 
    overflow: 'hidden', 
  },
  profileImage: {
    width: 150, 
    height: 150,
    borderRadius: 75,
  },
  name: { 
    fontSize: 28, 
    fontWeight: "800", 
    color: FIXED_COLORS.textPrimary,
  },
  tagline: { 
    marginTop: 4, 
    textAlign: "center",
    fontSize: 16,
    color: FIXED_COLORS.textSecondary,
  },
  // Highlights Styles
  highlightsContainer: {
    paddingVertical: 20,
    marginBottom: 10,
  },
  highlightsTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    color: FIXED_COLORS.textPrimary,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    gap: 15,
  },
  statBox: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    backgroundColor: FIXED_COLORS.card,
    shadowColor: FIXED_COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
    minHeight: 120,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 2,
    color: FIXED_COLORS.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: FIXED_COLORS.textSecondary,
  },
  // Intro Card Styles
  introCard: {
    backgroundColor: FIXED_COLORS.card,
    borderRadius: 12,
    padding: 20,
    marginTop: 10,
    marginBottom: 25,
    shadowColor: FIXED_COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: FIXED_COLORS.accent,
  },
  introBody: {
    fontSize: 15,
    lineHeight: 22,
    color: FIXED_COLORS.textSecondary,
  },
  // CTA Link Styles
  ctaLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  ctaLinkText: {
    color: FIXED_COLORS.accent,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  }
});
