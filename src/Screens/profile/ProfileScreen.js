import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const userData = {
  name: 'paras',
  username: 'paras@upnvj',
  bio: 'React Native Developer | Coffee Enthusiast \nBandung, Indonesia',
  avatar: require('../../../assets/faraz.png'),
  coverImage:
    'https://4.bp.blogspot.com/-gNwZD0qekTg/VvT-FBcKa0I/AAAAAAAAABk/1lzBtDm-f9o2MDOwXjISRaVYn5MZRqTSQ/s1600/100_3244.jpg',
  stats: {
    posts: 128,
    followers: '1.4K',
    following: 320,
  },
};

const StatItem = ({ value, label }) => (
  <View style={styles.statItem}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image
        source={{ uri: userData.coverImage }}
        style={styles.coverImage}
        resizeMode="cover"
      />

      <View style={styles.avatarContainer}>
        <Image source={userData.avatar} style={styles.avatar} />
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.name}>{userData.name}</Text>
        <Text style={styles.username}>{userData.username}</Text>
        <Text style={styles.bio}>{userData.bio}</Text>

        <View style={styles.statsRow}>
          <StatItem value={userData.stats.posts} label="Posts" />
          <View style={styles.statDivider} />
          <StatItem value={userData.stats.followers} label="Followers" />
          <View style={styles.statDivider} />
          <StatItem value={userData.stats.following} label="Following" />
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8}>
            <Text style={styles.btnPrimaryText}>Follow</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary} activeOpacity={0.8}>
            <Text style={styles.btnSecondaryText}>Pesan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  coverImage: { width: '100%', height: 180 },
  avatarContainer: {
    alignItems: 'center',
    marginTop: -50,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#fff',
  },
  infoSection: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  name: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a', marginTop: 12 },
  username: { fontSize: 14, color: '#888', marginTop: 2 },
  bio: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  statsRow: { flexDirection: 'row', marginTop: 20, alignItems: 'center' },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: { fontSize: 20, fontWeight: '700', color: '#1a1a1a' },
  statLabel: { fontSize: 12, color: '#888', marginTop: 2 },
  statDivider: { width: 1, height: 36, backgroundColor: '#e0e0e0' },
  actionRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  btnPrimary: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#2196F3',
    alignItems: 'center',
  },
  btnPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  btnSecondary: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2196F3',
    alignItems: 'center',
  },
  btnSecondaryText: { color: '#2196F3', fontWeight: '700', fontSize: 15 },
});

export default ProfileScreen;