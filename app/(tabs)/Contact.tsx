import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  TouchableOpacity, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

/**
 * Define the structure for the form data
 */
interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

// Placeholder for a simple contact icon/illustration
const ContactIllustration = () => (
  <View style={styles.illustrationContainer}>
    <Text style={styles.illustrationText}>
      ✉️
    </Text>
  </View>
);

const ContactScreen = () => {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  /**
   * Universal change handler for all form fields
   */
  const handleChange = (name: keyof ContactFormState, value: string) => {
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  /**
   * Simple client-side validation
   */
  const validate = () => {
    if (!formData.name || !formData.email || !formData.message) {
      // Replaced window.alert with React Native's Alert
      Alert.alert('Validation Error', 'Please fill in all fields.');
      return false;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address.');
      return false;
    }
    return true;
  };

  /**
   * Handle the form submission logic
   */
  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    setIsLoading(true);
    setSubmissionStatus('idle'); // Reset status

    // --- Simulated API Call Logic ---
    try {
      console.log('Attempting to send:', formData);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2000)); 

      // Simulate a successful response 90% of the time, 10% error for demonstration
      if (Math.random() < 0.9) {
        setSubmissionStatus('success');
        setFormData({ name: '', email: '', message: '' }); // Clear form
      } else {
        throw new Error('Server connection error.');
      }
      
    } catch (error) {
      console.error('Submission failed:', error);
      setSubmissionStatus('error');
    } finally {
      setIsLoading(false);
    }
    // --- End Simulated API Call Logic ---
  };

  // Determine button text based on loading state
  const buttonText = isLoading ? 'Sending...' : 'Send Message';
  
  return (
    <KeyboardAvoidingView 
      style={styles.flexOne}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <ScrollView contentContainerStyle={styles.container}>
        
        <ContactIllustration />

        <Text style={styles.header}>Get In Touch</Text>
        <Text style={styles.subHeader}>
          We're here to help! Fill out the form below or find our other contact details.
        </Text>

        {/* Name Input */}
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="John Doe"
          value={formData.name}
          onChangeText={(text) => handleChange('name', text)}
          editable={!isLoading}
        />

        {/* Email Input */}
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          value={formData.email}
          onChangeText={(text) => handleChange('email', text)}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!isLoading}
        />

        {/* Message Input */}
        <Text style={styles.label}>Message</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Your inquiry or feedback..."
          value={formData.message}
          onChangeText={(text) => handleChange('message', text)}
          multiline
          numberOfLines={5}
          editable={!isLoading}
        />

        {/* Submission Button */}
        <TouchableOpacity 
          style={[styles.button, isLoading && styles.buttonDisabled]} 
          onPress={handleSubmit}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>

        {/* Feedback Messages */}
        {submissionStatus === 'success' && (
          <Text style={[styles.feedbackMessage, styles.success]}>
            Thank you! Your message has been sent successfully. ✅
          </Text>
        )}
        {submissionStatus === 'error' && (
          <Text style={[styles.feedbackMessage, styles.error]}>
            Error: Could not send your message. Please try again. ❌
          </Text>
        )}
        
        <View style={styles.separator} />

        {/* Other Contact Info */}
        <View style={styles.detailsContainer}>
          <Text style={styles.detailsHeader}>Direct Contact</Text>
          <Text style={styles.detailText}>📞 (555) 123-4567</Text>
          <Text style={styles.detailText}>📍 123 Expo Lane, RN City</Text>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

// Define all styles using StyleSheet.create for performance and type safety
const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  container: {
    padding: 20,
    backgroundColor: '#F7F7F7',
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  illustrationText: {
    fontSize: 64,
  },
  header: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937', // Dark Grey
    marginBottom: 8,
  },
  subHeader: {
    fontSize: 16,
    color: '#6B7280', // Medium Grey
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB', // Light Grey
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top', // For Android
    paddingTop: 10,
  },
  button: {
    backgroundColor: '#2563EB', // Blue
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // For Android shadow
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF', // Lighter Grey when disabled
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  feedbackMessage: {
    marginTop: 15,
    padding: 10,
    borderRadius: 8,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  success: {
    backgroundColor: '#D1FAE5', // Light Green
    color: '#065F46', // Dark Green
  },
  error: {
    backgroundColor: '#FEE2E2', // Light Red
    color: '#991B1B', // Dark Red
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 30,
  },
  detailsContainer: {
    padding: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
  },
  detailsHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 5,
  }
});

export default ContactScreen;
npm