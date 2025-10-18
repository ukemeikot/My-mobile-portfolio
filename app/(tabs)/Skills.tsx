import React from 'react';
import { ScrollView, View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// Assuming useTheme is available from ThemeContext.tsx (needed for dark mode)
// import { useTheme } from '../ThemeContext'; 

// --- DUMMY THEME HOOK (REMOVE WHEN CONTEXT IS IMPLEMENTED) ---
const useTheme = () => ({ 
    theme: 'light', 
    toggleTheme: () => console.log('Toggle theme dummy') 
});
// -------------------------------------------------------------


// Data structure for skills
const skillCategories = [
    {
        title: "Mobile & Software Development",
        icon: "laptop-outline",
        skills: ["React Native", "Expo", "JavaScript (ES6+)", "Python", "Machine Learning (ML)", "Git/GitHub", "Web Design Fundamentals", "Firmware Optimization"],
        color: "#007AFF", // Blue accent
    },
    {
        title: "Core Engineering & Systems",
        icon: "flash-outline",
        skills: ["Electrical/Electronics", "Renewable Energy (PV, TEG, PCM)", "IoT Systems", "Control Systems", "ANSYS", "MATLAB/Simulink", "Comsol Multiphysics", "P&IDs", "Ladder Logic"],
        color: "#4CAF50", // Green accent
    },
    {
        title: "Leadership & Professional",
        icon: "people-outline",
        skills: ["CTO Leadership", "Consultancy", "Problem-solving", "Teamwork", "Training & Mentorship", "Adaptability", "Time Management"],
        color: "#FF9800", // Orange accent
    },
];

// Reusable component for displaying a single skill tag
const SkillTag = ({ skill, accentColor, isDark }) => (
    <View style={[
        styles.tag, 
        { 
            backgroundColor: isDark ? `${accentColor}40` : `${accentColor}15`, // Lighter fill based on accent
            borderColor: accentColor, 
        }
    ]}>
        <Text style={[styles.tagText, { color: accentColor }]}>{skill}</Text>
    </View>
);

// Reusable component for a skill category card
const SkillCard = ({ category, isDark }) => {
    const cardBackgroundColor = isDark ? '#2D3748' : '#FFFFFF';
    const titleColor = isDark ? '#F3F4F6' : '#111827';
    const subtextColor = isDark ? '#A0AEC0' : '#6B7280';

    return (
        <View style={[styles.card, { backgroundColor: cardBackgroundColor }]}>
            <View style={styles.cardHeader}>
                <Ionicons name={category.icon} size={24} color={category.color} />
                <Text style={[styles.cardTitle, { color: titleColor }]}>
                    {category.title}
                </Text>
            </View>
            <Text style={[styles.cardSubtitle, { color: subtextColor }]}>
                {category.title === "Mobile & Software Development"
                    ? "My current professional focus for building seamless experiences."
                    : category.title === "Core Engineering & Systems"
                    ? "The deep technical foundation of my problem-solving ability."
                    : "Experience leading teams and driving strategic technical outcomes."
                }
            </Text>

            <View style={styles.tagContainer}>
                {category.skills.map((skill, index) => (
                    <SkillTag 
                        key={index} 
                        skill={skill} 
                        accentColor={category.color}
                        isDark={isDark}
                    />
                ))}
            </View>
        </View>
    );
};

const SkillsScreen = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const screenBackgroundColor = isDark ? '#1F2937' : '#F5F5F5';
    
    // Calculate padding to account for the raised bottom navigation bar
    const bottomPadding = Platform.OS === 'ios' ? 105 : 95;

    return (
        <ScrollView 
            style={{ backgroundColor: screenBackgroundColor }}
            contentContainerStyle={[styles.contentContainer, { paddingBottom: bottomPadding }]}
        >
            <Text style={[styles.mainHeading, { color: isDark ? '#F3F4F6' : '#111827' }]}>
                Technical Profile
            </Text>
            <Text style={[styles.subHeading, { color: isDark ? '#A0AEC0' : '#6B7280' }]}>
                A fusion of deep Electrical Engineering principles and modern Mobile Architecture.
            </Text>

            {skillCategories.map((category, index) => (
                <SkillCard key={index} category={category} isDark={isDark} />
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    contentContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    mainHeading: {
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 8,
    },
    subHeading: {
        fontSize: 16,
        marginBottom: 25,
    },
    card: {
        borderRadius: 12,
        padding: 20,
        marginBottom: 25,
        // Subtle shadow for lift
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginLeft: 10,
    },
    cardSubtitle: {
        fontSize: 14,
        marginBottom: 15,
        fontStyle: 'italic',
    },
    tagContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
    },
    tag: {
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
    },
    tagText: {
        fontSize: 14,
        fontWeight: '600',
    },
});

export default SkillsScreen;
