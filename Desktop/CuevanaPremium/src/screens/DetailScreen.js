import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import StarRating from '../components/StarRating';

const { width } = Dimensions.get('window');

const DetailScreen = ({ route, navigation }) => {
  const { show } = route.params;

  const handleWatchTrailer = () => {
    if (show.url) {
      Linking.openURL(show.url);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header Image */}
        <View style={styles.headerContainer}>
          <Image
            source={{
              uri: show.image?.original || 'https://via.placeholder.com/400x600',
            }}
            style={styles.headerImage}
          />
          <View style={styles.gradient} />
          
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Poster and Title */}
          <View style={styles.posterSection}>
            <Image
              source={{
                uri: show.image?.medium || 'https://via.placeholder.com/100x140',
              }}
              style={styles.poster}
            />
            <View style={styles.titleSection}>
              <Text style={styles.title}>{show.name}</Text>
              <Text style={styles.metadata}>
                {show.premiered?.split('-')[0] || 'N/A'} • {show.genres?.join('/') || 'N/A'} 
                {show.runtime && ` • ${show.runtime}m`}
              </Text>
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleWatchTrailer}
            >
              <MaterialIcons name="play-arrow" size={24} color="#000" />
              <Text style={styles.primaryButtonText}>Ver Tráiler</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <MaterialIcons name="add" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Rating */}
          <View style={styles.ratingSection}>
            <StarRating rating={show.rating?.average} />
            <Text style={styles.ratingNumber}>
              {show.rating?.average ? show.rating.average.toFixed(1) : 'N/A'}
            </Text>
          </View>

          {/* Synopsis */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sinopsis</Text>
            <Text style={styles.synopsis}>
              {show.summary?.replace(/<[^>]*>/g, '') || 'No hay sinopsis disponible.'}
            </Text>
          </View>

          {/* Additional Info */}
          {show.network && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Red:</Text>
              <Text style={styles.infoValue}>{show.network.name}</Text>
            </View>
          )}
          {show.language && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Idioma:</Text>
              <Text style={styles.infoValue}>{show.language}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  headerContainer: {
    height: width * 0.75,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(18, 18, 18, 0.8)',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    marginTop: -60,
    paddingHorizontal: 16,
  },
  posterSection: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 16,
    marginBottom: 16,
  },
  poster: {
    width: 112,
    height: 160,
    borderRadius: 8,
  },
  titleSection: {
    flex: 1,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  metadata: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  primaryButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  iconButton: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  ratingNumber: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  synopsis: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    width: 80,
  },
  infoValue: {
    color: '#fff',
    fontSize: 14,
    flex: 1,
  },
});

export default DetailScreen;