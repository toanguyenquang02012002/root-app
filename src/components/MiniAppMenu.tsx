import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import type {MiniAppConfig} from '../features/mini-apps/models/miniApp.model';
import { MINI_APPS } from '../config/mini-apps.config';

interface MiniAppMenuProps {
  onSelectApp: (appId: string) => void;
}

export const MiniAppMenu: React.FC<MiniAppMenuProps> = ({onSelectApp}) => {
  const renderAppCard = useCallback((app: MiniAppConfig) => {
    return  (
      <TouchableOpacity
        key={app.id}
        style={[styles.card, {borderLeftColor: app.color}]}
        onPress={() => onSelectApp(app.id)}
        activeOpacity={0.7}>
        <View style={styles.cardHeader}>
          <Text style={styles.icon}>{app.icon}</Text>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{app.title}</Text>
            <Text style={styles.cardDescription}>{app.description}</Text>
          </View>
        </View>
        <View style={[styles.badge, {backgroundColor: app.color}]}>
          <Text style={styles.badgeText}>Open</Text>
        </View>
      </TouchableOpacity>
    )
  }, [])

  return (
    <View style={[styles.container, styles.content]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Super App</Text>
        <Text style={styles.headerSubtitle}>
          Choose a mini app to get started
        </Text>
      </View>

      <View style={styles.appsContainer}>
        <Text style={styles.sectionTitle}>Available Mini Apps</Text>
        {/* {MINI_APPS.map(renderAppCard)} */}
        <FlatList 
          data={MINI_APPS} 
          keyExtractor={(item) => item.id}
          renderItem={({item}) => renderAppCard(item)}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {MINI_APPS.length} mini app{MINI_APPS.length !== 1 ? 's' : ''} available
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    padding: 16,
  },
  header: {
    backgroundColor: '#4361ee',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 16,
  },
  appsContainer: {
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 40,
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6c757d',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  footerText: {
    fontSize: 13,
    color: '#6c757d',
  },
});
