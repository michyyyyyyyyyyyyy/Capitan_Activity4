import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expo Haptics Demo</Text>
      <Text style={styles.subtitle}>Tap buttons for touch feedback</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Selection</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => { try { Haptics.selectionAsync(); } catch (e) {} }}
        >
          <Text style={styles.buttonText}>Tap Me</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Notification Feedback</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.successButton]}
            onPress={() => { try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch (e) {} }}
          >
            <Text style={styles.buttonText}>Success</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.warningButton]}
            onPress={() => { try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); } catch (e) {} }}
          >
            <Text style={styles.buttonText}>Warning</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.errorButton]}
            onPress={() => { try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch (e) {} }}
          >
            <Text style={styles.buttonText}>Error</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Impact Feedback</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.impactButton]}
            onPress={() => { try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch (e) {} }}
          >
            <Text style={styles.buttonText}>Light</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.impactButton]}
            onPress={() => { try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch (e) {} }}
          >
            <Text style={styles.buttonText}>Medium</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.impactButton]}
            onPress={() => { try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); } catch (e) {} }}
          >
            <Text style={styles.buttonText}>Heavy</Text>
          </TouchableOpacity>
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 32,
  },
  section: {
    marginBottom: 28,
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#444',
  },
  button: {
    backgroundColor: '#6200ee',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 100,
    cursor: 'pointer',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  successButton: {
    backgroundColor: '#2e7d32',
  },
  warningButton: {
    backgroundColor: '#ed6c02',
  },
  errorButton: {
    backgroundColor: '#d32f2f',
  },
  impactButton: {
    backgroundColor: '#1976d2',
  },
});
