import React from "react";
import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {useMiniAppContainerViewModel} from "../features/mini-apps/viewmodels/useMiniAppContainerViewModel";

interface MiniAppContainerProps {
  appId: string;
  onBack: () => void;
}

class MiniAppRuntimeErrorBoundary extends React.Component<
  {children: React.ReactNode; onError: (error: Error) => void},
  {hasError: boolean}
> {
  constructor(props: {
    children: React.ReactNode;
    onError: (error: Error) => void;
  }) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError() {
    return {hasError: true};
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Mini App Runtime Error:", error, errorInfo);
    this.props.onError(error);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export const MiniAppContainer: React.FC<MiniAppContainerProps> = ({
  appId,
  onBack,
}) => {
  const {
    appConfig,
    hasLoader,
    isLoading,
    LoadedMiniApp,
    retryLoad,
    handleMiniAppError,
  } = useMiniAppContainerViewModel({appId});

  if (!hasLoader) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Mini App Loader Missing</Text>
          <Text style={styles.errorText}>
            No loader configured for mini app "{appId}".
          </Text>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>Back to Menu</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (isLoading || !LoadedMiniApp) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={[styles.header,]}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large"  />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, ]}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text
            style={[
              styles.backButtonText,
              {
                marginTop: 20,
              },
            ]}
          >
            Back
          </Text>
        </TouchableOpacity>
      </View>
      <MiniAppRuntimeErrorBoundary onError={handleMiniAppError}>
        <LoadedMiniApp onRequestUpdate={retryLoad} />
      </MiniAppRuntimeErrorBoundary>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  header: {
    backgroundColor: "#4361ee",
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 12,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6c757d",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
    color: "#dc3545",
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#dc3545",
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: "#6c757d",
    textAlign: "center",
    marginBottom: 8,
  },
  errorHint: {
    fontSize: 13,
    color: "#adb5bd",
    textAlign: "center",
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: "#4361ee",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 12,
    minWidth: 120,
    alignItems: "center",
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  backButtonAlt: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#4361ee",
  },
  backButtonTextAlt: {
    color: "#4361ee",
  },
});
