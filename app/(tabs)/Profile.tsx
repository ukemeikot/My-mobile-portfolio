import React from 'react';
import { 
  ScrollView, 
  View, 
  Text, 
  StyleSheet, 
  Linking,
  TouchableOpacity,
  SafeAreaView, // Added SafeAreaView for better layout control
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// --- Fixed Color Variables (Light Mode Default) ---
const COLORS = {
  background: '#F0F4F8', // Lighter background for contrast
  card: '#FFFFFF',
  textPrimary: '#1F1F1F',
  textSecondary: '#4A5568', // Subtle dark gray
  accentBio: '#38A169', // Green for Stability/Engineering
  accentExpertise: '#3182CE', // Blue for Tech/Innovation
  accentCTA: '#DD6B20', // Orange for Call to Action
  divider: 'rgba(150, 150, 150, 0.1)',
  shadow: 'rgba(0, 0, 0, 0.08)',
};

// --- Component Definition ---
const AboutScreen = () => {
  const handleLinkPress = (url) => {
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        {/* --- Profile Header --- */}
        <View style={styles.header}>
            <Text style={styles.name}>UKEME E. IKOT</Text>
            <Text style={styles.tagline}>
              Bridging Hardware Innovation with Seamless Mobile Experiences
            </Text>
        </View>

        {/* --- 1. Bio Section Card --- */}
        <View style={[styles.card, { borderColor: COLORS.accentBio }]}>
          <Text style={[styles.sectionTitle, { color: COLORS.accentBio }]}>
            <Ionicons name="body-outline" size={24} color={COLORS.accentBio} /> The Engineer Turned Mobile Architect
          </Text>
          <Text style={styles.bodyText}>
            My foundation is built on rigorous problem-solving and deep technical expertise, honed by achieving **First Class Honors (4.90/5.0)** in Electrical & Electronics Engineering at AKSU and being the Best Graduating Student.
          </Text>
          <Text style={styles.bodyText}>
            I've led technology teams as a **CTO** at CredianTech and ScanAfrica, transforming ideas from embedded systems (like optimizing IoT firmware for a **40% power reduction**) into real-world solutions. 
          </Text>
        </View>

        {/* --- 2. Expertise Spotlight Card --- */}
        <View style={[styles.card, { borderColor: COLORS.accentExpertise }]}>
          <Text style={[styles.sectionTitle, { color: COLORS.accentExpertise }]}>
            <Ionicons name="rocket-outline" size={24} color={COLORS.accentExpertise} /> Full-Spectrum Technical Leadership
          </Text>
          <View style={styles.bulletList}>
            {/* List Item 1: Renewable Energy & IoT */}
            <View style={styles.bulletItem}>
              <Ionicons name="flash-outline" size={18} color={COLORS.accentExpertise} style={styles.bulletIcon} />
              <Text style={styles.bulletText}>
                **Renewable Energy** & **IoT**: Expertise in PV-TEG-PCM systems, improving PV power output by 19.845%, and ensuring 100% energy independence for rural projects.
              </Text>
            </View>
            
            {/* List Item 2: Mobile Focus */}
            <View style={styles.bulletItem}>
              <Ionicons name="phone-portrait-outline" size={18} color={COLORS.accentExpertise} style={styles.bulletIcon} />
              <Text style={styles.bulletText}>
                **Mobile Focus**: Leveraging embedded systems insights to build performant, cross-platform (React Native) applications that handle secure data and optimize resource use.
              </Text>
            </View>

            {/* List Item 3: Training & Mentorship */}
            <View style={styles.bulletItem}>
              <Ionicons name="school-outline" size={18} color={COLORS.accentExpertise} style={styles.bulletIcon} />
              <Text style={styles.bulletText}>
                **Training & Mentorship**: Developed and delivered training programs to over 150 technicians and tutored over 200 undergraduates, demonstrating strong technical communication and leadership.
              </Text>
            </View>
          </View>
        </View>

        {/* --- 3. Contact / CTA Card --- */}
        <View style={[styles.card, styles.ctaCard, { borderColor: COLORS.accentCTA }]}>
          <Text style={[styles.sectionTitle, { color: COLORS.accentCTA }]}>
            <Ionicons name="chatbubbles-outline" size={24} color={COLORS.accentCTA} /> Ready to Collaborate?
          </Text>
          <Text style={styles.bodyText}>
            I'm always open to discussing new challenges in sustainable technology and innovative mobile solutions.
          </Text>

          {/* Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity 
              style={[styles.linkButton, { backgroundColor: COLORS.accentCTA }]} 
              onPress={() => handleLinkPress('http://www.linkedin.com/in/ukeme-ikot')}
            >
              <Ionicons name="logo-linkedin" size={20} color={'#fff'} />
              <Text style={styles.linkButtonText}>LinkedIn</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.linkButtonOutline, { borderColor: COLORS.accentCTA }]} 
              onPress={() => handleLinkPress('mailto:ukemeetim2222@gmail.com')}
            >
              <Ionicons name="mail-outline" size={20} color={COLORS.accentCTA} />
              <Text style={[styles.linkButtonTextOutline, {color: COLORS.accentCTA}]}>Email</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

// --- Stylesheet ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background, 
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background, 
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  name: {
    fontSize: 34,
    fontWeight: '900',
    marginBottom: 4,
    color: COLORS.textPrimary,
  },
  tagline: {
    fontSize: 17,
    fontWeight: '400',
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 5, // Colored border to accent the card
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4, // Android shadow
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 12,
    color: COLORS.textSecondary,
  },
  bulletList: {
    marginTop: 5,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  bulletIcon: {
    marginRight: 10,
    marginTop: 3,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  ctaCard: {
    alignItems: 'center',
    paddingVertical: 30,
    borderLeftWidth: 5,
  },
  buttonGroup: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 15,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30, // Pill shape
  },
  linkButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 10,
  },
  linkButtonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  linkButtonTextOutline: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 10,
  }
});

export default AboutScreen;
