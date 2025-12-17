import { SafeAreaView, StyleSheet, TextInput, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import DisplayPosts from '../components/DisplayPosts';
import { useSelector, useDispatch } from 'react-redux';
import { getAllPosts } from '../redux/thunks/postsThunks';

const PostScreen = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state: any) => state.posts);
  const [searchText, setSearchText] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);
  useEffect(() => {
    dispatch(getAllPosts() as any);
  }, [dispatch]);

  useEffect(() => {
    setFilteredPosts(
      posts.filter((post: any) =>
        post.title.toLowerCase().includes(searchText.toLowerCase()),
      ),
    );
  }, [searchText, posts]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search posts "
          value={searchText}
          onChangeText={setSearchText}
          style={styles.searchInput}
        />
      </View>
      <DisplayPosts posts={filteredPosts} loading={loading} error={error} />
    </SafeAreaView>
  );
};

export default PostScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchContainer: { padding: 10 },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
});
