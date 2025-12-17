import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useState } from 'react';

const DisplayPosts = ({ posts, loading, error }: any) => {
  if (loading)
    return (
      <View style={styles.loading}>
        <ActivityIndicator size={'large'} color={'black'} />
      </View>
    );
  if (error)
    return (
      <View style={styles.loading}>
        <Text style={{ color: 'red' }}>{error}</Text>
      </View>
    );
  if (posts.length === 0)
    return (
      <View style={styles.loading}>
        <Text>No posts found</Text>
      </View>
    );

  const renderItem = ({ item }: any) => (
    <View style={styles.postContainer}>
      <Text style={styles.postId}>{item.id}</Text>
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postBody}>{item.body}</Text>
    </View>
  );

  return (
    <FlatList
      data={posts}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
      contentContainerStyle={{ padding: 10 }}
    />
  );
};

export default DisplayPosts;

const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  postContainer: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  postTitle: { fontWeight: 'bold', marginBottom: 5 },
  postId: {
    fontSize: 12,
    color: 'black',
    marginBottom: 4,
  },
  postBody: { color: '#555' },
});
